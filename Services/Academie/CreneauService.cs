using ECampus.Classes.Academie;
using ECampus.Classes.Commune;
using ECampus.Data;
using ECampus.Services.Communes;
using Microsoft.EntityFrameworkCore;

namespace ECampus.Services.Academie;

public class CreneauService : ICreneauService
{
    private readonly ECampusDbContext _db;

    public CreneauService(ECampusDbContext db) => _db = db;

    // ---------- Lectures ----------

    public async Task<List<Salle>> ObtenirSallesAsync() =>
        await _db.Salles.AsNoTracking().OrderBy(s => s.Libelle).ToListAsync();

    public async Task<Salle?> ObtenirSalleAsync(int salleId) =>
        await _db.Salles.AsNoTracking().FirstOrDefaultAsync(s => s.Id == salleId);

    public async Task<List<Matiere>> ObtenirMatieresDeClasseAsync(int salleId) =>
        await _db.Matieres.AsNoTracking()
            .Include(m => m.Enseignant).ThenInclude(e => e.Utilisateur)
            .Where(m => m.SalleId == salleId)
            .OrderBy(m => m.Intitule)
            .ToListAsync();

    public async Task<List<Creneau>> ObtenirEmploiDuTempsAsync(int salleId) =>
        await _db.Creneaux.AsNoTracking()
            .Include(c => c.Matiere).ThenInclude(m => m.Enseignant).ThenInclude(e => e.Utilisateur)
            .Where(c => c.Matiere.SalleId == salleId)
            .OrderBy(c => c.Jour).ThenBy(c => c.HeureDebut)
            .ToListAsync();

    // ---------- Écritures ----------

    public async Task<ResultatOperation> CreerAsync(DonneesCreneau donnees)
    {
        var verification = await VerifierAsync(donnees);
        if (!verification.Succes) return verification;

        _db.Creneaux.Add(new Creneau
        {
            MatiereId = donnees.MatiereId,
            Jour = donnees.Jour,
            HeureDebut = donnees.HeureDebut,
            HeureFin = donnees.HeureFin
        });
        await _db.SaveChangesAsync();

        return ResultatOperation.Ok("Le créneau a été ajouté.");
    }

    public async Task<ResultatOperation> ModifierAsync(int id, DonneesCreneau donnees)
    {
        var creneau = await _db.Creneaux.FirstOrDefaultAsync(c => c.Id == id);
        if (creneau is null) return ResultatOperation.Echec("Ce créneau n'existe plus.");

        // On exclut le créneau lui-même de la recherche de conflits
        var verification = await VerifierAsync(donnees, idExclu: id);
        if (!verification.Succes) return verification;

        creneau.MatiereId = donnees.MatiereId;
        creneau.Jour = donnees.Jour;
        creneau.HeureDebut = donnees.HeureDebut;
        creneau.HeureFin = donnees.HeureFin;
        await _db.SaveChangesAsync();

        return ResultatOperation.Ok("Le créneau a été modifié.");
    }

    public async Task<ResultatOperation> SupprimerAsync(int id)
    {
        var creneau = await _db.Creneaux.FirstOrDefaultAsync(c => c.Id == id);
        if (creneau is null) return ResultatOperation.Echec("Ce créneau n'existe plus.");

        _db.Creneaux.Remove(creneau);
        await _db.SaveChangesAsync();

        return ResultatOperation.Ok("Le créneau a été supprimé.");
    }

    // ---------- Règles métier ----------

    private async Task<ResultatOperation> VerifierAsync(DonneesCreneau d, int idExclu = 0)
    {
        if (d.HeureFin <= d.HeureDebut)
            return ResultatOperation.Echec("L'heure de fin doit être après l'heure de début.");

        var matiere = await _db.Matieres.AsNoTracking().FirstOrDefaultAsync(m => m.Id == d.MatiereId);
        if (matiere is null)
            return ResultatOperation.Echec("Matière introuvable.");
        if (matiere.SalleId != d.SalleId)
            return ResultatOperation.Echec("Cette matière n'appartient pas à la salle choisie.");

        // On récupère en base les créneaux du même jour qui concernent la même salle OU le même enseignant...
        var memeJour = await _db.Creneaux.AsNoTracking()
            .Include(c => c.Matiere).ThenInclude(m => m.Salle)
            .Where(c => c.Id != idExclu
                     && c.Jour == d.Jour
                     && (c.Matiere.SalleId == matiere.SalleId
                         || c.Matiere.EnseignantId == matiere.EnseignantId))
            .ToListAsync();

        // ... puis on teste le chevauchement en mémoire : deux plages se chevauchent
        // quand chacune commence avant que l'autre ne finisse.
        var chevauchants = memeJour
            .Where(c => c.HeureDebut < d.HeureFin && c.HeureFin > d.HeureDebut)
            .ToList();

        var conflitSalle = chevauchants.FirstOrDefault(c => c.Matiere.SalleId == matiere.SalleId);
        if (conflitSalle is not null)
            return ResultatOperation.Echec(
                $"La salle a déjà « {conflitSalle.Matiere.Intitule} » ce jour de " +
                $"{conflitSalle.HeureDebut:HH:mm} à {conflitSalle.HeureFin:HH:mm}.");

        var conflitEnseignant = chevauchants.FirstOrDefault(c => c.Matiere.EnseignantId == matiere.EnseignantId);
        if (conflitEnseignant is not null)
            return ResultatOperation.Echec(
                $"L'enseignant est déjà occupé ce jour de {conflitEnseignant.HeureDebut:HH:mm} " +
                $"à {conflitEnseignant.HeureFin:HH:mm} ({conflitEnseignant.Matiere.Intitule}, " +
                $"salle {conflitEnseignant.Matiere.Salle.Libelle}).");

        return ResultatOperation.Ok(string.Empty);
    }
}