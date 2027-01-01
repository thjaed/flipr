using Flipr.Enums;
using System.ComponentModel.DataAnnotations;
using Flipr.Helpers;

namespace Flipr.Models;

public class Transaction
{
    public int Id { get; set; }
    public required DateOnly Date { get; set; }
    public required TransactionType Type { get; set; }
    public required string Memo { get; set; }
    public required decimal Amount { get; set; }
    public string? Url { get; set; }
    public string? Notes { get; set; }
    public ICollection<Asset> PurchaseAssets { get; set; } = [];

    public TransactionSummaryDto ToTransactionSummaryDto()
    {
        return new TransactionSummaryDto
        {
            Id = Id,
            Date = Date,
            Memo = Memo,
            Type = EnumHelpers.ToEnumOption(Type),
            Amount = Amount
        };
    }

    public TransactionDto ToTransactionDto()
    {
        List<AssetSummaryDto> PurchaseAssetSummaries = PurchaseAssets.Select((x) => x.ToAssetSummaryDto()).ToList();
        return new TransactionDto
        {
            Id = Id,
            Date = Date,
            Type = EnumHelpers.ToEnumOption(Type),
            Memo = Memo,
            Amount = Amount,
            Notes = Notes,
            Url = Url,
            PurchaseAssets = PurchaseAssetSummaries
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
    public string? Url { get; set; }
    public string? Notes { get; set; }
    public List<AssetSummaryDto> PurchaseAssets { get; set; } = [];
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
    [Required]
    public required DateOnly Date { get; set; }
    [Required]
    public required string TypeValue { get; set; }
    [Required]
    public required string Memo { get; set; }
    [Required]
    public required decimal Amount { get; set; }
    public string? Url { get; set; }
    public string? Notes { get; set; }
}

public class TransactionEditDto
{
    public DateOnly? Date { get; set; }
    public string? TypeValue { get; set; }
    public string? Memo { get; set; }
    public decimal? Amount { get; set; }
    public string? Url { get; set; }
    public string? Notes { get; set; }
}

public class EmbeddedTransactionCreationDto
{
    [Required]
    public required string Memo { get; set; }
    [Required]
    public DateOnly Date { get; set; }
    [Required]
    public decimal Amount { get; set; }
    public string? Url { get; set; }
}
