namespace Flipr.Models;

public class Pot
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public ICollection<Transaction> Transactions { get; set; } = [];
}

