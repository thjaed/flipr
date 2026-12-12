using Microsoft.EntityFrameworkCore;
using Flipr.Models;

namespace Flipr.Data;

public class FliprDbContext : DbContext
{
    public FliprDbContext(DbContextOptions<FliprDbContext> options)
        : base(options)
    {
    }

    public DbSet<Asset> Assets { get; set; }
    public DbSet<Build> Builds { get; set; }
    public DbSet<Listing> Listings { get; set; }
    public DbSet<Sale> Sales { get; set; }
    public DbSet<Transaction> Transactions { get; set; }
}