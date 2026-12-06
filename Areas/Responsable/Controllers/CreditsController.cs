using Microsoft.AspNetCore.Mvc;

namespace ECampus.Areas.Responsable.Controllers
{
    public class CreditsController : ResponsableBaseController
    {
        public IActionResult    Index() => View();

    }
}