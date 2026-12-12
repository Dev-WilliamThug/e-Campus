/* e-Campus · Données de démonstration (non officielles) — partagées par les pages de l'espace étudiant */
window.ECampusData = (function () {
    "use strict";

    var profil = {
        nom: "Aïcha Mbaye", prenom: "Aïcha", initiales: "AM", matricule: "ETU-2024-0186",
        email: "aicha.mbaye@etudiant.ecampus.edu", filiere: "Conception et développement web des applications pour l'économie numérique", groupe: "Groupe A",
        etablissement: "Institut Universitaire Saint-Jean Ingénieur", statut: "Inscription active"
    };

    // Enseignements : le nom change selon l'année pour simuler le parcours
    var enseignants = [
        { nom: "Dr. Sophie Martin", email: "s.martin@ecampus.edu" },
        { nom: "Pr. Amadou Diallo", email: "a.diallo@ecampus.edu" },
        { nom: "Mme Claire Mendy", email: "c.mendy@ecampus.edu" },
        { nom: "Dr. Moussa Ndiaye", email: "m.ndiaye@ecampus.edu" }
    ];

    var annees = {
        "2026-2027": {
            enseignements: [
                { code: "INF 304", nom: "Développement Web Avancé", prevu: 48, realise: 30 },
                { code: "INF 310", nom: "Bases de données", prevu: 40, realise: 28 },
                { code: "MAT 218", nom: "Mathématiques discrètes", prevu: 36, realise: 24 },
                { code: "INF 306", nom: "Génie logiciel", prevu: 42, realise: 26 }
            ],
            presence: { seances: 24, absences: 2, retards: 1 },
            annonces: [
                { id: "a1", categorie: "Scolarité", titre: "Inscriptions pédagogiques : les dates à retenir", auteur: "Service de la scolarité", date: "2026-12-03", public: "Licence 3, Conception et développement web des applications pour l'économie numérique",
                  description: "Les inscriptions pédagogiques du semestre suivant sont ouvertes. Consultez le calendrier et vérifiez vos choix auprès de la scolarité avant la date limite." },
                { id: "a2", categorie: "Événements", titre: "Atelier : préparer son premier stage", auteur: "Service insertion professionnelle", date: "2026-12-01", public: "Votre filière",
                  description: "Atelier pratique sur le CV, la lettre de motivation et les entretiens. Lieu : Amphithéâtre C, de 14 h à 16 h." }
            ],
            documents: [
                { id: "d1", titre: "Architecture des composants", ens: 0, date: "2026-12-02", format: "PDF" },
                { id: "d2", titre: "Normalisation et formes normales", ens: 1, date: "2026-11-28", format: "PPTX" },
                { id: "d3", titre: "Parcours et théorie des graphes", ens: 2, date: "2026-11-25", format: "PDF" }
            ],
            travaux: [
                { id: "t1", titre: "Concevoir une interface de composants", ens: 0, limite: "2026-12-12" },
                { id: "t2", titre: "Exercices de normalisation", ens: 1, limite: "2026-12-15" },
                { id: "t3", titre: "Parcours d'un graphe", ens: 2, limite: "2026-12-18" },
                { id: "t4", titre: "Modéliser un système de bibliothèque", ens: 3, limite: "2026-12-20" }
            ],
            notifications: [
                { id: "n1", titre: "Changement de salle : Développement Web en B14 au lieu de B12", module: "e-Académie", date: "2026-12-05 16:40", page: "EAcademie" },
                { id: "n2", titre: "Nouvelle ressource : Architecture des composants", module: "e-Académie", date: "2026-12-02 09:15", page: "EAcademie" },
                { id: "n3", titre: "Nouveau travail à faire : Parcours d'un graphe", module: "e-TextBook", date: "2026-12-01 18:05", page: "ETextBook" }
            ]
        },
        "2025-2026": {
            enseignements: [
                { code: "INF 204", nom: "Développement Web", prevu: 44, realise: 44 },
                { code: "INF 210", nom: "Bases de données relationnelles", prevu: 40, realise: 40 },
                { code: "MAT 118", nom: "Logique mathématique", prevu: 36, realise: 36 },
                { code: "INF 206", nom: "Conception logicielle", prevu: 40, realise: 40 }
            ],
            presence: { seances: 40, absences: 3, retards: 2 },
            annonces: [
                { id: "a3", categorie: "Scolarité", titre: "Calendrier des examens du second semestre", auteur: "Service de la scolarité", date: "2026-05-12", public: "Licence 2, Conception et développement web des applications pour l'économie numérique",
                  description: "Le calendrier définitif des examens est disponible. Consultez-le attentivement." },
                { id: "a4", categorie: "Vie du campus", titre: "Journée portes ouvertes", auteur: "Direction des études", date: "2026-04-20", public: "Tous les étudiants",
                  description: "Une journée portes ouvertes est organisée sur le campus." }
            ],
            documents: [
                { id: "d4", titre: "Introduction aux frameworks web", ens: 0, date: "2026-04-10", format: "PDF" },
                { id: "d5", titre: "Modèle relationnel", ens: 1, date: "2026-03-22", format: "DOCX" },
                { id: "d6", titre: "Logique des propositions", ens: 2, date: "2026-03-01", format: "PDF" }
            ],
            travaux: [
                { id: "t5", titre: "Projet de site web", ens: 0, limite: "2026-05-30" },
                { id: "t6", titre: "Requêtes SQL avancées", ens: 1, limite: "2026-05-20" }
            ],
            notifications: [
                { id: "n4", titre: "Nouvelle annonce : calendrier des examens", module: "e-Babillard", date: "2026-05-12 10:00", page: "EBabillard" },
                { id: "n5", titre: "Nouveau document : Modèle relationnel", module: "e-Académie", date: "2026-03-22 14:30", page: "EAcademie" }
            ]
        },
        "2024-2025": {
            enseignements: [
                { code: "INF 104", nom: "Introduction au Web", prevu: 36, realise: 36 },
                { code: "INF 110", nom: "Introduction aux bases de données", prevu: 36, realise: 36 },
                { code: "MAT 108", nom: "Algèbre et logique", prevu: 40, realise: 40 },
                { code: "INF 106", nom: "Algorithmique", prevu: 44, realise: 44 }
            ],
            presence: { seances: 38, absences: 5, retards: 3 },
            annonces: [
                { id: "a5", categorie: "Scolarité", titre: "Bienvenue aux nouveaux étudiants", auteur: "Service de la scolarité", date: "2024-09-16", public: "Licence 1",
                  description: "Informations pratiques pour la rentrée universitaire." },
                { id: "a6", categorie: "Documents", titre: "Guide de l'étudiant", auteur: "Direction des études", date: "2024-09-10", public: "Tous les étudiants",
                  description: "Le guide de l'étudiant présente l'organisation de l'université." }
            ],
            documents: [
                { id: "d7", titre: "HTML et CSS : les bases", ens: 0, date: "2025-02-14", format: "PDF" },
                { id: "d8", titre: "Algorithmes de tri", ens: 3, date: "2025-01-30", format: "PPTX" },
                { id: "d9", titre: "Ensembles et relations", ens: 2, date: "2025-01-12", format: "PDF" }
            ],
            travaux: [
                { id: "t7", titre: "Page web personnelle", ens: 0, limite: "2025-03-15" },
                { id: "t8", titre: "Algorithmes de tri", ens: 3, limite: "2025-03-20" }
            ],
            notifications: [
                { id: "n6", titre: "Nouvelle annonce : bienvenue aux nouveaux étudiants", module: "e-Babillard", date: "2024-09-16 08:30", page: "EBabillard" },
                { id: "n7", titre: "Nouveau travail : Page web personnelle", module: "e-TextBook", date: "2025-02-20 11:00", page: "ETextBook" }
            ]
        }
    };

    // Emploi du temps type (1 = lundi ... 6 = samedi) ; "ens" renvoie à l'indice de l'enseignement
    var horaire = [
        { jour: 1, debut: "08:00", fin: "10:00", ens: 0, salle: "B12" },
        { jour: 1, debut: "10:30", fin: "12:30", ens: 1, salle: "A05" },
        { jour: 2, debut: "08:00", fin: "10:00", ens: 2, salle: "C03" },
        { jour: 2, debut: "14:00", fin: "16:00", ens: 3, salle: "B10" },
        { jour: 3, debut: "08:00", fin: "10:00", ens: 0, salle: "B12" },
        { jour: 3, debut: "10:30", fin: "12:30", ens: 1, salle: "A05" },
        { jour: 4, debut: "08:00", fin: "10:00", ens: 2, salle: "C03" },
        { jour: 4, debut: "14:00", fin: "16:00", ens: 3, salle: "B10" },
        { jour: 5, debut: "10:00", fin: "12:00", ens: 0, salle: "B12" },
        { jour: 6, debut: "09:00", fin: "11:00", ens: 3, salle: "B10" }
    ];

    return { profil: profil, enseignants: enseignants, annees: annees, horaire: horaire };
})();
