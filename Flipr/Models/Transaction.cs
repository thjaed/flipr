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