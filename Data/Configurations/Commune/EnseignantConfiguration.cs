using ECampus.Classes.Commune;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ECampus.Data.Configurations.Commune;

public class EnseignantConfiguration : IEntityTypeConfiguration<Enseignant>
{
    public void Configure(EntityTypeBuilder<Enseignant> builder)
    {
        builder.ToTable("ENSEIGNANT");

        builder.HasKey(e => e.Id);
        builder.Property(e => e.Id).HasColumnName("ID").ValueGeneratedOnAdd();

        builder.Property(e => e.UtilisateurId).HasColumnName("UTILISATEUR_ID").IsRequired();
        builder.Property(e => e.Telephone).HasColumnName("TELEPHONE").HasMaxLength(20);

        // Enseignant 1 — 1 Utilisateur
        builder.HasOne(e => e.Utilisateur)
               .WithOne()
               .HasForeignKey<Enseignant>(e => e.UtilisateurId)
               .OnDelete(DeleteBehavior.Restrict);

        builder.HasIndex(e => e.UtilisateurId).IsUnique();
    }
}