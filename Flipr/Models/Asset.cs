using Flipr.Enums;

namespace Flipr.Models;

public class Asset
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public AssetType Type { get; set; }
    public decimal PurchaseCost { get; set; }
    public string? PurchaseLink { get; set; }
    public int? BuildId { get; set; }
    public Build? Build { get; set; }
    public int? PurchaseTransactionId { get; set; }
    public Transaction? PurchaseTransaction { get; set; }
    public int? ListingId { get; set; }
    public Listing? Listing { get; set; }
    public string? Notes { get; set; }
}

public class AssetDto
{
    public List<int> asset_ids { get; set; } = [];
}