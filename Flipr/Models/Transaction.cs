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
    public int PotId { get; set; }
    public required Pot Pot { get; set; }
    public ICollection<Asset> PurchaseAssets { get; set; } = [];
    public Sale? Sale { get; set; }
}