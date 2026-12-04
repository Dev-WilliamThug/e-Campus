using Microsoft.AspNetCore.Mvc;

namespace ECampus.Area.Etudiant.Controllers
{
    [Area("Etudiant")]
    [Route("Etudiant/[controller]/[action]")]
    public class EtudiantController : Controller
    {
        // GET: Etudiant/Etudiant/Index (tab de bord)
        public IActionResult Index()
        {
            ViewData["Title"] = "Tableau de bord Etudiant";
            return View();
        }

        public IActionResult EAcademie()
        {
            ViewData["Title"] = "e-Academie";
            return View();
        }

        //GET: /Etudiant/Etudiant/ETextBook
        public IActionResult ETextBook()
        {
            ViewData["Title"] = "e-TextBook";
            return View();
        }

        //GET: /Etudiant/Etudiant/EPresence
        public IActionResult EPresence()
        {
            ViewData["Title"] = "e-Presence";
            return View();
        }

        //GET: /Etudiant/Etudiant/EBabillard
        public IActionResult EBabillard()
        {
            ViewData["Title"] = "e-Babillard";
            return View();
        }
    }

}