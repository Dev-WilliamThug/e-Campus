
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ECampus.Classes.Commune;

namespace ECampus.Areas.Administrateur.Controllers;

[Area("Administrateur")]
[Authorize(Roles = nameof(RoleUtilisateur.Administrateur))]
public abstract class AdministrateurBaseController : Controller
{
}