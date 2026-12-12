using ECampus.Classes.Commune;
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

        // Les autres modules ajouteront ici leurs DbSet (Classes/Academie, TextBook, Presence, Babillard...)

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