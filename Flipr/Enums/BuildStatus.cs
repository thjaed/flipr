namespace Flipr.Enums;
using System.ComponentModel.DataAnnotations;

public enum BuildStatus
{
    [Display(Name = "Testing")]
    Testing,
    
    [Display(Name = "Completed")]
    Completed
}