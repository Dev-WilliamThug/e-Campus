using ECampus.Classes.Commune;
using ECampus.Data;
using ECampus.Modele_de_vue_communes;
using Microsoft.EntityFrameworkCore;

namespace ECampus.Services.Communes;

public class InscriptionService : IInscriptionService
{
    private readonly ECampusDbContext _db;
    private readonly IMotDePasseService _motDePasse;

    public InscriptionService(ECampusDbContext db, IMotDePasseService motDePasse)
    {
        _db = db;
        _motDePasse = motDePasse;
    }

    public async Task<StatutInscription> InscrireEtudiantAsync(InscriptionEtudiantViewModel model)
    {
        var mailNormalise = model.Mail.Trim().ToLowerInvariant();

        if (await _db.Utilisateurs.AnyAsync(u => u.Mail == mailNormalise))
            return StatutInscription.MailDejaUtilise;

        var utilisateur = new Utilisateur(
            mailNormalise,
            _motDePasse.Hasher(model.MotDePasse),
            model.Nom.Trim(),
            model.Prenom.Trim(),
            RoleUtilisateur.Etudiant,
            StatutCompte.EnAttente);

        _db.Utilisateurs.Add(utilisateur);
        await _db.SaveChangesAsync();

        var etudiant = new Etudiant
        {
            UtilisateurId = utilisateur.Id,
            Telephone = model.Telephone?.Trim(),
            SalleId = model.SalleId
        };

        _db.Etudiants.Add(etudiant);
        await _db.SaveChangesAsync();

        return StatutInscription.Succes;
    }

    public async Task<StatutInscription> InscrireEnseignantAsync(InscriptionEnseignantViewModel model)
    {
        var mailNormalise = model.Mail.Trim().ToLowerInvariant();

        if (await _db.Utilisateurs.AnyAsync(u => u.Mail == mailNormalise))
            return StatutInscription.MailDejaUtilise;

        var utilisateur = new Utilisateur(
            mailNormalise,
            _motDePasse.Hasher(model.MotDePasse),
            model.Nom.Trim(),
            model.Prenom.Trim(),
            RoleUtilisateur.Enseignant,
            StatutCompte.EnAttente);

        _db.Utilisateurs.Add(utilisateur);
        await _db.SaveChangesAsync();

        var enseignant = new Enseignant
        {
            UtilisateurId = utilisateur.Id,
            Telephone = model.Telephone?.Trim()
        };

        _db.Enseignants.Add(enseignant);
        await _db.SaveChangesAsync();

        return StatutInscription.Succes;
    }
}
