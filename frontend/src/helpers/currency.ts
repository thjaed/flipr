export function formatCurrencyDecimal(amount: number) {
  return Intl.NumberFormat("en-GB", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCurrency(amount: number, posPrefix: string = "+", negPrefix: string = "-"): string {
    const positive = amount >= 0
    const formattedValue = formatCurrencyDecimal(Math.abs(amount))

    const posNegPrefix: string = (positive ? posPrefix : negPrefix);
    const prefix: string = "£";

    return `${posNegPrefix}${prefix}${formattedValue}`
}