using Flipr.Enums;
using System.Reflection;
using System.ComponentModel.DataAnnotations;

namespace Flipr.Models;

public class Asset
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public AssetType Type { get; set; }
    public string? PurchaseLink { get; set; }
    public int? BuildId { get; set; }
    public Build? Build { get; set; }
    public int? PurchaseTransactionId { get; set; }
    public Transaction? PurchaseTransaction { get; set; }
    public int? ListingId { get; set; }
    public Listing? Listing { get; set; }
    public string? Notes { get; set; }

    public AssetDto ToAssetDto(string? pcName = null)
    {
        string typeLabel = Type.GetType().GetField(Type.ToString())!.GetCustomAttribute<DisplayAttribute>()!.Name ?? "";
        BuildSummaryDto? buildSummary = null;
        
        if (pcName != null && BuildId != null)
        {
            buildSummary = new BuildSummaryDto
            {
                BuildId = BuildId.Value, // .Value needed because of weird null type check
                PcName = pcName
            };
        }

        return new AssetDto
        {
            Id = Id,
            Name = Name,
            AssetTypeLabel = typeLabel,
            AssetTypeValue = Type.ToString(),
            PurchaseLink = PurchaseLink,
            BuildSummary = buildSummary,
            PurchaseTransactionId = PurchaseTransactionId,
            ListingId = ListingId,
            Notes = Notes
        };
    }
}

public class AssetDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string AssetTypeLabel { get; set; } = ""; // TODO: make this an EnumOption
    public string AssetTypeValue { get; set; } = "";
    public decimal? PurchaseCost { get; set; }
    public string? PurchaseLink { get; set; }
    public BuildSummaryDto? BuildSummary { get; set; }
    public int? PurchaseTransactionId { get; set; }
    public int? ListingId { get; set; }
    public string? Notes { get; set; }

    public Asset ToAsset()
    {
        AssetType type = Enum.Parse<AssetType>(AssetTypeValue);
        return new Asset
        {
            Id = Id,
            Name = Name,
            Type = type,
            PurchaseLink = PurchaseLink,
            BuildId = BuildSummary != null ? BuildSummary.BuildId : null,
            PurchaseTransactionId = PurchaseTransactionId,
            ListingId = ListingId,
            Notes = Notes
        };
    }
}

public class AssetCreationDto
{
    [Required]
    public string Name { get; set; } = "";

    [Required]
    public string AssetTypeValue { get; set; } = "";
    public string? PurchaseLink { get; set; }
    public AssetTransactionCreationDto? newTransaction { get; set; }
}

public class AssetUpdateDto
{
    public string? Name { get; set; }
    public string? AssetTypeValue { get; set; }
    public string? PurchaseLink { get; set; }
    public int? BuildId { get; set; }
    public int? PurchaseTransactionId { get; set; }
    public int? ListingId { get; set; }
    public string? Notes { get; set; }
}