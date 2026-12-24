using System.Reflection;
using System.ComponentModel.DataAnnotations;

namespace Flipr.Helpers;

public static class EnumHelpers
{
    public static EnumOption ToEnumOption(Enum value)
    {
        var attribute = value.GetType()
            .GetField(value.ToString())?
            .GetCustomAttribute<DisplayAttribute>();

        string typeLabel = attribute?.Name ?? value.ToString();

        EnumOption enumOption = new EnumOption
        {
            value= value.ToString(),
            label= typeLabel
        };

        return enumOption;
    }
}