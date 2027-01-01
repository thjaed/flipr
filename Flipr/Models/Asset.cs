using Flipr.Enums;
using System.Reflection;
using System.ComponentModel.DataAnnotations;
using Flipr.Helpers;

namespace Flipr.Models;

public class Asset
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public AssetType Type { get; set; }
    public int? BuildId { get; set; }
    public Build? Build { get; set; }
    public int? PurchaseTransactionId { get; set; }
    public Transaction? PurchaseTransaction { get; set; }
    public string? Notes { get; set; }

    public AssetDto ToAssetDto(string? pcName = null)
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

        return new AssetDto
        {
            Id = Id,
            Name = Name,
            Type = EnumHelpers.ToEnumOption(Type),
            BuildSummary = buildSummary,
            PurchaseTransactionId = PurchaseTransactionId,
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
    public required string Name { get; set; }
    public required EnumOption Type { get; set; }
    public BuildSummaryDto? BuildSummary { get; set; }
    public int? PurchaseTransactionId { get; set; }
    public string? Notes { get; set; }
}

public class AssetSummaryDto
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public required EnumOption Type { get; set; }
    public BuildSummaryDto? BuildSummary { get; set; }
}

public class AssetCreationDto
{
    [Required]
    public required string Name { get; set; }
    [Required]
    public required string TypeValue { get; set; }
    public int? BuildId { get; set; }
    public string? Notes { get; set; }
    public EmbeddedTransactionCreationDto? newTransaction { get; set; }
}

public class AssetUpdateDto
{
    public string? Name { get; set; }
    public string? TypeValue { get; set; }
    public int? BuildId { get; set; }
    public int? PurchaseTransactionId { get; set; }
    public string? Notes { get; set; }
}