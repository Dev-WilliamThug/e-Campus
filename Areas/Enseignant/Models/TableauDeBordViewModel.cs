namespace ECampus.Areas.Enseignant.Models;

public class TableauDeBordViewModel
{
    public string Prenom {get; set;} = "";
    public string Annee { get; set; } = "";
    public string Departement { get; set; } = "";
    public string Matricule { get; set; } = "";
    public DateOnly DateReference { get; set; }
    public int NombreEnseignements { get; set; }
    public int SeancesDuJour { get; set; }
    public int SeancesAOuvrir { get; set; }
    public int SeancesACloturer { get; set; }
    public List<SeanceDuJourItem> Seances { get; set; } = new();
    public List<AnnonceItem> Annonces { get; set; } = new();
    public List<DocumentItem> Documents { get; set; } = new();
    public List<SeanceACloturerItem> ACloturer { get; set; } = new();
    public List<NotificationItem> Notifications { get; set; } = new();
}

public class SeanceDuJourItem
{
    public int SeanceId { get; set; }
    public TimeOnly HeureDebut { get; set; }
    public TimeOnly HeureFin { get; set; }
    public string Enseignement { get; set; } = "";
    public string Classe { get; set; } = "";
    public string Salle { get; set; } = "";
    public bool EstProchaine { get; set; }
}

public class AnnonceItem
{
    public string Categorie { get; set; } = "";
    public string Titre { get; set; } = "";
    public string Source { get; set; } = "";
    public DateOnly Date { get; set; }
}

public class DocumentItem
{
    public int Id { get; set; }
    public string Titre { get; set; } = "";
    public string Enseignement { get; set; } = "";
    public DateOnly Date { get; set; }
    public string TypeFichier { get; set; } = "";
}

public class SeanceACloturerItem
{
    public int SeanceId { get; set; }
    public string Enseignement { get; set; } = "";
    public string Classe { get; set; } = "";
    public DateOnly Date { get; set; }
    public string Resume { get; set; } = "";
}

public class NotificationItem
{
    public string Titre { get; set; } = "";
    public string Source { get; set; } = "";
    public DateTime DateHeure { get; set; }
}
