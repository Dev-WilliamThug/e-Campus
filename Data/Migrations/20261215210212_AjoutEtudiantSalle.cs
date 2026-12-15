using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECampus.Data.Migrations
{
    /// <inheritdoc />
    public partial class AjoutEtudiantSalle : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ETUDIANT",
                columns: table => new
                {
                    ID = table.Column<int>(type: "NUMBER(10)", nullable: false)
                        .Annotation("Oracle:Identity", "START WITH 1 INCREMENT BY 1"),
                    UTILISATEUR_ID = table.Column<int>(type: "NUMBER(10)", nullable: false),
                    TELEPHONE = table.Column<string>(type: "NVARCHAR2(20)", maxLength: 20, nullable: true),
                    SALLE_ID = table.Column<int>(type: "NUMBER(10)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ETUDIANT", x => x.ID);
                    table.ForeignKey(
                        name: "FK_ETUDIANT_SALLE_SALLE_ID",
                        column: x => x.SALLE_ID,
                        principalTable: "SALLE",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.SetNull);
                    table.ForeignKey(
                        name: "FK_ETUDIANT_UTILISATEURS_UTILISATEUR_ID",
                        column: x => x.UTILISATEUR_ID,
                        principalTable: "UTILISATEURS",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ETUDIANT_SALLE_ID",
                table: "ETUDIANT",
                column: "SALLE_ID");

            migrationBuilder.CreateIndex(
                name: "IX_ETUDIANT_UTILISATEUR_ID",
                table: "ETUDIANT",
                column: "UTILISATEUR_ID",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ETUDIANT");
        }
    }
}
