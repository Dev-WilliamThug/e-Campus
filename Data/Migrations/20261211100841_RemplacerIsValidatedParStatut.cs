using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECampus.Data.Migrations
{
    /// <inheritdoc />
    public partial class RemplacerIsValidatedParStatut : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IS_VALIDATED",
                table: "UTILISATEURS");

            migrationBuilder.AddColumn<string>(
                name: "STATUT",
                table: "UTILISATEURS",
                type: "NVARCHAR2(20)",
                maxLength: 20,
                nullable: false,
                defaultValue: "EnAttente");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "STATUT",
                table: "UTILISATEURS");

            migrationBuilder.AddColumn<bool>(
                name: "IS_VALIDATED",
                table: "UTILISATEURS",
                type: "NUMBER(1)",
                nullable: false,
                defaultValue: false);
        }
    }
}
