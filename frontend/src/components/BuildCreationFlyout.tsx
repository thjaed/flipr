import { useEffect, useState, useRef } from "react";
import { type AssetCreationDto, type Asset } from "../models/Asset";
import { type EnumOption } from "../models/EnumOption";
import { createBuild } from "../api/builds";
import { getAssetTypes } from "../api/assets";
import type { BuildCreationDto } from "../models/Build";
import Flyout from "./Flyout";
import { Plus, Trash } from "lucide-react";
import { BasicCheckbox } from "./BasicCheckbox";
import {
  type EmbeddedTransactionCreationDto,
  type EmbeddedTransactionErrors,
} from "@/models/Transaction";
import {
  EmbeddedTransactionFields,
  type EmbeddedTransactionForm,
} from "./EmbeddedTransactionFields";
import { getEmbeddedTransactionCreationDto } from "@/helpers/transactions";

interface BuildCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onBuildCreation: () => void;
  assets: Asset[];
}

interface EmbeddedAssetCreationDto {
  name: string;
  assetTypeValue: string;
  tempId: number;
}

interface CreationErrors {
  general?: string;
  memo?: string;
  amount?: string;
  date?: string;
}

export default function BuildCreationFlyout(props: BuildCreationFlyoutProps) {
  const [selectedAssetIds, setSelectedAssetIds] = useState<number[]>([]);
  const [pcNameInput, setPcNameInput] = useState<string>("");
  const [assetTypes, setAssetTypes] = useState<EnumOption[]>([]);
  const [newAssets, setNewAssets] = useState<EmbeddedAssetCreationDto[]>([]);
  const nextTempId = useRef(0);

  const [transactionEnabled, setTransactionEnabled] = useState(false);
  const [errors, setErrors] = useState<EmbeddedTransactionErrors>({}); // TODO: add asset creation errors
  const [transaction, setTransaction] = useState<EmbeddedTransactionForm>({
    memo: "",
    amount: null,
    date: null,
    url: null,
  });

  function close() {
    setSelectedAssetIds([]);
    setPcNameInput("");
    setNewAssets([]);
    nextTempId.current = 0;
    props.onClose();
  }

  async function handleBuildCreation() {
    // creates a build with a PC and a list of asset IDs (can be empty)
    try {
      const newPC: AssetCreationDto = {
        buildId: null, // build assignment is handled by backend (value needed for type)
        newTransaction: null,
        notes: null,
        name: pcNameInput,
        typeValue: "PC",
      };
      let assetDtos: AssetCreationDto[] = [];
      for (let a of newAssets) {
        const dto: AssetCreationDto = {
          buildId: null,
          newTransaction: null,
          notes: null,
          name: a.name,
          typeValue: a.assetTypeValue,
        };
        assetDtos.push(dto);
      }

      let newTransaction: EmbeddedTransactionCreationDto | null = null;
      if (transactionEnabled) {
        const validate = getEmbeddedTransactionCreationDto(transaction);

        if (validate.errors) {
          setErrors(validate.errors);
          return;
        } else {
          newTransaction = validate.transaction;
        }
      }

      const build: BuildCreationDto = {
        newPC: newPC,
        assetIds: selectedAssetIds,
        newAssets: assetDtos,
        newTransaction: newTransaction,
      };
      await createBuild(build);
      props.onBuildCreation();
      close();
    } catch (e) {
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as CreationErrors);
      }
    }
  }

  async function loadAssetTypes() {
    try {
      const types = await getAssetTypes();
      // remove PC option from asset types
      setAssetTypes(types.filter((x) => x.value !== "PC"));
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadAssetTypes();
  }, []);

  useEffect(() => {
    if (transactionEnabled && pcNameInput.length > 0 && newAssets.length > 0) {
      setTransaction({
        ...transaction,
        memo: `Purchased ${pcNameInput} with components`,
      });
    } else if (transactionEnabled && pcNameInput.length > 0) {
      setTransaction({
        ...transaction,
        memo: `Purchased ${pcNameInput} with no components`,
      });
    } else if (transactionEnabled) {
      setTransaction({
        ...transaction,
        memo: "",
      });
    }
  }, [pcNameInput, transactionEnabled, newAssets]);

  return (
    <Flyout open={props.open} title="Create a Build" onClose={close}>
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col gap-4 h-full min-h-0 overflow-y-auto">
          <span className="flex items-center gap-2">
            <label className="font-bold">PC Name</label>
            <input
              className="flex-1 p-1 border border-neutral-600"
              placeholder="Dell Optiplex 3050"
              value={pcNameInput}
              onChange={(e) => setPcNameInput(e.target.value)}
            ></input>
          </span>

          <div className="flex flex-col my-2 gap-2">
            <p className="font-bold">Included Components</p>
            {newAssets.length > 0 ? (
              <>
                {newAssets.map((asset) => (
                  <span key={asset.tempId} className="flex items-center gap-2">
                    <select
                      className="p-1 border border-neutral-600"
                      value={asset.assetTypeValue}
                      onChange={(e) => {
                        setNewAssets(
                          newAssets.map((x) =>
                            x.tempId === asset.tempId
                              ? { ...x, assetTypeValue: e.target.value }
                              : x,
                          ),
                        );
                      }}
                    >
                      {assetTypes.map((type: EnumOption) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    <input
                      className="flex-1 p-1 border border-neutral-600"
                      value={asset.name}
                      placeholder="Component Name"
                      onChange={(e) => {
                        setNewAssets(
                          newAssets.map((x) =>
                            x.tempId === asset.tempId
                              ? { ...x, name: e.target.value }
                              : x,
                          ),
                        );
                      }}
                    ></input>
                    <button
                      onClick={() =>
                        setNewAssets(
                          newAssets.filter((x) => x.tempId !== asset.tempId),
                        )
                      }
                      className="group transition-colors p-2 hover:cursor-pointer hover:bg-neutral-700 rounded-md"
                    >
                      <Trash
                        size={18}
                        className="group-hover:text-red-600/80 transition-colors"
                      />
                    </button>
                  </span>
                ))}
              </>
            ) : (
              <p className="text-neutral-300">
                There are no included components added. Add one below!
              </p>
            )}

            <div className="flex justify-end pt-4">
              <button
                className="bg-green-700/80 p-1 hover:cursor-pointer border border-transparent hover:border-white"
                onClick={() => {
                  const newAsset: EmbeddedAssetCreationDto = {
                    name: "",
                    assetTypeValue: "CPU",
                    tempId: nextTempId.current,
                  };
                  nextTempId.current += 1;
                  setNewAssets([...newAssets, newAsset]);
                }}
              >
                <span className="flex gap-1 px-1 items-center">
                  <Plus size={22} />
                  Add Component
                </span>
              </button>
            </div>
          </div>

          <BasicCheckbox
            checked={transactionEnabled}
            onCheckedChange={(checked) => {
              setTransactionEnabled(checked);
            }}
            label="Record a purchase for this build"
          />

          {transactionEnabled && (
            <EmbeddedTransactionFields
              transaction={transaction}
              onTransactionChange={(t) => setTransaction(t)}
              errors={errors}
              onErrorsChange={(e) => setErrors(e)}
            />
          )}
        </div>
        <div className="mt-4 flex justify-end">
          <button
            onClick={() => {
              handleBuildCreation();
            }}
            className="bg-green-700/80 p-2 w-20 hover:cursor-pointer border border-transparent hover:border-white"
          >
            Create
          </button>
        </div>
      </div>
    </Flyout>
  );
}
