using Microsoft.AspNetCore.Mvc;

namespace ECampus.Areas.Administrateur.Controllers;

public class TableauBordController : AdministrateurBaseController
{
    public IActionResult Index() => View();
}