using ECampus.Classes.Commune;

namespace ECampus.Classes.Academie;

public class Matiere
{
    public int Id { get; set; }

    public string Code { get; set; } = string.Empty;

    public string Intitule { get; set; } = string.Empty;

    public int CreditsAlloues { get; set; }
    public int SalleId { get; set; }
    public Salle Salle { get; set; } = null!;

    public int EnseignantId { get; set; }
    public Enseignant Enseignant { get; set; } = null!; // Un enseignant est obligatoire pour une matière
}