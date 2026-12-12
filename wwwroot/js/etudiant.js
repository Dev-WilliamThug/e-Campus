/* e-Campus · Espace étudiant : gestion de l'année académique */
(function () {
    "use strict";

    var CLE_ANNEE = "ecampus:etudiant:annee";
    var ANNEE_COURANTE = "2026-2027";

    // Niveau adapté à chaque année du parcours (matricule ETU-2024-0186 : entrée en 2024)
    var ANNEES = {
        "2026-2027": { niveau: "Licence 3", courante: true },
        "2025-2026": { niveau: "Licence 2", courante: false },
        "2024-2025": { niveau: "Licence 1", courante: false }
    };

    var annee = ANNEE_COURANTE;

    function lire() {
        try {
            var v = localStorage.getItem(CLE_ANNEE);
            if (v && ANNEES[v]) return v;
        } catch (e) { /* stockage indisponible : on garde l'année courante */ }
        return ANNEE_COURANTE;
    }

    function ecrire(v) {
        try { localStorage.setItem(CLE_ANNEE, v); } catch (e) { /* ignoré */ }
    }

    // Vide les filtres et recherches marqués data-reset-annee
    function reinitialiserFiltres() {
        document.querySelectorAll("[data-reset-annee]").forEach(function (el) {
            if (el.type === "checkbox") el.checked = false;
            else el.value = "";
        });
    }

    function appliquer() {
        var infos = ANNEES[annee];
        var archive = !infos.courante;

        document.querySelectorAll("[data-annee-label]").forEach(function (el) { el.textContent = annee; });
        document.querySelectorAll("[data-niveau]").forEach(function (el) { el.textContent = infos.niveau; });

        var select = document.querySelector("[data-selecteur-annee]");
        if (select) select.value = annee;

        document.querySelectorAll("[data-etat-annee]").forEach(function (el) {
            el.textContent = archive ? "Archives en lecture seule" : "Année en cours";
            el.classList.toggle("is-archive", archive);
        });
        document.querySelectorAll("[data-archive-badge]").forEach(function (el) { el.hidden = !archive; });
        document.querySelectorAll("[data-archive-banner]").forEach(function (el) { el.hidden = !archive; });
        document.body.classList.toggle("is-archive", archive);
    }

    function changer(nouvelle) {
        if (!ANNEES[nouvelle] || nouvelle === annee) return;
        annee = nouvelle;
        ecrire(annee);
        reinitialiserFiltres();
        appliquer();
        // Les pages (enseignements, séances, présences...) écoutent cet événement pour se rafraîchir
        document.dispatchEvent(new CustomEvent("ecampus:annee-change", { detail: { annee: annee, niveau: ANNEES[annee].niveau } }));
    }

    // Préférences personnelles (locales, communes à toutes les années)
    var CLE_PREFS = "ecampus:etudiant:preferences";
    function preferences() {
        try {
            var o = JSON.parse(localStorage.getItem(CLE_PREFS) || "{}") || {};
            return { rappels: o.rappels !== false, nouveautes: o.nouveautes !== false };
        } catch (e) { return { rappels: true, nouveautes: true }; }
    }

    // API publique pour les autres pages
    window.ECampus = {
        annee: function () { return annee; },
        niveau: function () { return ANNEES[annee].niveau; },
        estArchive: function () { return !ANNEES[annee].courante; },
        // Clé de stockage séparée par année : ECampus.cle("favoris") -> "ecampus:2025-2026:favoris"
        cle: function (nom) { return "ecampus:" + annee + ":" + nom; },
        preferences: preferences,
        enregistrerPreferences: function (p) { try { localStorage.setItem(CLE_PREFS, JSON.stringify(p)); } catch (e) { /* ignoré */ } },
        // Un document est « nouveau » s'il a été publié il y a 30 jours ou moins
        estNouveau: function (iso) {
            var jours = (Date.now() - new Date(iso.slice(0, 10) + "T12:00:00").getTime()) / 86400000;
            return jours >= 0 && jours <= 30;
        },
        surChangement: function (fn) { document.addEventListener("ecampus:annee-change", function (e) { fn(e.detail); }); }
    };

    document.addEventListener("DOMContentLoaded", function () {
        annee = lire();
        var select = document.querySelector("[data-selecteur-annee]");
        if (select) select.addEventListener("change", function () { changer(select.value); });
        appliquer();
    });
})();
