
using ECampus.Areas.Responsable.ViewModels;
using ECampus.Services.Academie;
using ECampus.Services.Communes;
using Microsoft.AspNetCore.Mvc;

namespace ECampus.Areas.Responsable.Controllers;

public class EmploiTempsController : ResponsableBaseController
{
    private readonly ICreneauService _service;

    public EmploiTempsController(ICreneauService service) => _service = service;

    // GET /Responsable/EmploiTemps/Creer?salleId=3  (sans paramètre : première salle)
    public async Task<IActionResult> Creer(int? salleId)
    {
        var salles = await _service.ObtenirSallesAsync();
        if (salles.Count == 0) return View(new PlanningViewModel());

        var salle = salles.FirstOrDefault(s => s.Id == salleId) ?? salles[0];

        var creneaux = await _service.ObtenirEmploiDuTempsAsync(salle.Id);
        var matieres = await _service.ObtenirMatieresDeClasseAsync(salle.Id);

        var vm = new PlanningViewModel
        {
            SalleId = salle.Id,
            SalleLibelle = salle.Libelle,
            Salles = salles.Select(s => new SalleOptionViewModel { Id = s.Id, Libelle = s.Libelle }).ToList(),
            Creneaux = creneaux.Select(c => new CreneauItemViewModel
            {
                Id = c.Id,
                MatiereId = c.MatiereId,
                Intitule = c.Matiere.Intitule,
                Enseignant = NomComplet(c.Matiere.Enseignant),
                Jour = c.Jour,
                HeureDebut = c.HeureDebut,
                HeureFin = c.HeureFin
            }).ToList(),
            Matieres = matieres.Select(m => new MatiereOptionViewModel
            {
                Id = m.Id,
                Libelle = $"{m.Code} - {m.Intitule}",
                Enseignant = NomComplet(m.Enseignant)
            }).ToList()
        };

        return View(vm);
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> AjouterCreneau(CreneauFormViewModel form)
    {
        if (!ModelState.IsValid) return Retour(form.SalleId, ResultatOperation.Echec(PremiereErreur()));
        return Retour(form.SalleId, await _service.CreerAsync(VersDonnees(form)));
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> ModifierCreneau(CreneauFormViewModel form)
    {
        if (!ModelState.IsValid) return Retour(form.SalleId, ResultatOperation.Echec(PremiereErreur()));
        return Retour(form.SalleId, await _service.ModifierAsync(form.Id, VersDonnees(form)));
    }

    [HttpPost, ValidateAntiForgeryToken]
    public async Task<IActionResult> SupprimerCreneau(int id, int salleId) =>
        Retour(salleId, await _service.SupprimerAsync(id));

    // ---------- Aides privées ----------

    private IActionResult Retour(int salleId, ResultatOperation resultat)
    {
        TempData[resultat.Succes ? "Succes" : "Erreur"] = resultat.Message;
        return RedirectToAction(nameof(Creer), new { salleId });
    }

    private string PremiereErreur() =>
        ModelState.Values.SelectMany(v => v.Errors).FirstOrDefault()?.ErrorMessage ?? "Données invalides.";

    private static DonneesCreneau VersDonnees(CreneauFormViewModel f) =>
        new(f.SalleId, f.MatiereId, f.Jour, f.HeureDebut, f.HeureFin);

    private static string NomComplet(ECampus.Classes.Commune.Enseignant e) =>
        $"{e.Utilisateur.Prenom} {e.Utilisateur.Nom}";
}