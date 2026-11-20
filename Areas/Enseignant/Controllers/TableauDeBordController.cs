using Microsoft.AspNetCore.Mvc;

namespace ECampus.Areas.Enseignant.Controllers;

[Area("Enseignant")]
public class TableauDeBordController : Controller
{
    public IActionResult Index() => View();
}