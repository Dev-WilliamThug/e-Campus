using ECampus.Classes.Academie;
using ECampus.Classes.Commune;
using ECampus.Services.Communes;

namespace ECampus.Services.Academie;

// Un record = un objet de données immuable, pratique pour transporter les valeurs d'un formulaire
public record DonneesCreneau(
    int SalleId, int MatiereId, JourSemaine Jour, TimeOnly HeureDebut, TimeOnly HeureFin);

public interface ICreneauService
{
    Task<List<Salle>> ObtenirSallesAsync();
    Task<Salle?> ObtenirSalleAsync(int salleId);
    Task<List<Matiere>> ObtenirMatieresDeClasseAsync(int salleId);
    Task<List<Creneau>> ObtenirEmploiDuTempsAsync(int salleId);

    Task<ResultatOperation> CreerAsync(DonneesCreneau donnees);
    Task<ResultatOperation> ModifierAsync(int id, DonneesCreneau donnees);
    Task<ResultatOperation> SupprimerAsync(int id);
}