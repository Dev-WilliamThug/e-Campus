using Microsoft.AspNetCore.Mvc;

namespace ECampus.Areas.Responsable.Controllers
{
    public class RecapitulatifController : ResponsableBaseController
    {
        public IActionResult    Index() => View();

    }
}