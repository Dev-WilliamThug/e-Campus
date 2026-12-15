using ECampus.Classes.Commune;
using ECampus.Classes.Academie;
using Microsoft.EntityFrameworkCore;

namespace ECampus.Data
{

    public class ECampusDbContext : DbContext
    {
        // Les options (fournisseur de BD, chaîne de connexion) sont fournies par Program.cs
        public ECampusDbContext(DbContextOptions<ECampusDbContext> options)
            : base(options)
        {
        }


        public DbSet<Utilisateur> Utilisateurs => Set<Utilisateur>();
        public DbSet<Salle> Salles => Set<Salle>();
        public DbSet<Matiere> Matieres => Set<Matiere>();
        public DbSet<Enseignant> Enseignants => Set<Enseignant>();
        public DbSet<Etudiant> Etudiants => Set<Etudiant>();
        public DbSet<Creneau> Creneaux => Set<Creneau>();
        

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Charge automatiquement TOUTES les classes IEntityTypeConfiguration<T> du projet
            // (dont UtilisateurConfiguration). Chaque développeur ajoute les siennes
            // dans Data/Configurations/<Module>/ sans toucher à ce fichier.
            modelBuilder.ApplyConfigurationsFromAssembly(typeof(ECampusDbContext).Assembly);
            foreach (var entity in modelBuilder.Model.GetEntityTypes())
            {
                entity.SetTableName(entity.GetTableName()?.ToUpperInvariant());

                foreach (var property in entity.GetProperties())
                    property.SetColumnName(property.GetColumnName().ToUpperInvariant());
            }
        }
    }
}