using Microsoft.AspNetCore.Mvc;

namespace ECampus.Areas.Responsable.Controllers
{
    public class CoursController : ResponsableBaseController
    {
        public IActionResult Programmer() => View();               
        public IActionResult ProgrammerFormulaire() => View();     // écran 2 : formulaire
        public IActionResult ProgrammerRecap() => View();          // écran 3 : récapitulatif
        public IActionResult ProgrammerConfirmation() => View();   // écran 4 : confirmation
    }
}