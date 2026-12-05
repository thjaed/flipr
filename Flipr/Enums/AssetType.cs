using System.ComponentModel.DataAnnotations;

namespace Flipr.Enums;

public enum AssetType
{
    [Display(Name = "PC")]
    PC,

    [Display(Name = "Processor")]
    CPU,

    [Display(Name = "Graphics Card")]
    GPU,

    [Display(Name = "Memory")]
    RAM,

    [Display(Name = "Storage")]
    Storage,

    [Display(Name = "Motherboard")]
    Motherboard,

    [Display(Name = "Power Supply")]
    PSU,

    [Display(Name = "PC Case")]
    Case,

    [Display(Name = "Cable")]
    Cable,

    [Display(Name = "Other")]
    Other
}

public class AssetTypeOption
{
    public string value { get; set; } = "";
    public string label { get; set; } = "";
}
public class AssetTypeDto
{
    List<AssetTypeOption> Types { get; set; } = [];
}