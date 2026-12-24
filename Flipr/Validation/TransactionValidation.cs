
using Flipr.Models;

namespace Flipr.Validation;

public static class TransactionValidation
{
    public static Dictionary<string, string> ValidateAssetTransaction(AssetTransactionCreationDto dto)
    {
        Dictionary<string, string> errors = [];

        if (dto.Memo.Trim() == "")
            errors["memo"] = "Memo is required";
        
        if (dto.Amount <= 0)
            errors["amount"] = "Amount must be greater than 0.00";
        
        if (dto.Date > DateOnly.FromDateTime(DateTime.Today))
            errors["date"] = "Date cannot be in the future";
        
        return errors;
    }
}