import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";

import type { EnumOption } from "@/models/EnumOption"

interface EnumSelectProps {
  label: string,
  placeholder: string,
  enumOptions: EnumOption[],
  value: string | null,
  onValueChange: (value: string | null) => void,
  error?: string
  className?: string
}

export function EnumSelect(props: EnumSelectProps) {
  const items = [{value: null, label: props.placeholder}, ...props.enumOptions]
  return (
    <Field data-invalid={props.error ? true : undefined} className={props.className} >
      <FieldLabel>{props.label}</FieldLabel>
      <Select value={props.value} onValueChange={props.onValueChange} items={items}>
      <SelectTrigger aria-invalid={props.error ? true : undefined}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent >
        <SelectGroup >
          <SelectItem key={null} value={null}>
            {props.placeholder}
          </SelectItem>
          {props.enumOptions?.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
        <FieldDescription className="text-destructive">
          {props.error ?? ""}
        </FieldDescription>
    </Field>
  )
}
