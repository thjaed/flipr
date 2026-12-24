using Flipr.Enums;
using System.Reflection;
using System.ComponentModel.DataAnnotations;

namespace Flipr.Models;

public class Transaction
{
    public int Id { get; set; }
    public required DateOnly Date { get; set; }
    public required TransactionType Type { get; set; }
    public required string Memo { get; set; }
    public required decimal Amount { get; set; }
    public string? Notes { get; set; }
    public ICollection<Asset> PurchaseAssets { get; set; } = [];
    public Sale? Sale { get; set; }

    public TransactionSummaryDto ToTransactionSummaryDto()
    {
        string typeLabel = Type.GetType().GetField(Type.ToString())!.GetCustomAttribute<DisplayAttribute>()!.Name ?? Type.ToString();
        return new TransactionSummaryDto
        {
          Id = Id,  
          Date = Date,
          Memo = Memo,
          Type = new EnumOption{value=Type.ToString(), label=typeLabel},
          Amount = Amount
        };
    }

    public TransactionDto ToTransactionDto()
    {
        string typeLabel = Type.GetType().GetField(Type.ToString())!.GetCustomAttribute<DisplayAttribute>()!.Name ?? Type.ToString();
        return new TransactionDto
        {
            Id = Id,  
            Date = Date,
            Type = new EnumOption{value=Type.ToString(), label=typeLabel},
            Memo = Memo,
            Amount = Amount,
            Notes = Notes,
            PurchaseAssets = PurchaseAssets.ToList()
        };
    }
}

public class TransactionDto
{
    public int Id { get; set; }
    public required DateOnly Date { get; set; }
    public required EnumOption Type { get; set; }
    public required string Memo { get; set; }
    public required decimal Amount { get; set; }
    public string? Notes { get; set; }
    public List<Asset> PurchaseAssets { get; set; } = [];
}

public class TransactionSummaryDto
{
    public int Id { get; set; }
    public DateOnly Date { get; set; }
    public required EnumOption Type { get; set; }
    public required string Memo { get; set; } 
    public required decimal Amount { get; set; }
}

public class TransactionCreationDto
{
    public required DateOnly Date { get; set; }
    public required string TypeValue { get; set; }
    public required string Memo { get; set; }
    public required decimal Amount { get; set; }
    public string? Notes { get; set; }
    public List<int> PurchaseAssets { get; set; } = [];
}

public class AssetTransactionCreationDto
{
    [Required]
    public string Memo { get; set; } = "";
    
    [Required]
    public DateOnly Date { get; set; }

    [Required]
    public decimal Amount { get; set; }
}

public class TransactionEditDto
{
    public DateOnly? Date { get; set; }
    public string? TypeValue { get; set; }
    public string? Memo { get; set; }
    public decimal? Amount { get; set; }
    public string? Notes { get; set; }
    public List<int> PurchaseAssets { get; set; } = [];
}