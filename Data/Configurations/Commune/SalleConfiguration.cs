using ECampus.Classes.Commune;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ECampus.Data.Configurations.Commune;

public class SalleConfiguration : IEntityTypeConfiguration<Salle>
{
    public void Configure(EntityTypeBuilder<Salle> builder)
    {
        builder.ToTable("SALLE");

        builder.HasKey(s => s.Id);
        builder.Property(s => s.Id).HasColumnName("ID").ValueGeneratedOnAdd();

        builder.Property(s => s.Code).HasColumnName("CODE").HasMaxLength(20).IsRequired();
        builder.Property(s => s.Libelle).HasColumnName("LIBELLE").HasMaxLength(100).IsRequired();

        // Enum stockée en texte ("Francophone" / "Anglophone")
        builder.Property(s => s.Section)
               .HasColumnName("SECTION")
               .HasConversion<string>()
               .HasMaxLength(20)
               .IsRequired();

        builder.Property(s => s.Capacite).HasColumnName("CAPACITE").IsRequired();

        builder.HasIndex(s => s.Code).IsUnique();

        builder.ToTable(t => t.HasCheckConstraint("CK_SALLE_CAPACITE", "CAPACITE > 0"));
    }
}