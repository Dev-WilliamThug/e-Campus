using ECampus.Areas.Administrateur.ViewModels;
using ECampus.Classes.Commune;
using ECampus.Services.Communes;
using Microsoft.AspNetCore.Mvc;

namespace ECampus.Areas.Administrateur.Controllers;

public class ComptesController : AdministrateurBaseController
{
    private readonly CompteService _comptes;

    public ComptesController(CompteService comptes) => _comptes = comptes;

    // ── Validation des comptes en attente ────────────────────────────────
    public async Task<IActionResult> Index() =>
        View(await _comptes.ListerEnAttenteAsync());

    [HttpPost]
    [ValidateAntiForgeryToken]
    public Task<IActionResult> Valider(int id) =>
        Traiter(id, StatutCompte.Valide, "Compte validé.");

    [HttpPost]
    [ValidateAntiForgeryToken]
    public Task<IActionResult> Refuser(int id) =>
        Traiter(id, StatutCompte.Refuse, "Compte refusé.");

    private async Task<IActionResult> Traiter(int id, StatutCompte statut, string succes)
    {
        var ok = await _comptes.ChangerStatutAsync(id, statut);
        TempData["Message"] = ok ? succes : "Compte introuvable ou déjà traité.";
        return RedirectToAction(nameof(Index));
    }

    // ── Création d'un compte administrateur ─────────────────────────────
    [HttpGet]
    public IActionResult CreerAdmin() => View(new CreerAdminViewModel());

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> CreerAdmin(CreerAdminViewModel model)
    {
        if (!ModelState.IsValid)
            return View(model);

        if (await _comptes.MailExisteAsync(model.Mail))
        {
            ModelState.AddModelError(nameof(model.Mail), "Cette adresse e-mail est déjà utilisée.");
            return View(model);
        }

        await _comptes.CreerAdministrateurAsync(model);
        TempData["Message"] = $"Compte administrateur créé pour {model.Prenom} {model.Nom}.";
        return RedirectToAction(nameof(CreerAdmin));
    }
}