using ECampus.Classes.Commune;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace ECampus.Data.Configurations.Commune
{

    public class UtilisateurConfiguration : IEntityTypeConfiguration<Utilisateur>
    {
        public void Configure(EntityTypeBuilder<Utilisateur> builder)
        {
            builder.ToTable("UTILISATEUR");

            // Clé primaire auto-incrémentée 
            builder.HasKey(u => u.Id).HasName("PK_UTILISATEUR");
            builder.Property(u => u.Id)
                   .HasColumnName("ID")
                   .ValueGeneratedOnAdd();

            builder.Property(u => u.Mail)
                   .HasColumnName("MAIL")
                   .IsRequired()
                   .HasMaxLength(150);

            // Deux comptes ne peuvent pas avoir le même mail 
            builder.HasIndex(u => u.Mail)
                   .IsUnique()
                   .HasDatabaseName("UTILISATEUR_MAIL");

            builder.Property(u => u.PasswordHash)
                   .HasColumnName("PASSWORD_HASH")
                   .IsRequired()
                   .HasMaxLength(255);

            builder.Property(u => u.Nom)
                   .HasColumnName("NOM")
                   .IsRequired()
                   .HasMaxLength(100);

            builder.Property(u => u.Prenom)
                   .HasColumnName("PRENOM")
                   .IsRequired()
                   .HasMaxLength(100);

            // L'enum Role est stocké en texte ("Responsable") 

            builder.Property(u => u.Role)
                   .HasColumnName("ROLE")
                   .HasConversion<string>()
                   .HasMaxLength(20)
                   .IsRequired();

        
            builder.Property(u => u.LastLogin)
                   .HasColumnName("LAST_LOGIN");

            // Oracle n'a pas de type booléen : EF le stocke en NUMBER(1) (0 = faux, 1 = vrai).
            builder.Property(u => u.IsValidated)
                   .HasColumnName("IS_VALIDATED")
                   .IsRequired()
                   .HasDefaultValue(false);
        }
    }
}