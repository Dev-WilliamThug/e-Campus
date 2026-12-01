using Microsoft.AspNetCore.Mvc;

namespace ECampus.Areas.Responsable.Controllers
{
    [Area("Responsable")]
    // [Authorize(Roles = "Responsable")]  // à activer quand la connexion sera gérée
    public abstract class ResponsableBaseController : Controller
    {
    }
}