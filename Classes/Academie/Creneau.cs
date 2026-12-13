namespace ECampus.Classes.Academie;

public class Creneau
{
    public int Id { get; set; }

    // La matière donne la classe ET l'enseignant : pas besoin de les répéter ici
    public int MatiereId { get; set; }
    public Matiere Matiere { get; set; } = null!;

    public JourSemaine Jour { get; set; }

    // TimeOnly = une heure sans date (ex : 08:00),mais typée
    public TimeOnly HeureDebut { get; set; }
    public TimeOnly HeureFin { get; set; }
}