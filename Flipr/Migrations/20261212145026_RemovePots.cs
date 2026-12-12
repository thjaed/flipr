using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Flipr.Migrations;

/// <inheritdoc />
public partial class _20261212145026_RemovePots : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Transactions_Pots_PotId",
            table: "Transactions");

        migrationBuilder.DropTable(
            name: "Pots");

        migrationBuilder.DropIndex(
            name: "IX_Transactions_PotId",
            table: "Transactions");

        migrationBuilder.DropColumn(
            name: "PotId",
            table: "Transactions");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<int>(
            name: "PotId",
            table: "Transactions",
            type: "integer",
            nullable: false,
            defaultValue: 0);

        migrationBuilder.CreateTable(
            name: "Pots",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Name = table.Column<string>(type: "text", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Pots", x => x.Id);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Transactions_PotId",
            table: "Transactions",
            column: "PotId");

        migrationBuilder.AddForeignKey(
            name: "FK_Transactions_Pots_PotId",
            table: "Transactions",
            column: "PotId",
            principalTable: "Pots",
            principalColumn: "Id",
            onDelete: ReferentialAction.Cascade);
    }
}
