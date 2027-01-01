import { useEffect, useState, useRef } from "react";
import { type AssetCreationDto, type Asset } from "../models/Asset";
import { type EnumOption } from "../models/EnumOption";
import { createBuild } from "../api/builds";
import { getAssetTypes } from "../api/assets";
import type { BuildCreationDto } from "../models/Build";
import Flyout from "./Flyout";
import { Plus, Trash } from "lucide-react";
import { InputField } from "./ui/InputField";
import { DatePicker } from "./DatePicker";
import { CurrencyInput } from "./CurrencyInput";
import { BasicCheckbox } from "./BasicCheckbox";
import { type EmbeddedTransactionCreationDto } from "@/models/Transaction";
import { format } from "date-fns";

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
  const [errors, setErrors] = useState<CreationErrors>({});
  const [memo, setMemo] = useState("");
  const [amount, setAmount] = useState<number | null>(null);
  const [date, setDate] = useState<Date | undefined>(new Date());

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
        name: pcNameInput,
        assetTypeValue: "PC",
      };
      let assetDtos: AssetCreationDto[] = [];
      for (let a of newAssets) {
        const dto: AssetCreationDto = {
          buildId: null,
          newTransaction: null,
          name: a.name,
          assetTypeValue: a.assetTypeValue,
        };
        assetDtos.push(dto);
      }
      let transaction: EmbeddedTransactionCreationDto | null = null;
      if (transactionEnabled) {
        if (!memo) {
          setErrors({ memo: "Memo is required." });
          return;
        }
        if (!amount) {
          setErrors({ amount: "Amount is required." });
          return;
        }
        if (!date) {
          setErrors({ date: "Date is required." });
          return;
        }

        transaction = {
          memo: memo,
          amount: Math.abs(amount) * -1,
          date: format(date.toDateString(), "yyyy-MM-dd"),
        };
      }
      const build: BuildCreationDto = {
        newPC: newPC,
        assetIds: selectedAssetIds,
        newAssets: assetDtos,
        newTransaction: transaction,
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
      setMemo(`Purchased ${pcNameInput} with components`);
    } else if (transactionEnabled && pcNameInput.length > 0) {
      setMemo(`Purchased ${pcNameInput} with no components`)
    } else if (transactionEnabled) {
      setMemo("");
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
            <div className="flex flex-col gap-4">
              <InputField
                value={memo}
                onChange={(e) => {
                  setMemo(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    memo: undefined,
                  }));
                }}
                error={errors.memo}
                label="Memo"
                description="A short description of this transaction."
              />

              <span className="flex items-start gap-4">
                <DatePicker
                  error={errors.date}
                  onChange={(value) => {
                    setDate(value);
                    setErrors((prev) => ({
                      ...prev,
                      date: undefined,
                    }));
                  }}
                  value={date}
                />
                <CurrencyInput
                  error={errors.amount}
                  value={amount}
                  onChange={(value) => {
                    setAmount(value);
                    setErrors((prev) => ({
                      ...prev,
                      amount: undefined,
                    }));
                  }}
                />
              </span>
            </div>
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
