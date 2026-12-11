// ComptesController.cs
using Microsoft.AspNetCore.Mvc;

namespace ECampus.Areas.Administrateur.Controllers;

public class ComptesController : AdministrateurBaseController
{
    public IActionResult Index() => View();
}