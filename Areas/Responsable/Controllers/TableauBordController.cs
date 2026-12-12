using Microsoft.AspNetCore.Mvc;
namespace ECampus.Areas.Responsable.Controllers
{
    [Area("Responsable")]
    public class TableauBordController : ResponsableBaseController
    {
        [HttpGet]
        public IActionResult Index()
        {
            return View();
        }
    }
}