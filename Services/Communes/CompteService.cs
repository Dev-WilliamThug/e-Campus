using ECampus.Areas.Administrateur.ViewModels;
using ECampus.Classes.Commune;
using ECampus.Data;
using Microsoft.EntityFrameworkCore;

namespace ECampus.Services.Communes;

public class CompteService
{
    private readonly ECampusDbContext _db;
    private readonly IMotDePasseService _motDePasse;

    public CompteService(ECampusDbContext db, IMotDePasseService motDePasse)
    {
        _db = db;
        _motDePasse = motDePasse;
    }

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
                Role = u.Role.ToString(),
                SalleLibelle = _db.Etudiants
                    .Where(e => e.UtilisateurId == u.Id && e.Salle != null)
                    .Select(e => e.Salle!.Libelle + " (" + e.Salle.Section + ")")
                    .FirstOrDefault()
            })
            .ToListAsync();

    public async Task<bool> MailExisteAsync(string mail) =>
        await _db.Utilisateurs.AnyAsync(u => u.Mail == mail.Trim().ToLowerInvariant());

    public async Task CreerAdministrateurAsync(CreerAdminViewModel model)
    {
        var utilisateur = new Utilisateur(
            model.Mail.Trim().ToLowerInvariant(),
            _motDePasse.Hasher(model.MotDePasse),
            model.Nom.Trim(),
            model.Prenom.Trim(),
            RoleUtilisateur.Administrateur,
            StatutCompte.Valide);

        _db.Utilisateurs.Add(utilisateur);
        await _db.SaveChangesAsync();
    }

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