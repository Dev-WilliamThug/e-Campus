using ECampus.Modele_de_vue_communes;
using ECampus.Services.Communes;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Security.Claims;
using System.Threading.Tasks;
using ECampus.Classes.Commune;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
namespace ECampus.Controllers
{
    public class LoginController : Controller
    {
        private readonly IAuthentificationService _authService;
        public LoginController(IAuthentificationService authService)
        {
            _authService = authService;
        }

        [HttpGet]
        public IActionResult Login()
        {
            return View(new LoginViewModel());
        }
        private IActionResult RedirigerSelonRole(RoleUtilisateur role)
        {
            return role switch
            {
                RoleUtilisateur.Responsable => RedirectToAction("Index", "TableauBord", new { area = "Responsable" }),
                RoleUtilisateur.Enseignant => RedirectToAction("Index", "TableauDeBord", new { area = "Enseignant" }),
                    RoleUtilisateur.Etudiant => RedirectToAction("Index", "Etudiant", new { area = "Etudiant" }),
                    RoleUtilisateur.Administrateur => RedirectToAction("Index", "TableauBord", new { area = "Administrateur" }),
                _ => RedirectToAction("Login")
            };
        }
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Login(LoginViewModel model)
        {
            if (!ModelState.IsValid)
                return View(model);

            var (statut, utilisateur) = await _authService.AuthentifierAsync(model.Mail, model.Password);

            switch (statut)
            {
                case StatutAuthentification.IdentifiantsInvalides:
                    ModelState.AddModelError(string.Empty, "Mail ou mot de passe incorrect.");
                    return View(model);

                case StatutAuthentification.CompteNonValide:
                    ModelState.AddModelError(string.Empty, "Votre compte est en attente de validation.");
                    return View(model);
            }

            // --- Succès : création du cookie ---

            // 1. Les claims : les informations qu'on veut retrouver à chaque requête
            var claims = new List<Claim>
    {
        new Claim(ClaimTypes.NameIdentifier, utilisateur!.Id.ToString()),
        new Claim(ClaimTypes.Name, $"{utilisateur.Prenom} {utilisateur.Nom}"),
        new Claim(ClaimTypes.Email, utilisateur.Mail),
        new Claim(ClaimTypes.Role, utilisateur.Role.ToString())
    };

            // 2. L'identité, rattachée au schéma "cookie" configuré dans Program.cs
            var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);

            // 3. Le principal : l'utilisateur complet (il peut avoir plusieurs identités)
            var principal = new ClaimsPrincipal(identity);

            // 4. Le framework chiffre ce principal, le signe, et l'envoie au navigateur dans un cookie
            await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, principal);

            return RedirigerSelonRole(utilisateur.Role);
        }

        [HttpGet]
        public IActionResult AccessDenied()
        {
            return View();
        }
    }
}