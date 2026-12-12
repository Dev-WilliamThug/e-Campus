using ECampus.Areas.Administrateur.ViewModels;
using ECampus.Classes.Commune;
using ECampus.Data;
using Microsoft.EntityFrameworkCore;

namespace ECampus.Services.Communes;

public class CompteService
{
    private readonly ECampusDbContext _db;

    public CompteService(ECampusDbContext db) => _db = db;

    public Task<List<CompteEnAttenteViewModel>> ListerEnAttenteAsync() =>
        _db.Utilisateurs
            .AsNoTracking()
            .Where(u => u.Statut == StatutCompte.EnAttente)
            .OrderBy(u => u.Nom).ThenBy(u => u.Prenom)
            .Select(u => new CompteEnAttenteViewModel
            {
                Id = u.Id,
                NomComplet = u.Prenom + " " + u.Nom,
                Mail = u.Mail,
                Role = u.Role.ToString()
            })
            .ToListAsync();

    // Renvoie false si le compte n'existe pas ou a déjà été traité
    public async Task<bool> ChangerStatutAsync(int id, StatutCompte nouveauStatut)
    {
        var utilisateur = await _db.Utilisateurs.FindAsync(id);
        if (utilisateur is null || utilisateur.Statut != StatutCompte.EnAttente)
            return false;

        utilisateur.Statut = nouveauStatut;
        await _db.SaveChangesAsync();
        return true;
    }
}