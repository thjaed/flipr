import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Field, FieldLabel } from "@/components/ui/field";

import type { EnumOption } from "@/models/EnumOption"

interface EnumSelectProps {
  label: string,
  enumOptions: EnumOption[],
  value: string | null,
  onValueChange: (value: string | null) => void
}

export function EnumSelect(props: EnumSelectProps) {
  return (
    <Field>
      <FieldLabel>{props.label}</FieldLabel>
      <Select value={props.value} onValueChange={props.onValueChange} items={props.enumOptions}>
      <SelectTrigger className="w-full max-w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {props.enumOptions?.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
    </Field>
  )
}
