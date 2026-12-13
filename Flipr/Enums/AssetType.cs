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

    [Display(Name = "Power Cable")]
    PowerCable,

    [Display(Name = "Other")]
    Other
}