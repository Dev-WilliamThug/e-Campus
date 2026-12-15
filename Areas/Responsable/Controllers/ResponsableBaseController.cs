using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace ECampus.Areas.Responsable.Controllers
{
    [Area("Responsable")]
    [Authorize(Roles = "Responsable")]  
    public abstract class ResponsableBaseController : Controller
    {
    }
}