/* e-Campus · Module e-TextBook */
(function () {
    "use strict";

    var D = window.ECampusData, U = window.ECampusUi;
    var racine = document.getElementById("textbook");
    if (!D || !U || !racine) return;

    var el = U.el, ajouter = U.ajouter, vider = U.vider, icone = U.icone;
    var ONGLETS = ["cahiers", "seances", "travaux"];
    var statut = "tous";          // filtre de la liste des travaux
    var rappelEnEdition = null;   // identifiant du travail dont on saisit le rappel

    /* ---------- Données ---------- */
    function annee() { return D.annees[ECampus.annee()]; }
    function nomEns(i) { return annee().enseignements[i].nom; }
    function seances() { return (D.textbook.seances[ECampus.annee()] || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }); }
    function termines() { return U.lireJson(ECampus.cle("travaux-termines"), []); }
    function rappels() { return U.lireJson(ECampus.cle("rappels"), {}); }
    function majListe(cle, valeur) { U.ecrireJson(ECampus.cle(cle), valeur); }
    function travaux() {
        return annee().travaux.map(function (t) { return Object.assign({}, t, D.textbook.travaux[t.id] || {}); })
            .sort(function (a, b) { return a.limite < b.limite ? -1 : 1; });
    }

    /* ---------- Onglets et ancres ---------- */
    function afficher(cible) {
        var cahier = /^cahier-(\d)$/.exec(cible);
        var onglet = cahier ? "seances" : (ONGLETS.indexOf(cible) !== -1 ? cible : "cahiers");
        if (cahier && annee().enseignements[+cahier[1]]) { document.getElementById("filtreEns").value = cahier[1]; rendreSeances(); }
        ONGLETS.forEach(function (o) {
            var actif = o === onglet;
            document.getElementById("panneau-" + o).hidden = !actif;
            var t = document.getElementById("tab-" + o);
            t.setAttribute("aria-selected", actif ? "true" : "false"); t.tabIndex = actif ? 0 : -1;
        });
    }
    function cibleCourante() { return (location.hash || "#cahiers").slice(1); }
    function initOnglets() {
        var boutons = Array.prototype.slice.call(document.querySelectorAll("[data-onglet]"));
        boutons.forEach(function (b, i) {
            b.addEventListener("click", function () { location.hash = b.getAttribute("data-onglet"); });
            b.addEventListener("keydown", function (e) {
                var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? boutons.length - 1 : -1;
                if (n === -1) return;
                e.preventDefault();
                var c = boutons[(n + boutons.length) % boutons.length]; c.focus(); location.hash = c.getAttribute("data-onglet");
            });
        });
        window.addEventListener("hashchange", function () { afficher(cibleCourante()); });
    }

    /* ---------- A. Cahiers de texte ---------- */
    function rendreCahiers() {
        var cont = vider(document.getElementById("listeCahiers"));
        annee().enseignements.forEach(function (e, i) {
            var f = D.academie.fiches[i], pct = Math.round(e.realise / e.prevu * 100);
            var nb = seances().filter(function (s) { return s.ens === i; }).length;
            var a = el("a", "btn btn-primary btn-sm", "Ouvrir le cahier de texte"); a.href = "#cahier-" + i;
            a.setAttribute("aria-label", "Ouvrir le cahier de texte : " + e.nom);
            var carte = el("article", "card-e course"); carte.style.borderTopColor = f.couleur;
            ajouter(carte,
                ajouter(el("div", "course__top"), el("span", "pill bg-slate", e.code), el("span", "text-muted small", nb + (nb > 1 ? " séances" : " séance"))),
                el("h3", "course__title", e.nom),
                ajouter(el("div", "course__teacher"), U.avatar(D.enseignants[i].nom, f.couleur), el("span", "", D.enseignants[i].nom)),
                ajouter(el("div", "course__hours"), el("span", "", "Progression"), el("strong", "", pct + " %")),
                U.progression(pct, f.couleur), ajouter(el("div", "course__foot"), a));
            cont.appendChild(ajouter(el("div", "col-12 col-md-6 col-xl-3"), carte));
        });
    }

    /* ---------- B. Historique des séances ---------- */
    function remplirFiltreEns() {
        var s = document.getElementById("filtreEns"), v = s.value;
        vider(s);
        var tous = el("option", "", "Tous les enseignements"); tous.value = ""; s.appendChild(tous);
        annee().enseignements.forEach(function (e, i) { var o = el("option", "", e.nom); o.value = String(i); s.appendChild(o); });
        s.value = v;
    }
    function bloc(titre, texte) { return ajouter(el("div", "session__block"), el("h5", "", titre), el("p", "", texte)); }
    function carteSeance(s) {
        var f = D.academie.fiches[s.ens];
        var docs = el("div", "session__block"); docs.appendChild(el("h5", "", "Documents associés"));
        if (!s.documents.length) docs.appendChild(el("p", "text-muted mb-0", "Aucun document associé."));
        s.documents.forEach(function (titre) {
            var b = el("button", "btn btn-sm btn-outline-secondary me-2 mb-1"); b.type = "button";
            ajouter(b, icone("bi-download"), document.createTextNode(" " + titre));
            b.setAttribute("aria-label", "Télécharger l'exemple : " + titre);
            b.addEventListener("click", function () { U.telechargerDemo(titre, nomEns(s.ens)); });
            docs.appendChild(b);
        });
        var art = el("article", "session"); art.style.borderLeftColor = f.couleur;
        ajouter(art,
            ajouter(el("header", "session__head"),
                el("strong", "", U.formaterDate(s.date)),
                el("span", "text-muted", s.debut + " – " + s.fin),
                el("span", "pill bg-slate", nomEns(s.ens))),
            el("h4", "session__title", s.chapitre),
            el("p", "text-muted small", D.enseignants[s.ens].nom),
            ajouter(el("div", "session__grid"),
                bloc("Contenu du cours", s.contenu), bloc("Activités réalisées", s.activites),
                bloc("Travail prévu pour la prochaine séance", s.prochain), docs));
        return art;
    }
    function rendreSeances() {
        var cont = vider(document.getElementById("listeSeances"));
        var q = document.getElementById("rechChapitre").value.trim().toLowerCase();
        var ens = document.getElementById("filtreEns").value, depuis = document.getElementById("filtreDate").value;
        var entete = document.getElementById("enteteCahier");

        vider(entete);
        entete.hidden = ens === "";
        if (ens !== "") {
            var tout = el("button", "btn btn-sm btn-outline-primary ms-auto", "Afficher toutes les séances"); tout.type = "button";
            tout.addEventListener("click", function () { document.getElementById("filtreEns").value = ""; if (/^#cahier-/.test(location.hash)) history.replaceState(null, "", "#seances"); rendreSeances(); });
            ajouter(entete, icone("bi-journal-text"), el("span", "", "Cahier de texte : " + nomEns(+ens)), tout);
        }
        var liste = seances().filter(function (s) {
            return (!q || s.chapitre.toLowerCase().indexOf(q) !== -1) && (ens === "" || String(s.ens) === ens) && (!depuis || s.date >= depuis);
        });
        if (!liste.length) return cont.appendChild(U.etatVide("Aucune séance ne correspond à vos critères."));
        liste.forEach(function (s) { cont.appendChild(carteSeance(s)); });
    }

    /* ---------- C. Mes travaux à faire ---------- */
    function basculer(id) {
        var t = termines(), i = t.indexOf(id);
        if (i === -1) t.push(id); else t.splice(i, 1);
        majListe("travaux-termines", t); rendreTravaux();
    }
    function carteTravail(t, archive) {
        var fait = termines().indexOf(t.id) !== -1, rap = rappels()[t.id];
        var carte = el("article", "card-e task-card mb-3" + (fait ? " is-done" : ""));
        var statutPill = el("span", "pill " + (fait ? "bg-teal" : "bg-amber"), fait ? "Terminé" : "À faire");

        var actions = el("div", "task__actions");
        var bouton = el("button", "btn btn-sm " + (fait ? "btn-outline-secondary" : "btn-primary"), fait ? "Repasser à « À faire »" : "Marquer comme terminé");
        bouton.type = "button"; bouton.disabled = archive;
        bouton.addEventListener("click", function () { basculer(t.id); });
        actions.appendChild(bouton);

        if (rappelEnEdition === t.id && !archive) {
            var champ = el("input", "form-control form-control-sm rappel-date"); champ.type = "date"; champ.setAttribute("aria-label", "Date du rappel pour : " + t.titre);
            var ok = el("button", "btn btn-sm btn-primary", "Enregistrer"); ok.type = "button";
            var annuler = el("button", "btn btn-sm btn-outline-secondary", "Annuler"); annuler.type = "button";
            ok.addEventListener("click", function () {
                if (!champ.value) { champ.focus(); return; }
                var r = rappels(); r[t.id] = champ.value; majListe("rappels", r); rappelEnEdition = null; rendreTravaux();
            });
            annuler.addEventListener("click", function () { rappelEnEdition = null; rendreTravaux(); });
            ajouter(actions, champ, ok, annuler);
            setTimeout(function () { champ.focus(); }, 0);
        } else {
            var ajoutRap = el("button", "btn btn-sm btn-outline-secondary", rap ? "Changer le rappel" : "Ajouter un rappel");
            ajoutRap.type = "button"; ajoutRap.disabled = archive;
            ajoutRap.addEventListener("click", function () { rappelEnEdition = t.id; rendreTravaux(); });
            actions.appendChild(ajoutRap);
        }

        ajouter(carte,
            ajouter(el("div", "task__head"), el("h4", "row-item__title", t.titre), statutPill),
            el("p", "text-muted mb-1", nomEns(t.ens) + " · " + D.enseignants[t.ens].nom),
            el("p", "mb-2", t.description || ""),
            el("p", "small text-muted mb-2", "Publié le " + U.formaterDate(t.publie || t.limite) + " · Date limite : " + U.formaterDate(t.limite)));

        if (rap && ECampus.preferences().rappels) {
            var ligne = ajouter(el("p", "reminder"), icone("bi-bell"), document.createTextNode(" Rappel personnel : " + U.formaterDate(rap) + " "));
            var sup = el("button", "btn btn-link btn-sm p-0", "Supprimer le rappel"); sup.type = "button"; sup.disabled = archive;
            sup.addEventListener("click", function () { var r = rappels(); delete r[t.id]; majListe("rappels", r); rendreTravaux(); });
            ligne.appendChild(sup); carte.appendChild(ligne);
        }
        carte.appendChild(actions);
        return carte;
    }
    function rendreTravaux() {
        var cont = vider(document.getElementById("listeTravaux")), archive = ECampus.estArchive(), t = termines();
        var liste = travaux().filter(function (x) {
            var fait = t.indexOf(x.id) !== -1;
            return statut === "tous" || (statut === "termine" ? fait : !fait);
        });
        if (archive) cont.appendChild(ajouter(el("div", "alert-info-e"), icone("bi-archive"), el("span", "", "Année archivée : les travaux sont consultables mais ne peuvent plus être modifiés.")));
        if (!liste.length) return cont.appendChild(U.etatVide("Aucun travail dans cette catégorie."));
        liste.forEach(function (x) { cont.appendChild(carteTravail(x, archive)); });
    }

    /* ---------- Initialisation ---------- */
    function toutRendre() {
        rappelEnEdition = null; remplirFiltreEns(); rendreCahiers(); rendreSeances(); rendreTravaux(); afficher(cibleCourante());
    }
    function init() {
        initOnglets();
        ["rechChapitre", "filtreEns", "filtreDate"].forEach(function (id) {
            var c = document.getElementById(id); c.addEventListener("input", rendreSeances); c.addEventListener("change", rendreSeances);
        });
        document.querySelectorAll("[data-statut]").forEach(function (b) {
            b.addEventListener("click", function () {
                statut = b.getAttribute("data-statut");
                document.querySelectorAll("[data-statut]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
                rendreTravaux();
            });
        });
        toutRendre();
    }
    document.addEventListener("DOMContentLoaded", init);
    ECampus.surChangement(function () { statut = "tous"; document.querySelectorAll("[data-statut]").forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-statut") === "tous" ? "true" : "false"); }); toutRendre(); });
})();
