using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECampus.Data.Migrations
{
    /// <inheritdoc />
    public partial class InitUtilisateur : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "UTILISATEURS",
                columns: table => new
                {
                    ID = table.Column<int>(type: "NUMBER(10)", nullable: false)
                        .Annotation("Oracle:Identity", "START WITH 1 INCREMENT BY 1"),
                    MAIL = table.Column<string>(type: "NVARCHAR2(150)", maxLength: 150, nullable: false),
                    PASSWORD_HASH = table.Column<string>(type: "NVARCHAR2(255)", maxLength: 255, nullable: false),
                    NOM = table.Column<string>(type: "NVARCHAR2(100)", maxLength: 100, nullable: false),
                    PRENOM = table.Column<string>(type: "NVARCHAR2(100)", maxLength: 100, nullable: false),
                    ROLE = table.Column<string>(type: "NVARCHAR2(20)", maxLength: 20, nullable: false),
                    LAST_LOGIN = table.Column<DateTime>(type: "TIMESTAMP(7)", nullable: true),
                    IS_VALIDATED = table.Column<bool>(type: "NUMBER(1)", nullable: false, defaultValue: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UTILISATEUR", x => x.ID);
                });

            migrationBuilder.CreateIndex(
                name: "UTILISATEUR_MAIL",
                table: "UTILISATEURS",
                column: "MAIL",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "UTILISATEURS");
        }
    }
}
