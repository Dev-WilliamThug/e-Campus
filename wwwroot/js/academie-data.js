/* e-Campus · Données de démonstration du module e-Académie (à charger après etudiant-data.js) */
(function () {
    "use strict";

    // Fiches pédagogiques, dans le même ordre que les enseignements
    var fiches = [
        { couleur: "#2563eb", departement: "Département d'Informatique",
          description: "Architectures modernes, interfaces réactives et développement d'applications web.",
          objectifs: ["Concevoir une architecture web modulaire", "Construire des interfaces réactives à base de composants", "Déployer et tester une application web"] },
        { couleur: "#0d9488", departement: "Département d'Informatique",
          description: "Conception, normalisation et optimisation des bases de données relationnelles.",
          objectifs: ["Modéliser des données (MCD, MLD)", "Appliquer les formes normales", "Écrire et optimiser des requêtes SQL"] },
        { couleur: "#7c3aed", departement: "Département de Mathématiques",
          description: "Logique, graphes et structures mathématiques pour l'informatique.",
          objectifs: ["Raisonner avec la logique formelle", "Manipuler les graphes et leurs parcours", "Utiliser les structures discrètes en informatique"] },
        { couleur: "#ea580c", departement: "Département d'Informatique",
          description: "Modélisation UML et conception de projets logiciels.",
          objectifs: ["Modéliser avec les diagrammes UML", "Organiser un projet logiciel", "Documenter une conception"] }
    ];

    // Dernier chapitre étudié, par année
    var derniers = {
        "2026-2027": [
            { chapitre: "Architecture des composants", date: "2026-12-02" },
            { chapitre: "Normalisation et formes normales", date: "2026-12-03" },
            { chapitre: "Parcours et théorie des graphes", date: "2026-12-01" },
            { chapitre: "Diagrammes de séquence UML", date: "2026-12-04" }
        ],
        "2025-2026": [
            { chapitre: "Déploiement d'une application", date: "2026-06-10" },
            { chapitre: "Modèle relationnel", date: "2026-06-08" },
            { chapitre: "Logique des prédicats", date: "2026-06-05" },
            { chapitre: "Cycle de vie du logiciel", date: "2026-06-09" }
        ],
        "2024-2025": [
            { chapitre: "HTML et CSS : les bases", date: "2025-06-12" },
            { chapitre: "Introduction à SQL", date: "2025-06-10" },
            { chapitre: "Ensembles et relations", date: "2025-06-06" },
            { chapitre: "Algorithmes de tri", date: "2025-06-11" }
        ]
    };

    // Bibliothèque de ressources, par année
    var ressources = {
        "2026-2027": [
            { id: "r1", titre: "Architecture des composants", ens: 0, date: "2026-12-02", format: "PDF" },
            { id: "r2", titre: "Normalisation et formes normales", ens: 1, date: "2026-11-28", format: "PPTX" },
            { id: "r3", titre: "Parcours et théorie des graphes", ens: 2, date: "2026-11-25", format: "PDF" },
            { id: "r4", titre: "Diagrammes de séquence UML", ens: 3, date: "2026-12-04", format: "DOCX" },
            { id: "r5", titre: "Plan du cours de développement web", ens: 0, date: "2026-09-21", format: "DOCX" },
            { id: "r6", titre: "Exercices corrigés de SQL", ens: 1, date: "2026-11-10", format: "PDF" }
        ],
        "2025-2026": [
            { id: "r7", titre: "Introduction aux frameworks web", ens: 0, date: "2026-04-10", format: "PDF" },
            { id: "r8", titre: "Modèle relationnel", ens: 1, date: "2026-03-22", format: "DOCX" },
            { id: "r9", titre: "Logique des propositions", ens: 2, date: "2026-03-01", format: "PDF" }
        ],
        "2024-2025": [
            { id: "r10", titre: "HTML et CSS : les bases", ens: 0, date: "2025-02-14", format: "PDF" },
            { id: "r11", titre: "Algorithmes de tri", ens: 3, date: "2025-01-30", format: "PPTX" },
            { id: "r12", titre: "Ensembles et relations", ens: 2, date: "2025-01-12", format: "PDF" }
        ]
    };

    window.ECampusData.academie = { fiches: fiches, derniers: derniers, ressources: ressources };
})();
