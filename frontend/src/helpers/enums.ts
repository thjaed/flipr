import { type EnumOption } from "@/models/EnumOption";

export function getOptionLabel(options: EnumOption[], value: string) {
    for (let opt of options) {
        if (opt.value == value) {
            return opt.label
        }
    }
}