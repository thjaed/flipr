using Flipr.Enums;

namespace Flipr.Models;

public class Listing
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string? Description { get; set; }
    public string? Platform { get; set; }
    public string? Url { get; set; }
    public ListingStatus Status { get; set; }
    public decimal Price { get; set; }
    public DateOnly? ListedAt { get; set; }
    public string? Notes { get; set; }
    public ListingType Type { get; set; }
    public ICollection<Asset> Assets { get; set; } = [];
    public Sale? Sale { get; set; }
}