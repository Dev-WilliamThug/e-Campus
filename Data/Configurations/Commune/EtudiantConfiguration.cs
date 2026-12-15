using ECampus.Classes.Commune;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ECampus.Data.Configurations.Commune;

public class EtudiantConfiguration : IEntityTypeConfiguration<Etudiant>
{
    public void Configure(EntityTypeBuilder<Etudiant> builder)
    {
        builder.ToTable("ETUDIANT");

        builder.HasKey(e => e.Id);
        builder.Property(e => e.Id).HasColumnName("ID").ValueGeneratedOnAdd();

        builder.Property(e => e.UtilisateurId).HasColumnName("UTILISATEUR_ID").IsRequired();
        builder.Property(e => e.Telephone).HasColumnName("TELEPHONE").HasMaxLength(20);
        builder.Property(e => e.SalleId).HasColumnName("SALLE_ID");

        builder.HasOne(e => e.Utilisateur)
               .WithOne()
               .HasForeignKey<Etudiant>(e => e.UtilisateurId)
               .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne(e => e.Salle)
               .WithMany()
               .HasForeignKey(e => e.SalleId)
               .OnDelete(DeleteBehavior.SetNull)
               .IsRequired(false);

        builder.HasIndex(e => e.UtilisateurId).IsUnique();
    }
}
