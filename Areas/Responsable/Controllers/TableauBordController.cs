using Microsoft.AspNetCore.Mvc;
namespace ECampus.Areas.Responsable.Controllers
{
    [Area("Responsable")]
    public class TableauBordController : Controller
    {
        [HttpGet]
        public IActionResult Index()
        {
            return View();
        }
    }
}