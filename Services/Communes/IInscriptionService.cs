using ECampus.Modele_de_vue_communes;

namespace ECampus.Services.Communes;

public enum StatutInscription
{
    Succes,
    MailDejaUtilise,
    Erreur
}

public interface IInscriptionService
{
    Task<StatutInscription> InscrireEtudiantAsync(InscriptionEtudiantViewModel model);
    Task<StatutInscription> InscrireEnseignantAsync(InscriptionEnseignantViewModel model);
}
