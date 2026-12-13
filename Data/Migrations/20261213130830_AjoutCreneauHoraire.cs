using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ECampus.Data.Migrations
{
    /// <inheritdoc />
    public partial class AjoutCreneauHoraire : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "CRENEAU",
                columns: table => new
                {
                    ID = table.Column<int>(type: "NUMBER(10)", nullable: false)
                        .Annotation("Oracle:Identity", "START WITH 1 INCREMENT BY 1"),
                    MATIERE_ID = table.Column<int>(type: "NUMBER(10)", nullable: false),
                    JOUR = table.Column<int>(type: "NUMBER(10)", nullable: false),
                    HEURE_DEBUT = table.Column<string>(type: "NVARCHAR2(48)", nullable: false),
                    HEURE_FIN = table.Column<string>(type: "NVARCHAR2(48)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CRENEAU", x => x.ID);
                    table.CheckConstraint("CK_CRENEAU_HEURES", "HEURE_FIN > HEURE_DEBUT");
                    table.CheckConstraint("CK_CRENEAU_JOUR", "JOUR BETWEEN 1 AND 7");
                    table.ForeignKey(
                        name: "FK_CRENEAU_MATIERE_MATIERE_ID",
                        column: x => x.MATIERE_ID,
                        principalTable: "MATIERE",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_CRENEAU_MATIERE_ID_JOUR_HEURE_DEBUT",
                table: "CRENEAU",
                columns: new[] { "MATIERE_ID", "JOUR", "HEURE_DEBUT" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CRENEAU");
        }
    }
}
