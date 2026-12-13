using ECampus.Classes.Academie;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ECampus.Data.Configurations.Academie;

public class MatiereConfiguration : IEntityTypeConfiguration<Matiere>
{
    public void Configure(EntityTypeBuilder<Matiere> builder)
    {
        builder.ToTable("MATIERE");

        builder.HasKey(m => m.Id);
        builder.Property(m => m.Id).HasColumnName("ID").ValueGeneratedOnAdd();

        builder.Property(m => m.Code).HasColumnName("CODE").HasMaxLength(20).IsRequired();
        builder.Property(m => m.Intitule).HasColumnName("INTITULE").HasMaxLength(150).IsRequired();
        builder.Property(m => m.CreditsAlloues).HasColumnName("CREDITS_ALLOUES").IsRequired();

        builder.Property(m => m.SalleId).HasColumnName("SALLE_ID").IsRequired();
        builder.Property(m => m.EnseignantId).HasColumnName("ENSEIGNANT_ID").IsRequired();

        // Salle (classe) 1 — N Matiere
        builder.HasOne(m => m.Salle)
               .WithMany(s => s.Matieres)
               .HasForeignKey(m => m.SalleId)
               .OnDelete(DeleteBehavior.Restrict);

        // Enseignant 1 — N Matiere
        builder.HasOne(m => m.Enseignant)
               .WithMany(e => e.Matieres)
               .HasForeignKey(m => m.EnseignantId)
               .OnDelete(DeleteBehavior.Restrict);

        // Le code est unique au sein d'une classe
        builder.HasIndex(m => new { m.SalleId, m.Code }).IsUnique();

        // Index pour retrouver vite les matières d'un enseignant
        builder.HasIndex(m => m.EnseignantId);

        builder.ToTable(t => t.HasCheckConstraint("CK_MATIERE_CREDITS", "CREDITS_ALLOUES > 0"));
    }
}