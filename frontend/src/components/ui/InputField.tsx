import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

interface InputFieldProps {
    placeholder?: string,
    label: string,
    description?: string,
    value: string,
    onChange: (e: any) => void
}
export function InputField(props: InputFieldProps) {
  return (
    <Field>
      <FieldLabel>{props.label}</FieldLabel>
      <Input value={props.value} onChange={props.onChange} placeholder={props.placeholder} />
      <FieldDescription>
        {props.description}
      </FieldDescription>
    </Field>
  )
}
