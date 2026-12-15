namespace ECampus.Classes.Commune;

public class Etudiant
{
    public int Id { get; set; }

    public int UtilisateurId { get; set; }
    public Utilisateur Utilisateur { get; set; } = null!;

    public string? Telephone { get; set; }

    public int? SalleId { get; set; }
    public Salle? Salle { get; set; }
}
