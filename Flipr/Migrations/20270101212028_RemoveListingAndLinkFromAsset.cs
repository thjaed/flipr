using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flipr.Migrations;

/// <inheritdoc />
public partial class _20270101212028_RemoveListingAndLinkFromAsset : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropIndex(
            name: "IX_Sales_TransactionId",
            table: "Sales");

        migrationBuilder.DropColumn(
            name: "PurchaseLink",
            table: "Assets");

        migrationBuilder.CreateIndex(
            name: "IX_Sales_TransactionId",
            table: "Sales",
            column: "TransactionId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropIndex(
            name: "IX_Sales_TransactionId",
            table: "Sales");

        migrationBuilder.AddColumn<string>(
            name: "PurchaseLink",
            table: "Assets",
            type: "text",
            nullable: true);

        migrationBuilder.CreateIndex(
            name: "IX_Sales_TransactionId",
            table: "Sales",
            column: "TransactionId",
            unique: true);
    }
}
