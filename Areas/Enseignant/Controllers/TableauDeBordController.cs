using ECampus.Areas.Enseignant.Models;
using Microsoft.AspNetCore.Mvc;
using ECampus.Classes.Commune;
using Microsoft.AspNetCore.Authorization;
namespace ECampus.Areas.Enseignant.Controllers;

[Area("Enseignant")]
 [Authorize(Roles = nameof(RoleUtilisateur.Enseignant))]
public class TableauDeBordController : Controller
{
    public IActionResult Index()
    {
        var jour = DateOnly.FromDateTime(DateTime.Today);

        // TODO: remplacer ces données de test par des appels aux services
        var vm = new TableauDeBordViewModel
        {
            Prenom = "Sophie", Annee = "2026-2027", Departement = "Département Informatique",
            Matricule = "ENS-2019-0042", DateReference = jour,
            NombreEnseignements = 4, SeancesDuJour = 2, SeancesAOuvrir = 1, SeancesACloturer = 1,
            Seances = new()
            {
                new() { SeanceId = 1, HeureDebut = new(8, 0), HeureFin = new(10, 0), Enseignement = "Développement Web Avancé",
                        Classe = "Licence 3 · Groupe A", Salle = "Salle B14", EstProchaine = true },
                new() { SeanceId = 2, HeureDebut = new(14, 0), HeureFin = new(16, 0), Enseignement = "Génie logiciel",
                        Classe = "Licence 3 · Groupe B", Salle = "Salle A08" },
            },
            Annonces = new()
            {
                new() { Categorie = "Scolarité", Titre = "Inscriptions pédagogiques : les dates à retenir",
                        Source = "Service de la scolarité", Date = jour.AddDays(-2) },
                new() { Categorie = "Événements", Titre = "Atelier : préparer son premier stage",
                        Source = "Service insertion professionnelle", Date = jour.AddDays(-3) },
            },
            Documents = new()
            {
                new() { Id = 1, Titre = "Architecture des composants", Enseignement = "Développement Web Avancé",
                        Date = jour.AddDays(-2), TypeFichier = "PDF" },
                new() { Id = 2, Titre = "Patrons de conception", Enseignement = "Génie logiciel",
                        Date = jour.AddDays(-4), TypeFichier = "PPTX" },
            },
            ACloturer = new()
            {
                new() { SeanceId = 3, Enseignement = "Bases de données", Classe = "Licence 3 · Groupe A",
                        Date = jour.AddDays(-1), Resume = "Séance terminée : le cahier de texte n'est pas encore rempli." },
            },
            Notifications = new()
            {
                new() { Titre = "Salle modifiée : rendez-vous en B14", Source = "e-Académie", DateHeure = DateTime.Now.AddHours(-3) },
                new() { Titre = "Une réclamation de présence est en attente", Source = "e-Présence", DateHeure = DateTime.Now.AddDays(-1) },
            }
        };

        return View(vm);
    }
}