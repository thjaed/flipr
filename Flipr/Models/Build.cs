using Flipr.Enums;
using System.Reflection;
using System.ComponentModel.DataAnnotations;

namespace Flipr.Models;

public class Build
{
    public int Id { get; set; }
    public BuildStatus Status { get; set; }
    public string? Notes { get; set; }
    public ICollection<Asset> Assets { get; set; } = [];

    public BuildDto ToBuildDto()
    {
        string pcName = Assets.SingleOrDefault(x => x.Type == AssetType.PC)?.Name ?? "Unnamed Build";
        string statusLabel = Status.GetType().GetField(Status.ToString())!.GetCustomAttribute<DisplayAttribute>()!.Name ?? "";
        
        return new BuildDto
        {
            Id=Id,
            PcName=pcName,
            BuildStatus=new EnumOption{value=Status.ToString(), label=statusLabel},
            Notes=Notes
        };
    }
}

public class BuildDto
{
    public int Id { get; set; }
    public string PcName { get; set; } = "";
    public required EnumOption BuildStatus { get; set; }
    public string? Notes { get; set; }
}

public class BuildSummaryDto
{
    public int BuildId { get; set; }
    public string PcName { get; set; } = "";
}

public class BuildCreationDto
{
    public int? PcAssetId { get; set; }
    public AssetCreationDto? newPC { get; set; }
    public List<AssetCreationDto> NewAssets { get; set; } = [];
    public List<int> AssetIds { get; set; } = [];
    public EmbeddedTransactionCreationDto? newTransaction { get; set; }
}

public class BuildUpdateDto
{
    public string BuildStatusValue { get; set; } = "";
    public string? Notes { get; set; }
    public List<int>? AssetIds { get; set; } = [];
}