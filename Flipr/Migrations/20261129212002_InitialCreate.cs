using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Flipr.Migrations;

/// <inheritdoc />
public partial class _20261129212002_InitialCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Builds",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Status = table.Column<int>(type: "integer", nullable: false),
                Notes = table.Column<string>(type: "text", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Builds", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "Listing",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Title = table.Column<string>(type: "text", nullable: false),
                Description = table.Column<string>(type: "text", nullable: true),
                Platform = table.Column<string>(type: "text", nullable: true),
                Url = table.Column<string>(type: "text", nullable: true),
                Status = table.Column<int>(type: "integer", nullable: false),
                Price = table.Column<decimal>(type: "numeric", nullable: false),
                ListedAt = table.Column<DateOnly>(type: "date", nullable: true),
                Notes = table.Column<string>(type: "text", nullable: true),
                Type = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Listing", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "Pot",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Name = table.Column<string>(type: "text", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Pot", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "Transaction",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Date = table.Column<DateOnly>(type: "date", nullable: false),
                Type = table.Column<int>(type: "integer", nullable: false),
                Description = table.Column<string>(type: "text", nullable: false),
                Amount = table.Column<decimal>(type: "numeric", nullable: false),
                Notes = table.Column<string>(type: "text", nullable: true),
                PotId = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Transaction", x => x.Id);
                table.ForeignKey(
                    name: "FK_Transaction_Pot_PotId",
                    column: x => x.PotId,
                    principalTable: "Pot",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "Assets",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Name = table.Column<string>(type: "text", nullable: false),
                Type = table.Column<int>(type: "integer", nullable: false),
                PurchaseCost = table.Column<decimal>(type: "numeric", nullable: false),
                PurchaseLink = table.Column<string>(type: "text", nullable: true),
                BuildId = table.Column<int>(type: "integer", nullable: true),
                PurchaseTransactionId = table.Column<int>(type: "integer", nullable: true),
                ListingId = table.Column<int>(type: "integer", nullable: true),
                Notes = table.Column<string>(type: "text", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Assets", x => x.Id);
                table.ForeignKey(
                    name: "FK_Assets_Builds_BuildId",
                    column: x => x.BuildId,
                    principalTable: "Builds",
                    principalColumn: "Id");
                table.ForeignKey(
                    name: "FK_Assets_Listing_ListingId",
                    column: x => x.ListingId,
                    principalTable: "Listing",
                    principalColumn: "Id");
                table.ForeignKey(
                    name: "FK_Assets_Transaction_PurchaseTransactionId",
                    column: x => x.PurchaseTransactionId,
                    principalTable: "Transaction",
                    principalColumn: "Id");
            });

        migrationBuilder.CreateTable(
            name: "Sale",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                ListingId = table.Column<int>(type: "integer", nullable: true),
                SalePrice = table.Column<decimal>(type: "numeric", nullable: false),
                Fees = table.Column<decimal>(type: "numeric", nullable: false),
                ShippingCost = table.Column<decimal>(type: "numeric", nullable: false),
                NetRevenue = table.Column<decimal>(type: "numeric", nullable: false),
                SoldAt = table.Column<DateOnly>(type: "date", nullable: false),
                Status = table.Column<int>(type: "integer", nullable: false),
                Notes = table.Column<string>(type: "text", nullable: true),
                TransactionId = table.Column<int>(type: "integer", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Sale", x => x.Id);
                table.ForeignKey(
                    name: "FK_Sale_Listing_ListingId",
                    column: x => x.ListingId,
                    principalTable: "Listing",
                    principalColumn: "Id");
                table.ForeignKey(
                    name: "FK_Sale_Transaction_TransactionId",
                    column: x => x.TransactionId,
                    principalTable: "Transaction",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Assets_BuildId",
            table: "Assets",
            column: "BuildId");

        migrationBuilder.CreateIndex(
            name: "IX_Assets_ListingId",
            table: "Assets",
            column: "ListingId");

        migrationBuilder.CreateIndex(
            name: "IX_Assets_PurchaseTransactionId",
            table: "Assets",
            column: "PurchaseTransactionId");

        migrationBuilder.CreateIndex(
            name: "IX_Sale_ListingId",
            table: "Sale",
            column: "ListingId",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Sale_TransactionId",
            table: "Sale",
            column: "TransactionId",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Transaction_PotId",
            table: "Transaction",
            column: "PotId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Assets");

        migrationBuilder.DropTable(
            name: "Sale");

        migrationBuilder.DropTable(
            name: "Builds");

        migrationBuilder.DropTable(
            name: "Listing");

        migrationBuilder.DropTable(
            name: "Transaction");

        migrationBuilder.DropTable(
            name: "Pot");
    }
}
