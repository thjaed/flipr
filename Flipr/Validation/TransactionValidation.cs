
using Flipr.Enums;
using Flipr.Errors;
using Flipr.Models;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace Flipr.Validation;

public static class TransactionValidation
{
    // this does API request validation (not db logic or server errors)
    public static ApiError? ValidateTransaction(TransactionCreationDto dto)
    {
        Dictionary<string, string> errors = [];

        if (!Enum.TryParse<TransactionType>(dto.TypeValue, ignoreCase: true, out var type) || !Enum.IsDefined(type))
        {
            errors["typeValue"] = "Invalid transaction type";
        }

        if (dto.Memo.Trim() == "")
            errors["memo"] = "Memo is required";

        if (dto.Memo.Length > 100)
            errors["memo"] = "Memo must be less than 100 chars";

        if (dto.Notes != null && dto.Notes.Length > 1000)
            errors["notes"] = "Notes must be less than 1000 chars";

        if (dto.Amount == 0)
            errors["amount"] = "Amount cannot be 0.00";

        // types that must be greater than 0 (income)
        if (dto.Amount <= 0 && (type == TransactionType.Refund || type == TransactionType.Income))
            errors["amount"] = "Amount must be greater than 0.00";

        // types that must be less than 0 (payments)
        if (dto.Amount >= 0 && (type == TransactionType.CustomerRefund || type == TransactionType.Withdrawal || type == TransactionType.Purchase))
            errors["amount"] = "Amount must be less than 0.00";

        if (dto.Date > DateOnly.FromDateTime(DateTime.Today))
            errors["date"] = "Date cannot be in the future";

        if (errors.Count > 0)
        {
            return new ApiError { Errors = errors };
        }
        else return null;

    }

    public static ApiError? ValidateEdit(TransactionEditDto dto, Transaction transaction)
    {
        Dictionary<string, string> errors = [];

        TransactionType type = transaction.Type;

        if (dto.TypeValue != null)
        {
            if (!Enum.TryParse<TransactionType>(
                dto.TypeValue,
                ignoreCase: true,
                out var parsedType) ||
                !Enum.IsDefined(parsedType))
            {
                errors["typeValue"] = "Invalid transaction type";
            }
            else
            {
                type = parsedType;
            }
        }

        if (dto.Memo != null && dto.Memo.Trim() == "")
            errors["memo"] = "Memo is required";

        if (dto.Memo != null && dto.Memo.Length > 100)
            errors["memo"] = "Memo must be less than 100 chars";

        if (dto.Notes != null && dto.Notes.Length > 1000)
            errors["notes"] = "Notes must be less than 1000 chars";

        if (dto.Amount == 0)
            errors["amount"] = "Amount cannot be 0.00";

        // types that must be greater than 0 (income)
        if (dto.Amount <= 0 && (type == TransactionType.Refund || type == TransactionType.Income))
            errors["amount"] = "Amount must be greater than 0.00";

        // types that must be less than 0 (payments)
        if (dto.Amount >= 0 && (type == TransactionType.CustomerRefund || type == TransactionType.Withdrawal || type == TransactionType.Purchase))
            errors["amount"] = "Amount must be less than 0.00";

        if (dto.Date > DateOnly.FromDateTime(DateTime.Today))
            errors["date"] = "Date cannot be in the future";

        if (errors.Count > 0)
        {
            return new ApiError { Errors = errors };
        }
        else return null;

    }

    public static ApiError? ValidateEmbeddedTransaction(EmbeddedTransactionCreationDto dto)
    {
        Dictionary<string, string> errors = [];

        if (dto.Memo.Trim() == "")
            errors["memo"] = "Memo is required";

        if (dto.Memo.Length > 100)
            errors["memo"] = "Memo must be less than 100 chars";

        if (dto.Amount <= 0)
            errors["amount"] = "Amount must be greater than 0.00";

        if (dto.Date > DateOnly.FromDateTime(DateTime.Today))
            errors["date"] = "Date cannot be in the future";

        if (errors.Count > 0)
        {
            return new ApiError { Errors = errors };
        }
        else return null;
    }
}