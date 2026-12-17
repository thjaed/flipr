using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flipr.Migrations;

/// <inheritdoc />
public partial class _20261216220141_SomeChanges : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.RenameColumn(
            name: "Description",
            table: "Transactions",
            newName: "Memo");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.RenameColumn(
            name: "Memo",
            table: "Transactions",
            newName: "Description");
    }
}
