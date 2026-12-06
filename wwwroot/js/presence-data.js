/* e-Campus · Données de démonstration du module e-Présence (à charger après etudiant-data.js)
   Les séances sont générées à partir de l'emploi du temps type, avec exactement le nombre de
   séances, d'absences et de retards annoncés dans etudiant-data.js (cohérence avec le tableau de bord). */
(function () {
    "use strict";
    var D = window.ECampusData;

    function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }

    function generer(annee, debut, fin) {
        var p = D.annees[annee].presence, n = p.seances;
        // 1. tous les créneaux de l'emploi du temps entre deux dates
        var creneaux = [];
        for (var d = new Date(debut + "T12:00:00"), f = new Date(fin + "T12:00:00"); d <= f; d.setDate(d.getDate() + 1)) {
            D.horaire.forEach(function (h) { if (h.jour === d.getDay()) creneaux.push({ date: iso(d), ens: h.ens, debut: h.debut }); });
        }
        // 2. on en retient n, répartis sur la période
        var liste = [];
        for (var i = 0; i < n; i++) liste.push(Object.assign({ statut: "Présent", observation: "" }, creneaux[Math.floor(i * creneaux.length / n)]));
        // 3. absences et retards répartis régulièrement
        var libre = function (k) { while (liste[k].statut !== "Présent") k = (k + 1) % n; return k; };
        for (var a = 0; a < p.absences; a++) { var ka = libre(Math.floor((a + 1) * n / (p.absences + 1))); liste[ka].statut = "Absent"; liste[ka].observation = "Absence non justifiée"; }
        for (var r = 0; r < p.retards; r++) { var kr = libre(Math.floor((r + 0.5) * n / p.retards)); liste[kr].statut = "En retard"; liste[kr].observation = "Arrivée avec " + (5 + (kr * 7) % 20) + " minutes de retard"; }
        liste.forEach(function (x, k) { x.id = "p" + annee.slice(2, 4) + "-" + k; });
        return liste.sort(function (x, y) { return x.date < y.date ? 1 : -1; });
    }

    var seances = {
        "2026-2027": generer("2026-2027", "2026-09-21", "2026-12-04"),
        "2025-2026": generer("2025-2026", "2025-09-22", "2026-06-12"),
        "2024-2025": generer("2024-2025", "2024-09-23", "2025-06-13")
    };

    // Réclamations de démonstration déjà présentes (statuts variés)
    function premiereAbsence(annee) { return seances[annee].filter(function (s) { return s.statut === "Absent"; }).pop(); }
    function demo(annee, statut, motif, fichier, creeLe) {
        var s = premiereAbsence(annee);
        return { id: "demo-" + annee, ens: s.ens, date: s.date, motif: motif, fichier: fichier, statut: statut, creeLe: creeLe, demo: true };
    }
    var reclamations = {
        "2026-2027": [demo("2026-2027", "En cours de traitement", "J'étais présente à cette séance, je figure sur la feuille d'émargement du groupe A.", "", "2026-10-20")],
        "2025-2026": [demo("2025-2026", "Acceptée", "Erreur de saisie : j'étais présente, l'enseignant a confirmé.", "attestation-enseignant.pdf", "2025-11-14")],
        "2024-2025": [demo("2024-2025", "Rejetée", "Je demande la correction de mon absence.", "", "2024-12-02")]
    };

    D.presence = { seances: seances, reclamations: reclamations };
})();
