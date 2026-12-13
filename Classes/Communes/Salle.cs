using ECampus.Classes.Academie;

namespace ECampus.Classes.Commune;

public enum SectionLinguistique
{
    Francophone = 1,
    Anglophone = 2
}
public class Salle
{
    public int Id { get; set; }
    public string Code { get; set; } = string.Empty;

    public string Libelle { get; set; } = string.Empty;

    public SectionLinguistique Section { get; set; }
    public int Capacite { get; set; }

    public ICollection<Matiere> Matieres { get; set; } = new List<Matiere>();
}