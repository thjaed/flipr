import { Cable, Cpu, Gpu, HardDrive, MemoryStick, Package, PcCase, type LucideIcon } from "lucide-react";

export function getAssetIcon(type: string): LucideIcon {
    switch (type) {
        case "PC":
            return PcCase
        case "CPU":
            return Cpu
        case "GPU":
            return Gpu
        case "RAM":
            return MemoryStick
        case "Storage":
            return HardDrive
        case "PowerCable":
            return Cable
        default:
            return Package
    }
}