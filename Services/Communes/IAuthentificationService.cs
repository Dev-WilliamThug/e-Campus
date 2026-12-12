using System.Threading.Tasks;
using ECampus.Classes.Commune;

namespace ECampus.Services.Communes
{
    public enum StatutAuthentification
    {
        Succes,
        IdentifiantsInvalides,  // mail inconnu OU mot de passe faux (même résultat, volontairement)
        CompteNonValide         // mot de passe correct mais compte pas encore approuvé par l'administrateur
    }

    public interface IAuthentificationService
    {
        Task<(StatutAuthentification Statut, Utilisateur? Utilisateur)> AuthentifierAsync(string mail, string motDePasse);
    }
}