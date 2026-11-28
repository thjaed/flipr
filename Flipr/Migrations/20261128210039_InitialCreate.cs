using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Flipr.Migrations;

/// <inheritdoc />
public partial class _20261128210039_InitialCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Assets",
            columns: table => new
            {
                Id = table.Column<int>(type: "integer", nullable: false)
                    .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                Name = table.Column<string>(type: "text", nullable: false),
                Type = table.Column<string>(type: "text", nullable: false),
                PurchaseCost = table.Column<decimal>(type: "numeric", nullable: false),
                PurchaseLink = table.Column<string>(type: "text", nullable: true),
                BuildId = table.Column<int>(type: "integer", nullable: true),
                PurchaseTransactionId = table.Column<int>(type: "integer", nullable: true),
                SaleTransactionId = table.Column<int>(type: "integer", nullable: true),
                Notes = table.Column<string>(type: "text", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Assets", x => x.Id);
            });
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Assets");
    }
}
