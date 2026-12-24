"use client";

import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";

interface DatePickerProps {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  error?: string;
}
export function DatePicker(props: DatePickerProps) {
  return (
    <Field data-invalid={props.error ? true : undefined}>
      <FieldLabel>Date</FieldLabel>
      <Popover>
        <PopoverTrigger
          render={
            <Button
              aria-invalid={props.error ? true : undefined}            
              variant={"outline"}
              data-empty={!props.value}
              className="w-53 justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
            >
              {props.value ? (
                format(props.value, "PPP")
              ) : (
                <span>Pick a date</span>
              )}
              <ChevronDownIcon data-icon="inline-end" />
            </Button>
          }
        />
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={props.value}
            onSelect={props.onChange}
            defaultMonth={props.value}
          />
        </PopoverContent>
      </Popover>
      <FieldDescription className="text-destructive">
        {props.error ?? ""}
      </FieldDescription>
    </Field>
  );
}
