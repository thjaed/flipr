import type { EnumOption } from "./EnumOption"

export interface Build {
    id: number,
    pcName: string,
    buildStatus: EnumOption,
    notes: string
}