using Flipr.Enums;

namespace Flipr.Models;

public class Build
{
    public int Id { get; set; }
    public BuildStatus Status { get; set; }
    public string? Notes { get; set; }
    public ICollection<Asset> Assets { get; set; } = [];
}

public class BuildDto
{
    public int Id { get; set; }
    public string PcName { get; set; } = "";
    public string BuildStatusLabel { get; set; } = "";
    public string BuildStatusValue { get; set; } = "";
    public string? Notes { get; set; }
}

public class BuildCreationDto
{
    public int PcAssetId { get; set; }
    public List<int> AssetIds { get; set; } = [];
}