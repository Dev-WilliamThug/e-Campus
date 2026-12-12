using Microsoft.AspNetCore.Mvc;
using ECampus.Classes.Commune;
using Microsoft.AspNetCore.Authorization;
namespace ECampus.Areas.Etudiant.Controllers
{
    [Area("Etudiant")]
     [Authorize(Roles = nameof(RoleUtilisateur.Etudiant))]
    [Route("Etudiant/[action]")]
    public class EtudiantController : Controller
    {
        // GET: /Etudiant/Index
        public IActionResult Index() => Page("Tableau de bord");

        // GET: /Etudiant/EAcademie
        public IActionResult EAcademie() => Page("e-Académie");

        // GET: /Etudiant/ETextBook
        public IActionResult ETextBook() => Page("e-TextBook");

        // GET: /Etudiant/EPresence
        public IActionResult EPresence() => Page("e-Présence");

        // GET: /Etudiant/EBabillard
        public IActionResult EBabillard() => Page("e-Babillard");

        // GET: /Etudiant/Notifications
        public IActionResult Notifications() => Page("Notifications");

        // GET: /Etudiant/Profil
        public IActionResult Profil() => Page("Mon profil");

        // GET: /Etudiant/Parametres
        public IActionResult Parametres() => Page("Paramètres");

        private IActionResult Page(string titre)
        {
            ViewData["Title"] = titre;
            return View();
        }
    }
}
