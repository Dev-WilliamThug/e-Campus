using Microsoft.AspNetCore.Authentication.Cookies;
using ECampus.Services.Communes;
using ECampus.Classes.Commune;
using ECampus.Data;
using Microsoft.EntityFrameworkCore;
var builder = WebApplication.CreateBuilder(args);


builder.Services.AddControllersWithViews();
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.LoginPath = "/Login/Login";
        options.ExpireTimeSpan = TimeSpan.FromHours(8);
        options.SlidingExpiration = true;
        options.AccessDeniedPath = "/Login/AccessDenied";
        options.Cookie.HttpOnly = true;
    });


builder.Services.AddDbContext<ECampusDbContext>(options =>
    options.UseOracle(
        builder.Configuration.GetConnectionString("ECampus"),
        o => o.UseOracleSQLCompatibility(OracleSQLCompatibility.DatabaseVersion21)));

builder.Services.AddScoped<IMotDePasseService, MotDePasseService>();
builder.Services.AddScoped<IAuthentificationService, AuthentificationService>();
builder.Services.AddScoped<IInscriptionService, InscriptionService>();
builder.Services.AddScoped<ECampus.Services.Communes.CompteService>();

var app = builder.Build();


if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
    app.UseHttpsRedirection();
}


app.UseStaticFiles();
app.UseAuthentication();
app.UseAuthorization();
app.UseRouting();
app.UseAuthorization();


app.MapControllerRoute(
    name: "areas",
    pattern: "{area:exists}/{controller=Home}/{action=Index}/{id?}");


app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Login}/{action=Login}/{id?}");


if (app.Environment.IsDevelopment())
{
    // Le DbContext a une durée de vie "par requête" : hors requête, on crée un scope à la main
    using var scope = app.Services.CreateScope();
    var context = scope.ServiceProvider.GetRequiredService<ECampusDbContext>();
    var motDePasseService = scope.ServiceProvider.GetRequiredService<IMotDePasseService>();

    const string mailTest = "test@example.test";   // en minuscules, comme l'exige le service
    const string mailTest2 = "test2@example.test";
    const string mailTest3 = "test3@example.test";
    var motDePasseTest = "pass";

    // On crée le compte seulement si le secret existe ET si le mail n'est pas déjà en base
    if (!string.IsNullOrEmpty(motDePasseTest) && !context.Utilisateurs.Any(u => u.Mail == mailTest))
    {
        var compte = new Utilisateur(
            mailTest,
            motDePasseService.Hasher(motDePasseTest),
            "Test",
            "Responsable",
            RoleUtilisateur.Responsable,
            StatutCompte.Valide
        );
        var compte2 = new Utilisateur(
            mailTest2,
            motDePasseService.Hasher(motDePasseTest),
            "Test2",
            "Etudiant",
            RoleUtilisateur.Etudiant,
            StatutCompte.Valide
        );
        var compte3 = new Utilisateur(
            mailTest3,
            motDePasseService.Hasher(motDePasseTest),
            "Test3",
            "Enseignant",
            RoleUtilisateur.Enseignant,
            StatutCompte.Valide
        ); 

        context.Utilisateurs.Add(compte);
        context.Utilisateurs.Add(compte2);
        context.Utilisateurs.Add(compte3);
        context.SaveChanges();
    }
}
app.Run();