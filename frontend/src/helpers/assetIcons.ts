import { Cable, CircuitBoard, Cpu, Gpu, HardDrive, MemoryStick, Package, PcCase, Zap, type LucideIcon } from "lucide-react";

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
        case "Motherboard":
            return CircuitBoard
        case "Power Supply":
            return Zap
        case "PC Case":
            return PcCase
        case "Cable":
            return Cable
        default:
            return Package
    }
}