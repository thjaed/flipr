using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flipr.Migrations;

/// <inheritdoc />
public partial class _20270101215952_AddTransactionUrl : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<string>(
            name: "Url",
            table: "Transactions",
            type: "text",
            nullable: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "Url",
            table: "Transactions");
    }
}
