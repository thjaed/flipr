using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Flipr.Migrations;

/// <inheritdoc />
public partial class _20261128212500_AddBuildRelationship : Migration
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
                Status = table.Column<string>(type: "text", nullable: false),
                Notes = table.Column<string>(type: "text", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Builds", x => x.Id);
            });

        migrationBuilder.CreateIndex(
            name: "IX_Assets_BuildId",
            table: "Assets",
            column: "BuildId");

        migrationBuilder.AddForeignKey(
            name: "FK_Assets_Builds_BuildId",
            table: "Assets",
            column: "BuildId",
            principalTable: "Builds",
            principalColumn: "Id");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Assets_Builds_BuildId",
            table: "Assets");

        migrationBuilder.DropTable(
            name: "Builds");

        migrationBuilder.DropIndex(
            name: "IX_Assets_BuildId",
            table: "Assets");
    }
}
