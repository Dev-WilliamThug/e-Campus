using ECampus.Data;
using ECampus.Modele_de_vue_communes;
using ECampus.Services.Communes;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;

namespace ECampus.Controllers;

public class InscriptionController : Controller
{
    private readonly IInscriptionService _inscriptionService;
    private readonly ECampusDbContext _db;

    public InscriptionController(IInscriptionService inscriptionService, ECampusDbContext db)
    {
        _inscriptionService = inscriptionService;
        _db = db;
    }

    // ── Étape 1 : choix du type de compte ────────────────────────────────
    [HttpGet]
    public IActionResult ChoixType() => View();

    // ── Étape 2a : formulaire étudiant ───────────────────────────────────
    [HttpGet]
    public async Task<IActionResult> Etudiant()
    {
        var model = new InscriptionEtudiantViewModel
        {
            Salles = await ChargerSallesAsync()
        };
        return View(model);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Etudiant(InscriptionEtudiantViewModel model)
    {
        if (!ModelState.IsValid)
        {
            model.Salles = await ChargerSallesAsync();
            return View(model);
        }

        var statut = await _inscriptionService.InscrireEtudiantAsync(model);

        if (statut == StatutInscription.MailDejaUtilise)
        {
            ModelState.AddModelError(nameof(model.Mail), "Cette adresse e-mail est déjà utilisée.");
            model.Salles = await ChargerSallesAsync();
            return View(model);
        }

        return RedirectToAction(nameof(Confirmation));
    }

    // ── Étape 2b : formulaire enseignant ─────────────────────────────────
    [HttpGet]
    public IActionResult Enseignant() => View(new InscriptionEnseignantViewModel());

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Enseignant(InscriptionEnseignantViewModel model)
    {
        if (!ModelState.IsValid)
            return View(model);

        var statut = await _inscriptionService.InscrireEnseignantAsync(model);

        if (statut == StatutInscription.MailDejaUtilise)
        {
            ModelState.AddModelError(nameof(model.Mail), "Cette adresse e-mail est déjà utilisée.");
            return View(model);
        }

        return RedirectToAction(nameof(Confirmation));
    }

    // ── Étape 3 : confirmation ───────────────────────────────────────────
    [HttpGet]
    public IActionResult Confirmation() => View();

    // ── Helpers privés ───────────────────────────────────────────────────
    private async Task<IEnumerable<SelectListItem>> ChargerSallesAsync() =>
        await _db.Salles
            .AsNoTracking()
            .OrderBy(s => s.Section)
            .ThenBy(s => s.Libelle)
            .Select(s => new SelectListItem(
                $"{s.Libelle} ({s.Section})",
                s.Id.ToString()))
            .ToListAsync();
}
