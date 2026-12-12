/* e-Campus · Données de démonstration du module e-TextBook (à charger après etudiant-data.js) */
(function () {
    "use strict";

    // Séances du cahier de texte, par année (ens = indice de l'enseignement)
    var seances = {
        "2026-2027": [
            { id: "s1", ens: 0, date: "2026-12-02", debut: "08:00", fin: "10:00", chapitre: "Architecture des composants",
              contenu: "Découpage d'une interface en composants réutilisables, propriétés et état local.",
              activites: "Atelier : décomposer une maquette en composants.", prochain: "Lire la documentation sur la gestion d'état.", documents: ["Architecture des composants"] },
            { id: "s2", ens: 1, date: "2026-12-02", debut: "10:30", fin: "12:30", chapitre: "Normalisation et formes normales",
              contenu: "Dépendances fonctionnelles, première, deuxième et troisième formes normales.",
              activites: "Exercices guidés de normalisation d'un schéma de commandes.", prochain: "Terminer les exercices de normalisation.", documents: ["Normalisation et formes normales"] },
            { id: "s3", ens: 2, date: "2026-12-01", debut: "08:00", fin: "10:00", chapitre: "Parcours et théorie des graphes",
              contenu: "Parcours en largeur et en profondeur, composantes connexes.",
              activites: "Parcours de graphes au tableau, travaux dirigés.", prochain: "Préparer le parcours d'un graphe donné.", documents: ["Parcours et théorie des graphes"] },
            { id: "s4", ens: 3, date: "2026-12-03", debut: "14:00", fin: "16:00", chapitre: "Diagrammes de séquence UML",
              contenu: "Acteurs, messages synchrones et asynchrones, fragments combinés.",
              activites: "Modélisation d'un scénario d'emprunt de livre.", prochain: "Commencer la modélisation du système de bibliothèque.", documents: ["Diagrammes de séquence UML"] },
            { id: "s5", ens: 0, date: "2026-11-25", debut: "08:00", fin: "10:00", chapitre: "Routage et navigation",
              contenu: "Gestion des routes, paramètres d'URL et navigation côté client.",
              activites: "Mise en place de la navigation d'une petite application.", prochain: "Découper l'interface en composants.", documents: [] },
            { id: "s6", ens: 1, date: "2026-11-30", debut: "10:30", fin: "12:30", chapitre: "Modèle relationnel et clés",
              contenu: "Relations, clés primaires et étrangères, contraintes d'intégrité.",
              activites: "Passage du modèle conceptuel au modèle relationnel.", prochain: "Revoir les dépendances fonctionnelles.", documents: ["Exercices corrigés de SQL"] },
            { id: "s7", ens: 2, date: "2026-11-24", debut: "08:00", fin: "10:00", chapitre: "Introduction aux graphes",
              contenu: "Vocabulaire des graphes, degrés, chemins et cycles.",
              activites: "Exercices de représentation par matrice et listes.", prochain: "Lire le chapitre sur les parcours.", documents: [] },
            { id: "s8", ens: 3, date: "2026-11-28", debut: "09:00", fin: "11:00", chapitre: "Introduction à UML",
              contenu: "Rôle de la modélisation, vue d'ensemble des diagrammes UML.",
              activites: "Identification des cas d'utilisation d'un système simple.", prochain: "Préparer les diagrammes de séquence.", documents: [] }
        ],
        "2025-2026": [
            { id: "s9", ens: 0, date: "2026-06-10", debut: "08:00", fin: "10:00", chapitre: "Déploiement d'une application",
              contenu: "Construction et mise en ligne d'un site web.", activites: "Déploiement du projet de fin de semestre.", prochain: "Aucun travail prévu.", documents: [] },
            { id: "s10", ens: 1, date: "2026-06-08", debut: "10:30", fin: "12:30", chapitre: "Modèle relationnel",
              contenu: "Révision du modèle relationnel avant examen.", activites: "Exercices de synthèse.", prochain: "Réviser pour l'examen.", documents: ["Modèle relationnel"] },
            { id: "s11", ens: 2, date: "2026-06-05", debut: "08:00", fin: "10:00", chapitre: "Logique des prédicats",
              contenu: "Quantificateurs et formules du premier ordre.", activites: "Traduction de phrases en formules.", prochain: "Réviser les quantificateurs.", documents: ["Logique des propositions"] }
        ],
        "2024-2025": [
            { id: "s12", ens: 0, date: "2025-06-12", debut: "08:00", fin: "10:00", chapitre: "HTML et CSS : les bases",
              contenu: "Structure d'une page et mise en forme.", activites: "Création d'une page personnelle.", prochain: "Terminer la page web.", documents: ["HTML et CSS : les bases"] },
            { id: "s13", ens: 3, date: "2025-06-11", debut: "14:00", fin: "16:00", chapitre: "Algorithmes de tri",
              contenu: "Tri par insertion, sélection et fusion.", activites: "Implémentation de trois tris.", prochain: "Comparer les complexités.", documents: ["Algorithmes de tri"] }
        ]
    };

    // Description et date de publication des travaux (clé = id défini dans etudiant-data.js)
    var travaux = {
        t1: { description: "Concevoir une interface à partir de composants réutilisables : barre de navigation, carte et formulaire.", publie: "2026-12-02" },
        t2: { description: "Normaliser le schéma fourni jusqu'à la troisième forme normale et justifier chaque étape.", publie: "2026-12-03" },
        t3: { description: "Appliquer un parcours en largeur puis en profondeur sur le graphe donné en séance.", publie: "2026-12-01" },
        t4: { description: "Modéliser un système de bibliothèque avec un diagramme de cas d'utilisation et un diagramme de séquence.", publie: "2026-12-03" },
        t5: { description: "Réaliser un site web de quelques pages.", publie: "2026-04-10" },
        t6: { description: "Écrire des requêtes SQL avancées sur une base fournie.", publie: "2026-04-20" },
        t7: { description: "Créer une page web personnelle en HTML et CSS.", publie: "2025-02-20" },
        t8: { description: "Implémenter et comparer des algorithmes de tri.", publie: "2025-02-27" }
    };

    window.ECampusData.textbook = { seances: seances, travaux: travaux };
})();
