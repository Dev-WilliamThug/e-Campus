namespace ECampus.Areas.Administrateur.ViewModels;

public class CompteEnAttenteViewModel
{
    public int Id { get; set; }
    public string NomComplet { get; set; } = "";
    public string Mail { get; set; } = "";
    public string Role { get; set; } = "";
    public string? SalleLibelle { get; set; }
}