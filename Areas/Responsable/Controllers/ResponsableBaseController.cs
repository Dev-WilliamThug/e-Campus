using Microsoft.AspNetCore.Mvc;
using ECampus.Classes.Commune;
using Microsoft.AspNetCore.Authorization;

namespace ECampus.Areas.Responsable.Controllers
{
    [Area("Responsable")]
    [Authorize(Roles = nameof(RoleUtilisateur.Responsable))]
    public abstract class ResponsableBaseController : Controller
    {
    }
}