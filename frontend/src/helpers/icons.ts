import { Cable, Cpu, CreditCard, Gpu, HandCoins, HardDrive, MemoryStick, Package, PackageArrowBendUpLeft, PcCase, ShoppingCart, Wallet, type LucideIcon } from "lucide-react";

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

export function getTransactionIcon(type: string): LucideIcon {
    switch (type) {
        case "Income":
            return HandCoins
        case "Purchase":
            return ShoppingCart
        case "Refund":
            return PackageArrowBendUpLeft
        case "Customer Refund":
            return PackageArrowBendUpLeft
        case "Withdrawal":
            return Wallet
        default:
            return CreditCard
    }
}