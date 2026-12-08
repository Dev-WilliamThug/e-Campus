/* e-Campus · Notifications de l'étudiant
   Chargé par le layout : alimente les compteurs de la barre latérale, de la barre supérieure et du tableau de bord.
   Les notifications sont des données de démonstration ; seul l'état « lue » est enregistré, dans le navigateur. */
(function () {
    "use strict";

    // Pour chaque notification : page = action du contrôleur, ancre = onglet ou élément à ouvrir
    var DONNEES = {
        "2026-2027": [
            { id: "n1", type: "salle", titre: "Changement de salle : Développement Web en B14 au lieu de B12", module: "e-Académie", date: "2026-12-05 16:40", page: "EAcademie", ancre: "emploi-du-temps" },
            { id: "n2", type: "ressource", titre: "Nouvelle ressource pédagogique : Architecture des composants", module: "e-Académie", date: "2026-12-02 09:15", page: "EAcademie", ancre: "ressources" },
            { id: "n3", type: "seance", titre: "Nouvelle séance dans le cahier de texte : Diagrammes de séquence UML", module: "e-TextBook", date: "2026-12-03 16:30", page: "ETextBook", ancre: "cahier-3" },
            { id: "n4", type: "travail", titre: "Nouveau travail à faire : Parcours d'un graphe", module: "e-TextBook", date: "2026-12-01 18:05", page: "ETextBook", ancre: "travaux" },
            { id: "n5", type: "absence", titre: "Absence enregistrée : Mathématiques discrètes, 15 octobre", module: "e-Présence", date: "2026-10-15 10:20", page: "EPresence", ancre: "historique" },
            { id: "n6", type: "annonce", titre: "Nouvelle annonce : Inscriptions pédagogiques, les dates à retenir", module: "e-Babillard", date: "2026-12-03 08:30", page: "EBabillard", ancre: "annonce-b1" },
            { id: "n7", type: "document", titre: "Nouveau document partagé : Guide des ressources numériques", module: "e-Babillard", date: "2026-11-20 11:00", page: "EBabillard", ancre: "documents", lue: true },
            { id: "n8", type: "reclamation", titre: "Réponse à votre réclamation : dossier en cours de traitement", module: "e-Présence", date: "2026-10-22 14:10", page: "EPresence", ancre: "reclamations", lue: true }
        ],
        "2025-2026": [
            { id: "n9", type: "annonce", titre: "Nouvelle annonce : calendrier des examens du second semestre", module: "e-Babillard", date: "2026-05-12 10:00", page: "EBabillard", ancre: "annonce-b7", lue: true },
            { id: "n10", type: "ressource", titre: "Nouvelle ressource pédagogique : Modèle relationnel", module: "e-Académie", date: "2026-03-22 14:30", page: "EAcademie", ancre: "ressources", lue: true }
        ],
        "2024-2025": [
            { id: "n11", type: "annonce", titre: "Nouvelle annonce : bienvenue aux nouveaux étudiants", module: "e-Babillard", date: "2024-09-16 08:30", page: "EBabillard", ancre: "annonce-b10", lue: true },
            { id: "n12", type: "travail", titre: "Nouveau travail à faire : Page web personnelle", module: "e-TextBook", date: "2025-02-20 11:00", page: "ETextBook", ancre: "travaux", lue: true }
        ]
    };
    var ICONES = { "e-Académie": "bi-mortarboard", "e-TextBook": "bi-journal-text", "e-Présence": "bi-calendar-check", "e-Babillard": "bi-megaphone" };

    function cle() { return ECampus.cle("notifications-lues"); }
    function lire() { try { var v = localStorage.getItem(cle()); return v ? JSON.parse(v) : []; } catch (e) { return []; } }
    function ecrire(liste) { try { localStorage.setItem(cle(), JSON.stringify(liste)); } catch (e) { /* stockage indisponible */ } }
    function prevenir() { document.dispatchEvent(new CustomEvent("ecampus:notifs-change")); }

    var API = {
        icone: function (module) { return ICONES[module] || "bi-bell"; },
        // Plus récentes d'abord
        liste: function () { return (DONNEES[ECampus.annee()] || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }); },
        estLue: function (n) { return !!n.lue || lire().indexOf(n.id) !== -1; },
        nonLues: function () { return API.liste().filter(function (n) { return !API.estLue(n); }).length; },
        marquerLue: function (id) { var l = lire(); if (l.indexOf(id) === -1) { l.push(id); ecrire(l); } prevenir(); },
        toutLire: function () { ecrire(API.liste().map(function (n) { return n.id; })); prevenir(); },
        // Adresse de la page concernée, avec l'onglet à ouvrir
        url: function (n) {
            var index = document.body.getAttribute("data-url-index") || "/Etudiant/Index";
            return index.replace(/Index$/, "") + n.page + (n.ancre ? "#" + n.ancre : "");
        },
        // Ouvre une notification : la marque comme lue puis redirige vers le module
        ouvrir: function (n) { API.marquerLue(n.id); window.location.href = API.url(n); },
        majCompteurs: function () {
            var nb = API.nonLues();
            document.querySelectorAll("[data-notif-count]").forEach(function (e) { e.textContent = nb > 99 ? "99+" : String(nb); e.hidden = nb === 0; });
            document.querySelectorAll("[data-notif-count-text]").forEach(function (e) { e.textContent = nb + (nb > 1 ? " non lues" : " non lue"); e.hidden = nb === 0; });
            document.querySelectorAll("a[data-notif-lien]").forEach(function (a) { a.setAttribute("aria-label", "Notifications" + (nb ? " (" + nb + " non lue" + (nb > 1 ? "s" : "") + ")" : "")); });
        }
    };
    window.ECampusNotifs = API;

    document.addEventListener("DOMContentLoaded", API.majCompteurs);
    document.addEventListener("ecampus:annee-change", API.majCompteurs);
    document.addEventListener("ecampus:notifs-change", API.majCompteurs);
})();
