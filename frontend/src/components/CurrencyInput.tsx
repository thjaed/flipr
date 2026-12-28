import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { useEffect, useState } from "react";
import { formatCurrencyDecimal } from "@/helpers/currency";

interface CurrencyInputProps {
  value: number | null;
  onChange: (value: number | null) => void;
  error?: string;
}

const parseValue = (value: string): number | null => {
  const number = Number(value);

  return value === "" || number === 0 || Number.isNaN(number) ? null : number;
};

export function CurrencyInput(props: CurrencyInputProps) {
  const [input, setInput] = useState(props.value === null ? "" : formatCurrencyDecimal(props.value));
  const [focussed, setFocussed] = useState(false);

  useEffect(() => {
    if (!focussed) {
      setInput(props.value === null ? "" : formatCurrencyDecimal(props.value));
    } else {
      setInput(props.value === null ? "" : String(props.value));
    }
      
  }, [props.value]);

  return (
    <Field data-invalid={props.error ? true : undefined}>
      <FieldLabel>Amount</FieldLabel>
      <InputGroup>
        <InputGroupInput
          aria-invalid={props.error ? true : undefined}
          value={input}
          inputMode="decimal"
          onChange={(e) => {
            const value = e.target.value.replace(/[^0-9.-]/g, "");

            setInput(value);
            props.onChange(parseValue(value));
          }}
          onBlur={() => {
            setFocussed(false)
            const value = parseValue(input);

            setInput(value === null ? "" : formatCurrencyDecimal(value));
            props.onChange(value);
          }}
          onFocus={() => {
            setFocussed(true)
            setInput(props.value ? String(props.value) : "")
          }}
        />
        <InputGroupAddon>
          <InputGroupText>£ </InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription className="text-destructive">
        {props.error ?? ""}
      </FieldDescription>
    </Field>
  );
}
