import { useEffect, useState } from "react";
import Flyout from "./Flyout";
import type { EnumOption } from "../models/EnumOption";
import { getAssetTypes } from "../api/assets";
import { BasicCheckbox } from "./BasicCheckbox";
import type {
  EmbeddedTransactionCreationDto,
  EmbeddedTransactionErrors,
} from "@/models/Transaction";
import type { AssetCreationDto } from "@/models/Asset";
import { createAsset } from "../api/assets";
import { InputField } from "./ui/InputField";
import { getBuilds } from "@/api/builds";
import { EnumSelect } from "./EnumSelect";
import { Button } from "@/components/ui/button";
import {
  EmbeddedTransactionFields,
  type EmbeddedTransactionForm,
} from "./EmbeddedTransactionFields";
import { getEmbeddedTransactionCreationDto } from "@/helpers/transactions";
import { Notes } from "./Notes";

interface AssetCreationFlyoutProps {
  open: boolean;
  onClose: () => void;
  onAssetCreation: () => void;
}

export default function AssetCreationFlyout(props: AssetCreationFlyoutProps) {
  const [assetInput, setAssetInput] = useState<string>("");
  const [assetTypes, setAssetTypes] = useState<EnumOption[]>([]);
  const [selectedAssetTypeValue, setSelectedAssetTypeValue] = useState<
    string | null
  >(null);
  const [notes, setNotes] = useState("");

  const [transactionEnabled, setTransactionEnabled] = useState(false);
  const [errors, setErrors] = useState<EmbeddedTransactionErrors>({}); // TODO: add asset creation errors
  const [transaction, setTransaction] = useState<EmbeddedTransactionForm>({
    memo: "",
    amount: null,
    date: null,
    url: ""
  });

  const [builds, setBuilds] = useState<EnumOption[]>([]);
  const [selectedBuildId, setSelectedBuildId] = useState<string | null>(null);

  function close() {
    // reset state
    setAssetInput("");
    setSelectedAssetTypeValue(null);

    setTransactionEnabled(false);
    setErrors({});
    setTransaction({
      memo: "",
      amount: null,
      date: null,
      url: ""
    });

    setSelectedBuildId(null);

    props.onClose();
  }

  async function handleAssetCreation() {
    try {
      if (selectedAssetTypeValue && assetInput) {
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

        const asset: AssetCreationDto = {
          name: assetInput,
          buildId: selectedBuildId ? Number(selectedBuildId) : null,
          notes: notes,
          typeValue: selectedAssetTypeValue,
          newTransaction: newTransaction,
        };

        await createAsset(asset);
        props.onAssetCreation();
        close();
      }
    } catch (e) {
      if (e && typeof e === "object" && "errors" in e) {
        setErrors(e.errors as EmbeddedTransactionErrors);
      }
    }
  }

  async function loadBuilds() {
    try {
      // convert build objects to EnumOption for selection box
      const builds = await getBuilds();
      let options: EnumOption[] = [];

      for (let build of builds) {
        options.push({ value: build.id.toString(), label: build.pcName });
      }

      setBuilds(options);
    } catch (e) {
      console.error(e);
    }
  }

  async function loadAssetTypes() {
    try {
      const types = await getAssetTypes();

      setAssetTypes(types.filter((x) => x.value !== "PC"));
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    loadAssetTypes();
    loadBuilds();
  }, []);

  useEffect(() => {
    if (transactionEnabled && assetInput.length > 0) {
      setTransaction({
        ...transaction,
        memo: `Purchased ${assetInput}`,
      });
    } else if (transactionEnabled) {
      setTransaction({
        ...transaction,
        memo: "",
      });
    }
  }, [assetInput, transactionEnabled]);

  return (
    <>
      <Flyout open={props.open} title="Add an Asset" onClose={close}>
        <div className="flex flex-col h-full justify-between">
          <div className="flex flex-col gap-4 mb-8">
            <span className="flex justify-between w-full gap-2">
              <div className="w-full">
                <InputField
                  value={assetInput}
                  onChange={(e) => setAssetInput(e.target.value)}
                  label="Name"
                />
              </div>
              <EnumSelect
                className="w-60"
                enumOptions={assetTypes}
                placeholder="Select a Type"
                label="Type"
                value={selectedAssetTypeValue}
                onValueChange={(value) => {
                  setSelectedAssetTypeValue(value);
                }}
              />
            </span>

            <EnumSelect
              enumOptions={builds}
              placeholder="None"
              label="Assigned Build"
              value={selectedBuildId}
              onValueChange={(value) => setSelectedBuildId(value)}
            />

            <BasicCheckbox
              checked={transactionEnabled}
              onCheckedChange={(checked) => {
                setTransactionEnabled(checked);
              }}
              label="Record a purchase for this asset"
            />

            {transactionEnabled && (
              <EmbeddedTransactionFields
                transaction={transaction}
                onTransactionChange={(t) => setTransaction(t)}
                errors={errors}
                onErrorsChange={(e) => setErrors(e)}
              />
            )}

            <Notes
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Type your notes for this asset here."
            />
          </div>
          <div className="mt-auto flex justify-end">
            <Button
              className="py-5 px-4"
              onClick={() => {
                handleAssetCreation();
              }}
            >
              Add
            </Button>
          </div>
        </div>
      </Flyout>
    </>
  );
}
