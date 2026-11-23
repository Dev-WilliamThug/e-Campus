using ECampus.Modele_de_vue_communes;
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
        
        public async Task<IActionResult> Index(LoginViewModel model)
        {
            // 1. Validation des champs (attributs [Required], [EmailAddress] du ViewModel)
            if (!ModelState.IsValid)
                return View(model);

            // 2. Vérification des identifiants : déléguée au service
            var user = await AuthenticateUser(model.Email, model.Password);

            switch (statut)
            {
                case StatutAuthentification.IdentifiantsInvalides:
                    ModelState.AddModelError(string.Empty, "Mail ou mot de passe incorrect.");
                    return View(model);

                case StatutAuthentification.CompteNonValide:
                    ModelState.AddModelError(string.Empty, "Votre compte est en attente de validation par l'administrateur.");
                    return View(model);
            }

            // 3. Succès : on construit l'identité (les "claims") stockée dans le cookie
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, utilisateur!.Id.ToString()),
                new Claim(ClaimTypes.Name, $"{utilisateur.Prenom} {utilisateur.Nom}"),
                new Claim(ClaimTypes.Email, utilisateur.Mail),
                new Claim(ClaimTypes.Role, utilisateur.Role.ToString())
            };

            var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
            var principal = new ClaimsPrincipal(identity);

            // 4. Création du cookie d'authentification (chiffré et signé par le framework)
            await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, principal);

            // 5. Redirection : page demandée à l'origine si elle est locale, sinon Area du profil.
            //    Url.IsLocalUrl empêche qu'un lien piégé redirige vers un site externe.
            if (!string.IsNullOrEmpty(model.ReturnUrl) && Url.IsLocalUrl(model.ReturnUrl))
                return LocalRedirect(model.ReturnUrl);

            return RedirectSelonRole(utilisateur.Role.ToString());
        }
        [HttpGet]
        public IActionResult Login()
        {
            return View(new LoginViewModel());
        }

        [HttpGet]
        public IActionResult AccessDenied()
        {
            return View();
        }
    }
}