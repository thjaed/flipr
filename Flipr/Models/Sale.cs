using Flipr.Enums;

namespace Flipr.Models;

public class Sale
{
    public int Id { get; set; }
    public int? ListingId { get; set; }
    public Listing? Listing { get; set; }
    public decimal SalePrice { get; set; }
    public decimal Fees { get; set; }
    public decimal ShippingCost { get; set; }
    public decimal NetRevenue { get; set; }
    public DateOnly SoldAt { get; set; }
    public SaleStatus Status { get; set; }
    public string? Notes { get; set; }
    public int TransactionId { get; set; }
    public required Transaction Transaction { get; set; }
}

public class SaleSummaryDto
{
    public int Id { get; set; }
    public int? ListingId { get; set; }
    public decimal SalePrice { get; set; }
    public decimal Fees { get; set; }
    public decimal ShippingCost { get; set; }
    public decimal NetRevenue { get; set; }
    public DateOnly SoldAt { get; set; }
    public required EnumOption Status { get; set; }
}