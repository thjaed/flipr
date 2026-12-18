import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { EnumOption } from "@/models/EnumOption"
import {useState, useEffect, type ReactNode } from "react"

interface EnumSelectProps {
  label: string,
  enumOptions?: EnumOption[]
}

export function EnumSelect(props: EnumSelectProps) {
  return (
    <Select >
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder={props.label} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {props.enumOptions?.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
