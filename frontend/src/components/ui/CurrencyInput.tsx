import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { useState } from "react";

function formatCurrency(amount: number) {
  return Intl.NumberFormat("en-GB", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function CurrencyInput() {
  const [input, setInput] = useState("");
  const [value, setValue] = useState<number | "">("");

  return (
    <Field>
      <FieldLabel htmlFor="input-group-url">Amount</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="input-group-url"
          value={input}
          inputMode="decimal"
          onChange={(e) => setInput(e.target.value.replace(/[^0-9.-]/g, ""))}
          onFocus={() => setInput(String(value))}
          onBlur={() => {
            if (Number.isNaN(Number(input))) {
              setInput("");
              setValue("");
            } else {
              setValue(Number(input) !== 0 ? Number(input) : "");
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
