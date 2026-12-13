using ECampus.Classes.Academie;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ECampus.Data.Configurations.Academie;

public class CreneauConfiguration : IEntityTypeConfiguration<Creneau>
{
    public void Configure(EntityTypeBuilder<Creneau> builder)
    {
        builder.ToTable("CRENEAU", t =>
        {
            t.HasCheckConstraint("CK_CRENEAU_HEURES", "HEURE_FIN > HEURE_DEBUT");
            t.HasCheckConstraint("CK_CRENEAU_JOUR", "JOUR BETWEEN 1 AND 7");
        });

        builder.HasKey(c => c.Id);
        builder.Property(c => c.Id).HasColumnName("ID").ValueGeneratedOnAdd();

        builder.Property(c => c.MatiereId).HasColumnName("MATIERE_ID").IsRequired();
        builder.Property(c => c.Jour).HasColumnName("JOUR").IsRequired();   // stocké en nombre
        builder.Property(c => c.HeureDebut).HasColumnName("HEURE_DEBUT").IsRequired();
        builder.Property(c => c.HeureFin).HasColumnName("HEURE_FIN").IsRequired();

        // Matiere 1 — N Creneau
        builder.HasOne(c => c.Matiere)
               .WithMany()                       // pas de collection côté Matiere : on ne touche pas à son fichier
               .HasForeignKey(c => c.MatiereId)
               .OnDelete(DeleteBehavior.Restrict);

        // Empêche le doublon exact (même matière, même jour, même heure de début)
        builder.HasIndex(c => new { c.MatiereId, c.Jour, c.HeureDebut }).IsUnique();
    }
}