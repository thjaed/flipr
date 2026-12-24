using Flipr.Enums;
using System.Reflection;
using System.ComponentModel.DataAnnotations;
using Flipr.Helpers;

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

    public AssetSummaryDto ToAssetSummaryDto(string? pcName = null)
    {
        BuildSummaryDto? buildSummary = null;
        
        if (pcName != null && BuildId != null)
        {
            buildSummary = new BuildSummaryDto
            {
                BuildId = BuildId.Value, // .Value needed because of weird null type check
                PcName = pcName
            };
        }

        return new AssetSummaryDto
        {
            Id = Id,
            Name = Name,
            Type = EnumHelpers.ToEnumOption(Type),
            BuildSummary = buildSummary,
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

public class AssetSummaryDto
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public required EnumOption Type { get; set; }
    public BuildSummaryDto? BuildSummary { get; set; }
}

public class AssetCreationDto
{
    [Required]
    public string Name { get; set; } = "";

    [Required]
    public string AssetTypeValue { get; set; } = "";
    public string? PurchaseLink { get; set; }
    public EmbeddedTransactionCreationDto? newTransaction { get; set; }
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