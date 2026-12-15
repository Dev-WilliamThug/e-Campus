using System.ComponentModel.DataAnnotations;
using ECampus.Classes.Academie;

namespace ECampus.Areas.Responsable.ViewModels;

public class CreneauFormViewModel
{
    public int Id { get; set; }   

    [Range(1, int.MaxValue, ErrorMessage = "Salle invalide.")]
    public int SalleId { get; set; }

    [Range(1, int.MaxValue, ErrorMessage = "Choisissez une matière.")]
    public int MatiereId { get; set; }

    public JourSemaine Jour { get; set; }
    public TimeOnly HeureDebut { get; set; }
    public TimeOnly HeureFin { get; set; }
}