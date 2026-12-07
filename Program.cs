using Microsoft.AspNetCore.Authentication.Cookies;
using ECampus.Data;   
using Microsoft.EntityFrameworkCore; 
var builder = WebApplication.CreateBuilder(args);


builder.Services.AddControllersWithViews();
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.ExpireTimeSpan = TimeSpan.FromHours(8);
        options.SlidingExpiration = true;
        options.AccessDeniedPath = "/Login/AccessDenied";
    });


builder.Services.AddDbContext<ECampusDbContext>(options =>
    options.UseOracle(
        builder.Configuration.GetConnectionString("ECampus"),
        o => o.UseOracleSQLCompatibility(OracleSQLCompatibility.DatabaseVersion21)));
    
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
app.Run();