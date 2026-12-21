import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import clsx from "clsx"

interface InputFieldProps {
    placeholder?: string,
    label: string,
    description?: string,
    value: string,
    onChange: (e: any) => void,
    error?: string
}
export function InputField(props: InputFieldProps) {
  return (
    <Field data-invalid={props.error ? true : undefined}>
      <FieldLabel>{props.label}</FieldLabel>
      <Input aria-invalid={props.error ? true : undefined} value={props.value} onChange={props.onChange} placeholder={props.placeholder} />
      <FieldDescription className={clsx(props.error && "text-destructive")}>
        {props.error ? props.error : props.description}
      </FieldDescription>
    </Field>
  )
}
