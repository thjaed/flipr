using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flipr.Migrations;

/// <inheritdoc />
public partial class _20261212142351_RemovePurchaseCost : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "PurchaseCost",
            table: "Assets");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<decimal>(
            name: "PurchaseCost",
            table: "Assets",
            type: "numeric",
            nullable: true);
    }
}
