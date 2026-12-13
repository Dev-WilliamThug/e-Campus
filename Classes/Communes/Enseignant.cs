using ECampus.Classes.Academie;

namespace ECampus.Classes.Commune;

public class Enseignant
{
    public int Id { get; set; }

    // Lien vers le compte de connexion (nom, prénom, mail viennent de là)
    public int UtilisateurId { get; set; }
    public Utilisateur Utilisateur { get; set; } = null!;

    public string? Telephone { get; set; }

    public ICollection<Matiere> Matieres { get; set; } = new List<Matiere>();
}