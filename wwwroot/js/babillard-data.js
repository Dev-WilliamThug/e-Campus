/* e-Campus · Données de démonstration du module e-Babillard (à charger après etudiant-data.js) */
(function () {
    "use strict";

    // type : "annonce" ou "evenement" ; piece : pièce jointe éventuelle { nom, format }
    var publications = {
        "2026-2027": [
            { id: "b1", type: "annonce", categorie: "Scolarité", titre: "Inscriptions pédagogiques : les dates à retenir", auteur: "Service de la scolarité", date: "2026-12-03",
              resume: "Les inscriptions pédagogiques du semestre suivant sont ouvertes.",
              description: "Les inscriptions pédagogiques du semestre suivant sont ouvertes du 7 au 18 décembre. Consultez le calendrier joint, vérifiez vos choix d'unités d'enseignement et adressez toute question à la scolarité avant la date limite.",
              audience: "Votre classe", public: "Licence 3, Conception et développement web des applications pour l'économie numérique", piece: { nom: "Calendrier des inscriptions pédagogiques", format: "PDF" } },
            { id: "b2", type: "evenement", categorie: "Événements", titre: "Atelier : préparer son premier stage", auteur: "Service insertion professionnelle", date: "2026-12-01",
              resume: "CV, lettre de motivation et entretiens : un atelier pratique.",
              description: "Atelier pratique pour préparer votre premier stage : rédaction du CV, lettre de motivation et simulation d'entretien. Places limitées, venez avec votre ordinateur.",
              audience: "Votre filière", public: "Étudiants de la filière Conception et développement web des applications pour l'économie numérique", evenement: { date: "2026-12-10", horaire: "14 h à 16 h", lieu: "Amphithéâtre C" },
              piece: null },
            { id: "b3", type: "annonce", categorie: "Vie du campus", titre: "La bibliothèque prolonge ses horaires", auteur: "Bibliothèque universitaire", date: "2026-11-27",
              resume: "Ouverture jusqu'à 21 h pendant la période des révisions.",
              description: "Pendant la période des révisions, la bibliothèque universitaire reste ouverte jusqu'à 21 h du lundi au vendredi. Les salles de travail en groupe peuvent être réservées à l'accueil.",
              audience: "Tous les étudiants", public: "Tous les étudiants", piece: null },
            { id: "b4", type: "annonce", categorie: "Documents", titre: "Guide des ressources numériques", auteur: "Direction des études", date: "2026-11-20",
              resume: "Un guide pour accéder aux ressources numériques de l'université.",
              description: "La Direction des études publie le guide des ressources numériques : accès aux bases documentaires, aux revues en ligne et au réseau de l'université depuis chez vous.",
              audience: "Votre profil", public: "Étudiants de Licence", piece: { nom: "Guide des ressources numériques", format: "PDF" } },
            { id: "b5", type: "evenement", categorie: "Événements", titre: "Conférence : l'intelligence artificielle dans l'éducation", auteur: "Direction des études", date: "2026-11-30",
              resume: "Une conférence ouverte à tous les étudiants.",
              description: "Conférence suivie d'un temps d'échange avec les intervenants sur les usages de l'intelligence artificielle dans l'enseignement supérieur.",
              audience: "Tous les étudiants", public: "Tous les étudiants", evenement: { date: "2026-12-17", horaire: "10 h à 12 h", lieu: "Amphithéâtre A" },
              piece: { nom: "Programme de la conférence", format: "PDF" } },
            { id: "b6", type: "annonce", categorie: "Scolarité", titre: "Règlement intérieur : version mise à jour", auteur: "Service de la scolarité", date: "2026-11-12",
              resume: "Une nouvelle version du règlement intérieur est disponible.",
              description: "Le règlement intérieur de l'établissement a été mis à jour pour l'année 2026-2027. Merci d'en prendre connaissance.",
              audience: "Tous les étudiants", public: "Tous les étudiants", piece: { nom: "Règlement intérieur", format: "DOCX" } }
        ],
        "2025-2026": [
            { id: "b7", type: "annonce", categorie: "Scolarité", titre: "Calendrier des examens du second semestre", auteur: "Service de la scolarité", date: "2026-05-12",
              resume: "Le calendrier définitif des examens est disponible.", description: "Le calendrier définitif des examens du second semestre est disponible. Consultez-le attentivement.",
              audience: "Votre classe", public: "Licence 2, Conception et développement web des applications pour l'économie numérique", piece: { nom: "Calendrier des examens", format: "PDF" } },
            { id: "b8", type: "evenement", categorie: "Événements", titre: "Journée portes ouvertes", auteur: "Direction des études", date: "2026-04-02",
              resume: "Une journée portes ouvertes sur le campus.", description: "Une journée portes ouvertes est organisée sur le campus pour présenter les filières.",
              audience: "Tous les étudiants", public: "Tous les étudiants", evenement: { date: "2026-04-20", horaire: "9 h à 17 h", lieu: "Hall principal" }, piece: null },
            { id: "b9", type: "annonce", categorie: "Vie du campus", titre: "Tournoi sportif inter-filières", auteur: "Bureau des étudiants", date: "2026-03-15",
              resume: "Inscrivez votre équipe au tournoi.", description: "Le tournoi sportif inter-filières se prépare : inscrivez votre équipe auprès du Bureau des étudiants.",
              audience: "Tous les étudiants", public: "Tous les étudiants", piece: null }
        ],
        "2024-2025": [
            { id: "b10", type: "annonce", categorie: "Scolarité", titre: "Bienvenue aux nouveaux étudiants", auteur: "Service de la scolarité", date: "2024-09-16",
              resume: "Informations pratiques pour la rentrée.", description: "Informations pratiques pour la rentrée universitaire : emploi du temps, inscriptions et contacts utiles.",
              audience: "Votre classe", public: "Licence 1", piece: { nom: "Livret d'accueil", format: "PDF" } },
            { id: "b11", type: "annonce", categorie: "Documents", titre: "Guide de l'étudiant", auteur: "Direction des études", date: "2024-09-10",
              resume: "Le guide présente l'organisation de l'université.", description: "Le guide de l'étudiant présente l'organisation de l'université et les services disponibles.",
              audience: "Tous les étudiants", public: "Tous les étudiants", piece: { nom: "Guide de l'étudiant", format: "PDF" } },
            { id: "b12", type: "evenement", categorie: "Événements", titre: "Forum des associations", auteur: "Bureau des étudiants", date: "2024-09-20",
              resume: "Découvrez les associations étudiantes.", description: "Rencontrez les associations étudiantes et inscrivez-vous à leurs activités.",
              audience: "Tous les étudiants", public: "Tous les étudiants", evenement: { date: "2024-10-04", horaire: "10 h à 16 h", lieu: "Esplanade du campus" }, piece: null }
        ]
    };

    window.ECampusData.babillard = { categories: ["Scolarité", "Événements", "Vie du campus", "Documents"], publications: publications };
})();
