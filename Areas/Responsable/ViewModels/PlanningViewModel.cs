using ECampus.Classes.Academie;

namespace ECampus.Areas.Responsable.ViewModels;

public class PlanningViewModel
{
    public int SalleId { get; set; }
    public string SalleLibelle { get; set; } = string.Empty;
    public List<SalleOptionViewModel> Salles { get; set; } = new();
    public List<CreneauItemViewModel> Creneaux { get; set; } = new();
    public List<MatiereOptionViewModel> Matieres { get; set; } = new();
}

public class CreneauItemViewModel
{
    public int Id { get; set; }
    public int MatiereId { get; set; }
    public string Intitule { get; set; } = string.Empty;
    public string Enseignant { get; set; } = string.Empty;
    public JourSemaine Jour { get; set; }
    public TimeOnly HeureDebut { get; set; }
    public TimeOnly HeureFin { get; set; }
}

// Pour remplir la liste déroulante « matière » dans la modale
public class MatiereOptionViewModel
{
    public int Id { get; set; }
    public string Libelle { get; set; } = string.Empty;    // "INF301 - Technologie .NET"
    public string Enseignant { get; set; } = string.Empty; // affiché automatiquement selon la matière
}

public class SalleOptionViewModel
{
    public int Id { get; set; }
    public string Libelle { get; set; } = string.Empty;
}