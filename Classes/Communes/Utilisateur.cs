using System;
using System.ComponentModel.DataAnnotations;

namespace ECampus.Classes.Commune
{
    public enum StatutCompte { EnAttente = 0, Valide = 1, Refuse = 2 }
    public class Utilisateur
    {
        public int Id { get; set; }
        [Required]
        public string Mail { get; set; } = string.Empty;
        public string PasswordHash { get; private set; } = string.Empty;
        [Required]
        public string Nom { get; set; } = string.Empty;
        [Required]
        public string Prenom { get; set; } = string.Empty;

        public RoleUtilisateur Role { get; set; }
        public DateTime? LastLogin { get; set; }

        public StatutCompte Statut { get; set; } = StatutCompte.EnAttente;
        protected Utilisateur() { }

        public Utilisateur(string mail, string passwordHash, string nom, string prenom, RoleUtilisateur role, StatutCompte statut = StatutCompte.EnAttente)
        {
            Mail = mail;
            PasswordHash = passwordHash;
            Nom = nom;
            Prenom = prenom;
            Role = role;
            Statut = statut;
        }

        public void ChangePassword(string newPasswordHash)
        {
            if (string.IsNullOrWhiteSpace(newPasswordHash))
                throw new ArgumentException("Le hash du mot de passe ne peut pas être vide.", nameof(newPasswordHash));

            PasswordHash = newPasswordHash;
        }
    }
}