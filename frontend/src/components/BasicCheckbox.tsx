import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { useId } from "react"

interface BasicCheckboxProps {
  label: string,
  checked: boolean,
  onCheckedChange: (checked: boolean) => void,
}
export function BasicCheckbox(props: BasicCheckboxProps) {
  const id = useId();

  return (
    <FieldGroup className="hover:cursor-pointer">
      <Field orientation="horizontal">
        <Checkbox id={id} name={props.label} onCheckedChange={props.onCheckedChange} checked={props.checked} />
        <FieldLabel className="text-sm" htmlFor={id}>
          {props.label}
        </FieldLabel>
      </Field>
    </FieldGroup>
  )
}
