using System;
using System.Threading.Tasks;
using ECampus.Classes.Commune;
using ECampus.Data;
using Microsoft.EntityFrameworkCore;

namespace ECampus.Services.Communes
{

    public class AuthentificationService : IAuthentificationService
    {
        private readonly ECampusDbContext _context;
        private readonly IMotDePasseService _motDePasseService;

        // Les deux dépendances sont fournies par l'injection de dépendances (Program.cs)
        public AuthentificationService(ECampusDbContext context, IMotDePasseService motDePasseService)
        {
            _context = context;
            _motDePasseService = motDePasseService;
        }

        public async Task<(StatutAuthentification Statut, Utilisateur? Utilisateur)> AuthentifierAsync(
            string mail, string motDePasse)
        {
            
            var mailNormalise = mail.Trim().ToLowerInvariant();

            var utilisateur = await _context.Utilisateurs
                .FirstOrDefaultAsync(u => u.Mail == mailNormalise);

        
            if (utilisateur is null || !_motDePasseService.Verifier(utilisateur.PasswordHash, motDePasse))
                return (StatutAuthentification.IdentifiantsInvalides, null);

            
            if (utilisateur.Statut != StatutCompte.Valide)
                return (StatutAuthentification.CompteNonValide, null);

            utilisateur.LastLogin = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return (StatutAuthentification.Succes, utilisateur);
        }
    }
}