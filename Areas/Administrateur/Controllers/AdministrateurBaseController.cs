
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ECampus.Areas.Administrateur.Controllers;

[Area("Administrateur")]
// [Authorize(Roles = "Administrateur")]  // à activer quand le cookie de connexion sera en place
public abstract class AdministrateurBaseController : Controller
{
}