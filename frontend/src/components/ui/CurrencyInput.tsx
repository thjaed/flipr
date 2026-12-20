import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { useEffect, useState } from "react";

function formatCurrency(amount: number) {
  return Intl.NumberFormat("en-GB", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

interface CurrencyInputProps {
  value: number | null,
  onChange: (value: number | null) => void
}

export function CurrencyInput(props: CurrencyInputProps) {
  const [input, setInput] = useState("");

  useEffect(() => {
    if (props.value === null) {
      setInput("")
    }
  }, [props.value])

  return (
    <Field>
      <FieldLabel>Amount</FieldLabel>
      <InputGroup>
        <InputGroupInput
          value={input}
          inputMode="decimal"
          onChange={(e) => setInput(e.target.value.replace(/[^0-9.-]/g, ""))}
          onFocus={() => setInput(props.value ? String(props.value) : "")}
          onBlur={() => {
            if (Number.isNaN(Number(input)) || Number(input) === 0) {
              setInput("");
              props.onChange(null)
            } else {
              props.onChange(Number(input) !== 0 ? Number(input) : null);
              setInput((input !== "" ? formatCurrency(Number(input)): ""));
            }
          }}
        />
        <InputGroupAddon>
          <InputGroupText>£ </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
