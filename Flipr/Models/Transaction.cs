using Flipr.Enums;

namespace Flipr.Models;

public class Transaction
{
    public int Id { get; set; }
    public DateOnly Date { get; set; }
    public TransactionType Type { get; set; }
    public string Description { get; set; } = "";
    public decimal Amount { get; set; }
    public string? Notes { get; set; }
    public ICollection<Asset> PurchaseAssets { get; set; } = [];
    public Sale? Sale { get; set; }

    public TransactionSummaryDto ToTransactionSummaryDto()
    {
        return new TransactionSummaryDto
        {
          Id = Id,  
          Date = Date,
          Description = Description,
          Type = new EnumOption{value=Type.ToString(), label=Type.ToString()},
          Amount = Amount
        };
    }
}

public class TransactionSummaryDto
{
    public int Id { get; set; }
    public DateOnly Date { get; set; }
    public EnumOption Type { get; set; } = new EnumOption{};
    public string Description { get; set; } = "";
    public decimal Amount { get; set; }
}

public class TransactionCreationDto
{
    public DateOnly Date { get; set; }
    public required EnumOption Type { get; set; }
    public required string Description { get; set; }
    public decimal Amount { get; set; }
    public string? Notes { get; set; }
    public List<int> PurchaseAssets { get; set; } = [];
}