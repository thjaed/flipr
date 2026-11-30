using Flipr.Data;
using Flipr.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<FliprDbContext>(options =>
    options.UseNpgsql("Host=localhost;Port=5432;Database=flipr;Username=flipr;Password=fliprpassword"));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.MapGet("/assets", (FliprDbContext db) =>
{
    // get all assets
    List<Asset> assets = db.Assets.OrderBy(x => x.Id).ToList();
    return assets;
});

app.MapPost("/assets", (Asset asset, FliprDbContext db) =>
{
    // add an asset
    db.Assets.Add(asset);
    db.SaveChanges();

    return Results.Ok(asset);
});

app.MapPut("/assets/{id}", (int id, Asset asset, FliprDbContext db) =>
{
    // update an asset
    Asset? currentAsset = db.Assets.Find(id);
    if (currentAsset == null) return Results.NotFound();
    
    currentAsset.Name = asset.Name;
    currentAsset.Type = asset.Type;
    currentAsset.PurchaseCost = asset.PurchaseCost;
    currentAsset.PurchaseLink = asset.PurchaseLink;
    currentAsset.BuildId = asset.BuildId;
    currentAsset.PurchaseTransactionId = asset.PurchaseTransactionId;
    currentAsset.PurchaseTransaction = asset.PurchaseTransaction;
    currentAsset.ListingId = asset.ListingId;
    db.SaveChanges();

    return Results.Ok(currentAsset);
});

app.MapDelete("/assets/{id}", (int id, FliprDbContext db) =>
{
    // delete an asset
    Asset? asset = db.Assets.Find(id);
    if (asset == null) return Results.NotFound();

    db.Assets.Remove(asset);
    db.SaveChanges();

    return Results.Ok();
});

app.Run();
