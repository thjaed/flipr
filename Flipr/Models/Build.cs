using Flipr.Enums;

namespace Flipr.Models;

public class Build
{
    public int Id { get; set; }
    public BuildStatus Status { get; set; }
    public string? Notes { get; set; }
    public ICollection<Asset> Assets { get; set; } = [];
}