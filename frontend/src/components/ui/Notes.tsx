import {
  Field,
  FieldLabel,
} from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

interface NotesProps {
    placeholder: string,
    value: string,
    onChange: (e: any) => void,

}
export function Notes(props: NotesProps) {
  return (
    <Field>
      <FieldLabel>Notes</FieldLabel>
      <Textarea onChange={props.onChange} value={props.value} placeholder={props.placeholder} />
    </Field>
  )
}
