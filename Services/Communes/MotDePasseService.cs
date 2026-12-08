using Microsoft.AspNetCore.Identity;

namespace ECampus.Services.Communes
{
    public class MotDePasseService : IMotDePasseService
    {
        // PasswordHasher<T> demande un objet "utilisateur" par signature, mais l'implémentation
        // par défaut ne s'en sert pas. On lui passe donc un objet neutre, ce qui permet
        // de hacher un mot de passe AVANT que l'Utilisateur n'existe.
        private static readonly object _contexte = new();
        private readonly PasswordHasher<object> _hasher = new();

        public string Hasher(string motDePasse)
        {
            return _hasher.HashPassword(_contexte, motDePasse);
        }

        public bool Verifier(string hashStocke, string motDePasse)
        {
            var resultat = _hasher.VerifyHashedPassword(_contexte, hashStocke, motDePasse);
            
            return resultat != PasswordVerificationResult.Failed;
        }
    }
}