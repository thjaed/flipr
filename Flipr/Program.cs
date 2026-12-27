using Flipr.Data;
using Flipr.Enums;
using Flipr.Models;
using Microsoft.EntityFrameworkCore;
using Flipr.Validation;
using Flipr.Helpers;
using Flipr.Errors;

var MyAllowSpecificOrigins = "_myAllowSpecificOrigins";
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<FliprDbContext>(options =>
    options.UseNpgsql("Host=localhost;Port=5432;Database=flipr;Username=flipr;Password=fliprpassword"));

builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
                      policy =>
                      {
                          policy.WithOrigins("http://localhost:5173").AllowAnyHeader().AllowAnyMethod();
                      });
});
var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors(MyAllowSpecificOrigins);

app.MapGet("/assets", (FliprDbContext db) =>
{
    // TODO: make this return AssetSummaryDto
    // get all assets
    List<Asset> assets = db.Assets.OrderBy(x => x.Id).ToList();

    // convert assets to asset DTOs for the frontend
    List<AssetDto> asset_dtos = [];
    foreach (Asset asset in assets)
    {
        Asset? pc = db.Assets.SingleOrDefault((x) => x.BuildId != null && x.BuildId == asset.BuildId && x.Type == AssetType.PC);
        if (pc != null)
        {
            asset_dtos.Add(asset.ToAssetDto(pc.Name));
        }
        else
        {
            asset_dtos.Add(asset.ToAssetDto());
        }
    }
    return asset_dtos;
});

app.MapPost("/assets", (AssetCreationDto assetDto, FliprDbContext db) =>
{
    // create an asset
    if (assetDto.Name == null || assetDto.AssetTypeValue == null) return Results.BadRequest();

    // string length checks
    if (assetDto.Name.Length > 100) return Results.BadRequest();
    if (assetDto.AssetTypeValue.Length > 100) return Results.BadRequest();
    if (assetDto.PurchaseLink != null && assetDto.PurchaseLink.Length > 2000) return Results.BadRequest();

    // trim whitespace
    assetDto.Name = assetDto.Name.Trim();
    if (assetDto.PurchaseLink != null) assetDto.PurchaseLink = assetDto.PurchaseLink.Trim();

    if (assetDto.Name == "" || assetDto.PurchaseLink == "") return Results.BadRequest();

    AssetType type = Enum.Parse<AssetType>(assetDto.AssetTypeValue);

    Asset asset;

    if (type == AssetType.PC)
    {
        // add a build if the asset is a PC
        Build build = new Build();
        db.Builds.Add(build);

        asset = new Asset
        {
            Name = assetDto.Name,
            Type = type,
            PurchaseLink = assetDto.PurchaseLink,
            Build = build
        };
        db.Assets.Add(asset);
    }
    else
    {
        asset = new Asset
        {
            Name = assetDto.Name,
            Type = type,
            PurchaseLink = assetDto.PurchaseLink
        };
        db.Assets.Add(asset);
    }

    if (assetDto.newTransaction != null)
    {
        ApiError? errors = TransactionValidation.ValidateEmbeddedTransaction(assetDto.newTransaction, TransactionType.Purchase);
        if (errors != null) return Results.BadRequest(errors);

        Transaction transaction = new Transaction
        {
            Date = assetDto.newTransaction.Date,
            Type = TransactionType.Purchase,
            Memo = assetDto.newTransaction.Memo,
            Amount = assetDto.newTransaction.Amount,
            PurchaseAssets = [asset]
        };

        db.Transactions.Add(transaction);
    }

    db.SaveChanges();
    return Results.Ok(assetDto);
});

app.MapPut("/assets/{id}", (int id, AssetUpdateDto asset, FliprDbContext db) =>
{
    // TODO: fix this endpoint
    
    // update an asset
    Asset? currentAsset = db.Assets.Find(id);
    if (currentAsset == null) return Results.NotFound();

    // string length checks
    if (asset.Name != null && asset.Name.Length > 100) return Results.BadRequest();
    if (asset.Notes != null && asset.Notes.Length > 2000) return Results.BadRequest();
    if (asset.AssetTypeValue != null && asset.AssetTypeValue.Length > 100) return Results.BadRequest();
    if (asset.PurchaseLink != null && asset.PurchaseLink.Length > 2000) return Results.BadRequest();

    // trim whitespace from start and end of strings
    if (asset.Name != null) asset.Name = asset.Name.Trim();
    if (asset.PurchaseLink != null) asset.PurchaseLink = asset.PurchaseLink.Trim();
    if (asset.Notes != null) asset.Notes = asset.Notes.Trim();

    // make empty strings null
    if (asset.Name == "") asset.Name = null;
    if (asset.PurchaseLink == "") asset.PurchaseLink = null;
    if (asset.Notes == "") asset.Notes = null;

    // update strings
    if (asset.Name != null) currentAsset.Name = asset.Name;
    currentAsset.PurchaseLink = asset.PurchaseLink;
    currentAsset.Notes = asset.Notes;

    if (asset.AssetTypeValue != null)
    {
        // update type
        AssetType type = Enum.Parse<AssetType>(asset.AssetTypeValue);

        if (currentAsset.Type == AssetType.PC && type != AssetType.PC)
        {
            // if the type is changing from a PC, remove a build that may be associated
            Build? build = db.Builds.Find(currentAsset.BuildId);
            if (build != null) db.Builds.Remove(build);

        }
        currentAsset.Type = type; // does this need a try?
    }

    if (asset.BuildId == null)
    {
        // remove build association if it is not specified
        currentAsset.BuildId = null;
    }
    else
    {
        // builds can only have 1 PC and changing the PC gets dangerous
        // why are we doing this???? every pc with a build is rejected (bug)
        if (currentAsset.Type == AssetType.PC) return Results.BadRequest();
        // uodate asocciated build
        Build? build = db.Builds.Find(asset.BuildId);
        if (build != null)
        {
            currentAsset.BuildId = asset.BuildId;
        }
        else
        {
            return Results.NotFound();
        }
    }

    if (asset.PurchaseTransactionId == null)
    {
        // remove transaction if it is not specified
        currentAsset.PurchaseTransactionId = null;
    }
    else
    {
        // update associated transaction
        Transaction? transaction = db.Transactions.Find(asset.PurchaseTransactionId);
        if (transaction != null)
        {
            currentAsset.PurchaseTransactionId = asset.PurchaseTransactionId;
        }
        else
        {
            return Results.NotFound();
        }
    }

    if (asset.ListingId == null)
    {
        // remove assocaited listing if it is not specified
        currentAsset.ListingId = null;
    }
    else
    {
        // update associated listing
        Listing? listing = db.Listings.Find(asset.ListingId);
        if (listing != null)
        {
            currentAsset.ListingId = asset.ListingId;
        }
        else
        {
            return Results.NotFound();
        }
    }

    db.SaveChanges();

    return Results.Ok(currentAsset.ToAssetDto());
});

app.MapDelete("/assets/{id}", (int id, FliprDbContext db) =>
{
    // delete an asset
    Asset? asset = db.Assets.Find(id);
    if (asset == null) return Results.NotFound();

    // delete build if asset is a PC
    Build? build = db.Builds.Find(asset.BuildId);
    if (asset.Type == AssetType.PC && build != null)
    {
        // disassociate other assets from the build
        List<Asset> assets = db.Assets.Where((x) => x.BuildId != null && x.BuildId == build.Id).ToList();
        foreach (Asset a in assets) a.BuildId = null;

        db.Builds.Remove(build);
    }

    db.Assets.Remove(asset);
    db.SaveChanges();

    return Results.Ok();
});

app.MapGet("/asset-types", () =>
{
    // get a label and value for AssetType enum
    List<EnumOption> response = [];

    foreach (AssetType type in Enum.GetValues<AssetType>())
    {
        response.Add(EnumHelpers.ToEnumOption(type));
    }

    return Results.Ok(response);
});

app.MapGet("/build-statuses", () =>
{
    // get a label and value for BuildStatus enum
    List<EnumOption> response = [];

    foreach (BuildStatus status in Enum.GetValues<BuildStatus>())
    {
        response.Add(EnumHelpers.ToEnumOption(status));
    }

    return Results.Ok(response);
});

app.MapGet("/builds", (FliprDbContext db) =>
{
    // get all builds
    List<Build> builds = db.Builds.OrderBy(x => x.Id).ToList();
    List<BuildDto> response = [];
    foreach (Build build in builds)
    {
        // get name of PC associated with the build
        List<Asset> pcNames = db.Assets.Where((x) => x.BuildId != null && x.BuildId == build.Id && x.Type == AssetType.PC).ToList();

        response.Add(build.ToBuildDto());
    }

    return Results.Ok(response);
});

app.MapPost("/builds", (BuildCreationDto buildDto, FliprDbContext db) =>
{
    // create a build

    Asset pc;
    if (buildDto.PcAssetId != null && buildDto.newPC == null)
    {
        // create build with existing PC
        List<Asset> pcs = db.Assets.Where((x) => x.Type == AssetType.PC && x.Id == buildDto.PcAssetId).ToList();

        if (pcs.Count != 1)
        {
            // PC ID specified doesn't exist or isnt a PC
            return Results.BadRequest();
        }
        pc = pcs[0];
        // PC already assigned to another build
        if (pc.BuildId != null) return Results.Conflict();

        // PC ID in asset IDs
        if (buildDto.AssetIds.Contains(pc.Id)) return Results.BadRequest();
    }
    else if (buildDto.newPC != null && buildDto.PcAssetId == null)
    {
        // create a new pc
        pc = new Asset
        {
            Name = buildDto.newPC.Name,
            Type = AssetType.PC,
            PurchaseLink = buildDto.newPC.PurchaseLink
        };
        db.Assets.Add(pc);
    }
    else
    {
        // no pc or 2 pcs
        return Results.BadRequest();
    }

    Build build = new Build();
    db.Builds.Add(build);

    pc.Build = build;

    List<int> ids = buildDto.AssetIds;

    if (ids.Count() > 0)
    {
        // assign existing assets to build
        List<Asset> assets = db.Assets.Where(x => ids.Contains(x.Id)).ToList();

        // not every asset ID exists or there are duplicates (count mismatch)
        if (assets.Count() != buildDto.AssetIds.Count()) return Results.BadRequest();

        foreach (Asset asset in assets)
        {
            // Asset should not be a PC
            if (asset.Type == AssetType.PC) return Results.BadRequest();

            // Asset is already assigned to another build
            if (asset.BuildId != null) return Results.Conflict();

            asset.Build = build;
        }
    }

    List<AssetCreationDto> NewAssetsDtos = buildDto.NewAssets;
    List<Asset> NewAssets = [];

    if (NewAssets.Count() > 0)
    {
        // create new assets and assign them to this build
        foreach (AssetCreationDto newAsset in NewAssetsDtos)
        {
            // create an asset
            if (newAsset.Name == null || newAsset.AssetTypeValue == null) return Results.BadRequest();

            // string length checks
            if (newAsset.Name.Length > 100) return Results.BadRequest();
            if (newAsset.AssetTypeValue.Length > 100) return Results.BadRequest();
            if (newAsset.PurchaseLink != null && newAsset.PurchaseLink.Length > 2000) return Results.BadRequest();

            // trim whitespace
            newAsset.Name = newAsset.Name.Trim();
            if (newAsset.PurchaseLink != null) newAsset.PurchaseLink = newAsset.PurchaseLink.Trim();

            if (newAsset.Name == "" || newAsset.PurchaseLink == "") return Results.BadRequest();

            AssetType type = Enum.Parse<AssetType>(newAsset.AssetTypeValue);

            // Asset should not be a PC
            if (type == AssetType.PC) return Results.BadRequest();

            Asset asset = new Asset
            {
                Name = newAsset.Name,
                Type = type,
                PurchaseLink = newAsset.PurchaseLink,
                Build = build
            };
            db.Assets.Add(asset);
        }
    }

    if (buildDto.newTransaction != null)
    {
        // create a new transaction
        ApiError? errors = TransactionValidation.ValidateEmbeddedTransaction(buildDto.newTransaction, TransactionType.Purchase);
        if (errors != null) return Results.BadRequest(errors);

        Transaction transaction = new Transaction
        {
            Date = buildDto.newTransaction.Date,
            Type = TransactionType.Purchase,
            Memo = buildDto.newTransaction.Memo,
            Amount = buildDto.newTransaction.Amount,
            PurchaseAssets = NewAssets.Append(pc).ToList() // assets for the build + PC asset
        };

        db.Transactions.Add(transaction);
    }

    db.SaveChanges();
    return Results.Ok();
});

app.MapPut("/builds/{id}", (int id, BuildUpdateDto build, FliprDbContext db) =>
{
    // update a build
    Build? currentBuild = db.Builds.Find(id);
    if (currentBuild == null) return Results.NotFound();

    if (build.Notes != null && build.Notes.Length > 2000) return Results.BadRequest();

    if (build.BuildStatusValue != null)
    {
        // update status if it exists
        currentBuild.Status = Enum.Parse<BuildStatus>(build.BuildStatusValue);
    }

    if (build.Notes != null)
    {
        // updates notes if it exists
        currentBuild.Notes = build.Notes;
    }

    if (build.AssetIds != null)
    {
        // update asset list if it exists
        // disassociate current assets
        List<Asset> currentAssets = db.Assets.Where((x) => x.BuildId != null && currentBuild.Id == x.BuildId && x.Type != AssetType.PC).ToList();
        foreach (Asset currentAsset in currentAssets) currentAsset.BuildId = null;

        List<Asset> assets = db.Assets.Where((x) => build.AssetIds.Contains(x.Id)).ToList();
        // not every asset ID exists or there are duplicates (count mismatch)
        if (assets.Count() != build.AssetIds.Count()) return Results.BadRequest();

        foreach (Asset asset in assets) asset.BuildId = id;
    }
    db.SaveChanges();

    return Results.Ok(currentBuild.ToBuildDto());
});

app.MapDelete("/builds/{id}", (int id, FliprDbContext db) =>
{
    // delete a build and disassociate its assets
    Build? build = db.Builds.Find(id);
    if (build == null) return Results.NotFound();

    // assets assigned to this build
    List<Asset> assets = db.Assets.Where((x) => x.BuildId != null && x.BuildId == id).ToList();

    foreach (Asset asset in assets)
    {
        asset.BuildId = null;
        asset.Build = null;
    }
    db.Builds.Remove(build);
    db.SaveChanges();

    return Results.Ok();
});

app.MapGet("/builds/{build_id}/assets", (int build_id, FliprDbContext db) =>
{
    // get all assets assigned to a build
    Build? build = db.Builds.Find(build_id);
    if (build == null) return Results.NotFound();

    var assets = db.Assets
                    .Where(x => x.BuildId != null && x.BuildId == build_id)
                    .Select(x => new
                    {
                        x.Id,
                        x.Name,
                        x.Type,
                        x.PurchaseLink,
                        x.BuildId,
                        x.PurchaseTransactionId,
                        x.ListingId,
                        x.Notes
                    })
                    .OrderBy(x => x.Id)
                    .ToList();

    return Results.Ok(assets);
});

app.MapPost("/builds/{build_id}/assets", (int build_id, List<int> asset_ids, FliprDbContext db) =>
{
    // assign a list of assets to a build
    Build? build = db.Builds.Find(build_id);
    if (build == null) return Results.BadRequest();

    // find assets whos ID is in the list
    List<Asset> assets = db.Assets.Where(x => asset_ids.Contains(x.Id)).ToList();

    if (assets.Count() != asset_ids.Count()) return Results.BadRequest();

    foreach (Asset asset in assets) asset.BuildId = build_id;
    db.SaveChanges();

    return Results.Ok();
});

app.MapGet("/transactions", (FliprDbContext db) =>
{
    // get transactions
    List<Transaction> transactions = db.Transactions.OrderByDescending((x) => x.Date).ToList();
    // convert to summary DTOs
    List<TransactionSummaryDto> response = transactions.Select((x) => x.ToTransactionSummaryDto()).ToList();

    return Results.Ok(response);
});

app.MapGet("/transaction-types", () =>
{
    // get a label and value for TransactionType enum
    List<EnumOption> response = [];

    foreach (TransactionType type in Enum.GetValues<TransactionType>())
    {
        response.Add(EnumHelpers.ToEnumOption(type));
    }

    return Results.Ok(response);
});

app.MapPost("/transactions", (TransactionCreationDto transactionDto, FliprDbContext db) =>
{
    // create a transaction
    ApiError? errors = TransactionValidation.ValidateTransaction(transactionDto);
    if (errors != null) return Results.BadRequest(errors);

    Transaction transaction = new Transaction
    {
        Date = transactionDto.Date,
        Type = Enum.Parse<TransactionType>(transactionDto.TypeValue),
        Memo = transactionDto.Memo,
        Amount = transactionDto.Amount
    };

    db.Transactions.Add(transaction);
    db.SaveChanges();

    return Results.Ok();
});

app.MapGet("/transactions/{id}", (int id, FliprDbContext db) =>
{
    // get individual transaction

    // inlcludes the PurchaseAssets field which is needed for the transaction DTO
    Transaction? transaction = db.Transactions.Include(t => t.PurchaseAssets).FirstOrDefault(t => t.Id == id);

    if (transaction == null) return Results.NotFound(new ApiError
    {
        Errors =
        {
            ["general"] = "Transaction not found"
        }
    });

    return Results.Ok(transaction.ToTransactionDto());
});

app.MapPut("/transactions/{id}", (int id, TransactionEditDto transactionDto, FliprDbContext db) =>
{
    // edit a transaction
    Transaction? transaction = db.Transactions.Find(id);
    if (transaction == null) return Results.NotFound(new ApiError
    {
        Errors =
        {
            ["general"] = "Transaction not found"
        }
    });

    ApiError? errors = TransactionValidation.ValidateEdit(transactionDto, transaction);
    if (errors != null) return Results.BadRequest(errors);

    if (transactionDto.Date is DateOnly date) transaction.Date = date;
    if (transactionDto.TypeValue != null) transaction.Type = Enum.Parse<TransactionType>(transactionDto.TypeValue);
    if (transactionDto.Memo != null) transaction.Memo = transactionDto.Memo;
    if (transactionDto.Amount is decimal amount) transaction.Amount = amount;
    if (transactionDto.Notes != null) transaction.Notes = transactionDto.Notes;

    db.SaveChanges();

    return Results.Ok();
});

app.MapDelete("/transactions/{id}", (int id, FliprDbContext db) =>
{
    // TODO: make this remove associated transaction relationships with assets
    Transaction? transaction = db.Transactions.Find(id);
    if (transaction == null) return Results.NotFound(new ApiError
    {
        Errors =
        {
            ["general"] = "Transaction not found"
        }
    });

    db.Transactions.Remove(transaction);
    db.SaveChanges();

    return Results.Ok();
});

app.Run();
