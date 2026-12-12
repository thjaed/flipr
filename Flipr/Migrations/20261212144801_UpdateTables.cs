using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flipr.Migrations;

/// <inheritdoc />
public partial class _20261212144801_UpdateTables : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Assets_Listing_ListingId",
            table: "Assets");

        migrationBuilder.DropForeignKey(
            name: "FK_Assets_Transaction_PurchaseTransactionId",
            table: "Assets");

        migrationBuilder.DropForeignKey(
            name: "FK_Sale_Listing_ListingId",
            table: "Sale");

        migrationBuilder.DropForeignKey(
            name: "FK_Sale_Transaction_TransactionId",
            table: "Sale");

        migrationBuilder.DropForeignKey(
            name: "FK_Transaction_Pot_PotId",
            table: "Transaction");

        migrationBuilder.DropPrimaryKey(
            name: "PK_Transaction",
            table: "Transaction");

        migrationBuilder.DropPrimaryKey(
            name: "PK_Sale",
            table: "Sale");

        migrationBuilder.DropPrimaryKey(
            name: "PK_Pot",
            table: "Pot");

        migrationBuilder.DropPrimaryKey(
            name: "PK_Listing",
            table: "Listing");

        migrationBuilder.RenameTable(
            name: "Transaction",
            newName: "Transactions");

        migrationBuilder.RenameTable(
            name: "Sale",
            newName: "Sales");

        migrationBuilder.RenameTable(
            name: "Pot",
            newName: "Pots");

        migrationBuilder.RenameTable(
            name: "Listing",
            newName: "Listings");

        migrationBuilder.RenameIndex(
            name: "IX_Transaction_PotId",
            table: "Transactions",
            newName: "IX_Transactions_PotId");

        migrationBuilder.RenameIndex(
            name: "IX_Sale_TransactionId",
            table: "Sales",
            newName: "IX_Sales_TransactionId");

        migrationBuilder.RenameIndex(
            name: "IX_Sale_ListingId",
            table: "Sales",
            newName: "IX_Sales_ListingId");

        migrationBuilder.AddPrimaryKey(
            name: "PK_Transactions",
            table: "Transactions",
            column: "Id");

        migrationBuilder.AddPrimaryKey(
            name: "PK_Sales",
            table: "Sales",
            column: "Id");

        migrationBuilder.AddPrimaryKey(
            name: "PK_Pots",
            table: "Pots",
            column: "Id");

        migrationBuilder.AddPrimaryKey(
            name: "PK_Listings",
            table: "Listings",
            column: "Id");

        migrationBuilder.AddForeignKey(
            name: "FK_Assets_Listings_ListingId",
            table: "Assets",
            column: "ListingId",
            principalTable: "Listings",
            principalColumn: "Id");

        migrationBuilder.AddForeignKey(
            name: "FK_Assets_Transactions_PurchaseTransactionId",
            table: "Assets",
            column: "PurchaseTransactionId",
            principalTable: "Transactions",
            principalColumn: "Id");

        migrationBuilder.AddForeignKey(
            name: "FK_Sales_Listings_ListingId",
            table: "Sales",
            column: "ListingId",
            principalTable: "Listings",
            principalColumn: "Id");

        migrationBuilder.AddForeignKey(
            name: "FK_Sales_Transactions_TransactionId",
            table: "Sales",
            column: "TransactionId",
            principalTable: "Transactions",
            principalColumn: "Id",
            onDelete: ReferentialAction.Cascade);

        migrationBuilder.AddForeignKey(
            name: "FK_Transactions_Pots_PotId",
            table: "Transactions",
            column: "PotId",
            principalTable: "Pots",
            principalColumn: "Id",
            onDelete: ReferentialAction.Cascade);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Assets_Listings_ListingId",
            table: "Assets");

        migrationBuilder.DropForeignKey(
            name: "FK_Assets_Transactions_PurchaseTransactionId",
            table: "Assets");

        migrationBuilder.DropForeignKey(
            name: "FK_Sales_Listings_ListingId",
            table: "Sales");

        migrationBuilder.DropForeignKey(
            name: "FK_Sales_Transactions_TransactionId",
            table: "Sales");

        migrationBuilder.DropForeignKey(
            name: "FK_Transactions_Pots_PotId",
            table: "Transactions");

        migrationBuilder.DropPrimaryKey(
            name: "PK_Transactions",
            table: "Transactions");

        migrationBuilder.DropPrimaryKey(
            name: "PK_Sales",
            table: "Sales");

        migrationBuilder.DropPrimaryKey(
            name: "PK_Pots",
            table: "Pots");

        migrationBuilder.DropPrimaryKey(
            name: "PK_Listings",
            table: "Listings");

        migrationBuilder.RenameTable(
            name: "Transactions",
            newName: "Transaction");

        migrationBuilder.RenameTable(
            name: "Sales",
            newName: "Sale");

        migrationBuilder.RenameTable(
            name: "Pots",
            newName: "Pot");

        migrationBuilder.RenameTable(
            name: "Listings",
            newName: "Listing");

        migrationBuilder.RenameIndex(
            name: "IX_Transactions_PotId",
            table: "Transaction",
            newName: "IX_Transaction_PotId");

        migrationBuilder.RenameIndex(
            name: "IX_Sales_TransactionId",
            table: "Sale",
            newName: "IX_Sale_TransactionId");

        migrationBuilder.RenameIndex(
            name: "IX_Sales_ListingId",
            table: "Sale",
            newName: "IX_Sale_ListingId");

        migrationBuilder.AddPrimaryKey(
            name: "PK_Transaction",
            table: "Transaction",
            column: "Id");

        migrationBuilder.AddPrimaryKey(
            name: "PK_Sale",
            table: "Sale",
            column: "Id");

        migrationBuilder.AddPrimaryKey(
            name: "PK_Pot",
            table: "Pot",
            column: "Id");

        migrationBuilder.AddPrimaryKey(
            name: "PK_Listing",
            table: "Listing",
            column: "Id");

        migrationBuilder.AddForeignKey(
            name: "FK_Assets_Listing_ListingId",
            table: "Assets",
            column: "ListingId",
            principalTable: "Listing",
            principalColumn: "Id");

        migrationBuilder.AddForeignKey(
            name: "FK_Assets_Transaction_PurchaseTransactionId",
            table: "Assets",
            column: "PurchaseTransactionId",
            principalTable: "Transaction",
            principalColumn: "Id");

        migrationBuilder.AddForeignKey(
            name: "FK_Sale_Listing_ListingId",
            table: "Sale",
            column: "ListingId",
            principalTable: "Listing",
            principalColumn: "Id");

        migrationBuilder.AddForeignKey(
            name: "FK_Sale_Transaction_TransactionId",
            table: "Sale",
            column: "TransactionId",
            principalTable: "Transaction",
            principalColumn: "Id",
            onDelete: ReferentialAction.Cascade);

        migrationBuilder.AddForeignKey(
            name: "FK_Transaction_Pot_PotId",
            table: "Transaction",
            column: "PotId",
            principalTable: "Pot",
            principalColumn: "Id",
            onDelete: ReferentialAction.Cascade);
    }
}
