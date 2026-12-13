using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECampus.Data.Migrations
{
    /// <inheritdoc />
    public partial class AjoutClasseMatiereEnseignant : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ENSEIGNANT",
                columns: table => new
                {
                    ID = table.Column<int>(type: "NUMBER(10)", nullable: false)
                        .Annotation("Oracle:Identity", "START WITH 1 INCREMENT BY 1"),
                    UTILISATEUR_ID = table.Column<int>(type: "NUMBER(10)", nullable: false),
                    TELEPHONE = table.Column<string>(type: "NVARCHAR2(20)", maxLength: 20, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ENSEIGNANT", x => x.ID);
                    table.ForeignKey(
                        name: "FK_ENSEIGNANT_UTILISATEURS_UTILISATEUR_ID",
                        column: x => x.UTILISATEUR_ID,
                        principalTable: "UTILISATEURS",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "SALLE",
                columns: table => new
                {
                    ID = table.Column<int>(type: "NUMBER(10)", nullable: false)
                        .Annotation("Oracle:Identity", "START WITH 1 INCREMENT BY 1"),
                    CODE = table.Column<string>(type: "NVARCHAR2(20)", maxLength: 20, nullable: false),
                    LIBELLE = table.Column<string>(type: "NVARCHAR2(100)", maxLength: 100, nullable: false),
                    SECTION = table.Column<string>(type: "NVARCHAR2(20)", maxLength: 20, nullable: false),
                    CAPACITE = table.Column<int>(type: "NUMBER(10)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SALLE", x => x.ID);
                    table.CheckConstraint("CK_SALLE_CAPACITE", "CAPACITE > 0");
                });

            migrationBuilder.CreateTable(
                name: "MATIERE",
                columns: table => new
                {
                    ID = table.Column<int>(type: "NUMBER(10)", nullable: false)
                        .Annotation("Oracle:Identity", "START WITH 1 INCREMENT BY 1"),
                    CODE = table.Column<string>(type: "NVARCHAR2(20)", maxLength: 20, nullable: false),
                    INTITULE = table.Column<string>(type: "NVARCHAR2(150)", maxLength: 150, nullable: false),
                    CREDITS_ALLOUES = table.Column<int>(type: "NUMBER(10)", nullable: false),
                    SALLE_ID = table.Column<int>(type: "NUMBER(10)", nullable: false),
                    ENSEIGNANT_ID = table.Column<int>(type: "NUMBER(10)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MATIERE", x => x.ID);
                    table.CheckConstraint("CK_MATIERE_CREDITS", "CREDITS_ALLOUES > 0");
                    table.ForeignKey(
                        name: "FK_MATIERE_ENSEIGNANT_ENSEIGNANT_ID",
                        column: x => x.ENSEIGNANT_ID,
                        principalTable: "ENSEIGNANT",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_MATIERE_SALLE_SALLE_ID",
                        column: x => x.SALLE_ID,
                        principalTable: "SALLE",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ENSEIGNANT_UTILISATEUR_ID",
                table: "ENSEIGNANT",
                column: "UTILISATEUR_ID",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_MATIERE_ENSEIGNANT_ID",
                table: "MATIERE",
                column: "ENSEIGNANT_ID");

            migrationBuilder.CreateIndex(
                name: "IX_MATIERE_SALLE_ID_CODE",
                table: "MATIERE",
                columns: new[] { "SALLE_ID", "CODE" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_SALLE_CODE",
                table: "SALLE",
                column: "CODE",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "MATIERE");

            migrationBuilder.DropTable(
                name: "ENSEIGNANT");

            migrationBuilder.DropTable(
                name: "SALLE");
        }
    }
}
