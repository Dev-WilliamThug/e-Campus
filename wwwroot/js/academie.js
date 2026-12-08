/* e-Campus · Module e-Académie */
(function () {
    "use strict";

    var D = window.ECampusData, U = window.ECampusUi;
    var racine = document.getElementById("academie");
    if (!D || !U || !racine) return;

    var el = U.el, ajouter = U.ajouter, vider = U.vider, icone = U.icone;
    var ONGLETS = ["enseignements", "emploi-du-temps", "ressources", "cours-en-ligne"];
    var decalageSemaine = 0;

    /* ---------- Données de l'année ---------- */
    function annee() { return D.annees[ECampus.annee()]; }
    function enseignements() {
        return annee().enseignements.map(function (e, i) {
            var f = D.academie.fiches[i], dernier = D.academie.derniers[ECampus.annee()][i];
            return Object.assign({ index: i, ens: D.enseignants[i], pct: Math.round(e.realise / e.prevu * 100), dernier: dernier }, f, e);
        });
    }
    function ressources() { return D.academie.ressources[ECampus.annee()]; }
    function niveauGroupe() { return ECampus.niveau() + " · Groupe A"; }
    function urlTextBook() { return racine.getAttribute("data-url-ETextBook") || "#"; }

    /* ---------- Onglets et navigation par ancre ---------- */
    function afficher(cible) {
        var detail = /^detail-(\d)$/.exec(cible);
        var enDetail = !!detail;
        var onglet = ONGLETS.indexOf(cible) !== -1 ? cible : "enseignements";

        document.getElementById("barreOnglets").hidden = enDetail;
        document.getElementById("panneau-detail").hidden = !enDetail;
        ONGLETS.forEach(function (o) {
            var actif = !enDetail && o === onglet;
            document.getElementById("panneau-" + o).hidden = !actif;
            var t = document.getElementById("tab-" + o);
            t.setAttribute("aria-selected", actif ? "true" : "false");
            t.tabIndex = actif ? 0 : -1;
        });
        if (enDetail) rendreDetail(+detail[1]);
    }
    function cibleCourante() { return (location.hash || "#enseignements").slice(1); }

    function initOnglets() {
        var boutons = Array.prototype.slice.call(document.querySelectorAll("[data-onglet]"));
        boutons.forEach(function (b, i) {
            b.addEventListener("click", function () { location.hash = b.getAttribute("data-onglet"); });
            b.addEventListener("keydown", function (e) {
                var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? boutons.length - 1 : -1;
                if (n === -1) return;
                e.preventDefault();
                var cible = boutons[(n + boutons.length) % boutons.length];
                cible.focus(); location.hash = cible.getAttribute("data-onglet");
            });
        });
        window.addEventListener("hashchange", function () { afficher(cibleCourante()); });
    }

    /* ---------- A. Mes enseignements ---------- */
    function carteEnseignement(e) {
        var col = el("div", "col-12 col-md-6 col-xl-6");
        var carte = el("article", "card-e course");
        carte.style.borderTopColor = e.couleur;
        var lien = el("a", "btn btn-primary btn-sm", "Voir les détails");
        lien.href = "#detail-" + e.index;
        lien.setAttribute("aria-label", "Voir les détails : " + e.nom);
        ajouter(carte,
            ajouter(el("div", "course__top"), el("span", "pill bg-slate", e.code), el("span", "text-muted small", niveauGroupe())),
            el("h3", "course__title", e.nom),
            ajouter(el("div", "course__teacher"), U.avatar(e.ens.nom, e.couleur), el("span", "", e.ens.nom)),
            el("p", "course__desc", e.description),
            ajouter(el("div", "course__hours"), el("span", "", e.realise + " h réalisées sur " + e.prevu + " h"), el("strong", "", e.pct + " %")),
            U.progression(e.pct, e.couleur),
            ajouter(el("div", "course__foot"), lien));
        col.appendChild(carte);
        return col;
    }
    function rendreEnseignements() {
        var cont = vider(document.getElementById("listeEnseignements"));
        var q = document.getElementById("rechercheEns").value.trim().toLowerCase();
        var liste = enseignements().filter(function (e) {
            return !q || (e.nom + " " + e.code + " " + e.ens.nom).toLowerCase().indexOf(q) !== -1;
        });
        if (!liste.length) { var c = el("div", "col-12"); c.appendChild(U.etatVide("Aucun enseignement ne correspond à votre recherche.")); return cont.appendChild(c); }
        liste.forEach(function (e) { cont.appendChild(carteEnseignement(e)); });
    }

    /* ---------- B. Détail d'un enseignement ---------- */
    function bloc(titre) { var s = el("section", "card-e mb-3"); s.appendChild(el("h3", "card-e__title", titre)); return s; }
    function rendreDetail(i) {
        var cont = vider(document.getElementById("panneau-detail"));
        var e = enseignements()[i];
        if (!e) { cont.appendChild(U.etatVide("Enseignement introuvable.")); return; }

        var retour = el("a", "btn btn-outline-secondary btn-sm mb-3", "← Retour aux enseignements");
        retour.href = "#enseignements";
        var entete = el("header", "detail-head");
        entete.style.background = "linear-gradient(120deg, " + e.couleur + ", #0f172a)";
        ajouter(entete, el("p", "detail-head__meta", e.code + " · Année " + ECampus.annee()), el("h2", "", e.nom), el("p", "mb-0", e.description));

        var pres = bloc("Présentation et objectifs");
        var obj = el("ul", "list-check");
        e.objectifs.forEach(function (o) { obj.appendChild(ajouter(el("li"), icone("bi-check2-circle"), document.createTextNode(" " + o))); });
        ajouter(pres, el("p", "", e.description), obj,
            ajouter(el("div", "course__hours"), el("span", "", "Volume prévu : " + e.prevu + " h · Volume réalisé : " + e.realise + " h"), el("strong", "", e.pct + " %")),
            U.progression(e.pct, e.couleur));

        var res = bloc("Ressources disponibles");
        var docs = ressources().filter(function (r) { return r.ens === i; });
        if (!docs.length) res.appendChild(U.etatVide("Aucune ressource pour cet enseignement."));
        docs.forEach(function (r) { res.appendChild(ligneRessource(r, true)); });

        var hist = bloc("Historique des séances");
        var lienCahier = el("a", "btn btn-outline-primary btn-sm", "Ouvrir le cahier de texte");
        lienCahier.href = urlTextBook() + "#cahier-" + i;
        ajouter(hist,
            el("p", "mb-1", "Dernier chapitre étudié : " + e.dernier.chapitre),
            el("p", "text-muted", U.formaterDate(e.dernier.date)), lienCahier);

        var resp = bloc("Enseignant responsable");
        var mail = el("a", "", e.ens.email); mail.href = "mailto:" + e.ens.email;
        ajouter(resp, ajouter(el("div", "teacher-card"), U.avatar(e.ens.nom, e.couleur),
            ajouter(el("div", ""), el("strong", "d-block", e.ens.nom), el("span", "d-block text-muted", e.departement), mail)));

        var grille = el("div", "row g-3");
        ajouter(grille, ajouter(el("div", "col-12 col-lg-7"), pres, res), ajouter(el("div", "col-12 col-lg-5"), hist, resp));
        ajouter(cont, retour, entete, grille);
        cont.setAttribute("tabindex", "-1");
        titreFocus(cont);
    }
    function titreFocus(cont) { var h = cont.querySelector("h2"); if (h) { h.tabIndex = -1; h.focus(); } }

    /* ---------- C. Emploi du temps hebdomadaire ---------- */
    function lundiReference() {
        var d = new Date(); d.setHours(0, 0, 0, 0);
        var j = d.getDay();                       // le dimanche, on affiche la semaine suivante
        d.setDate(d.getDate() + (j === 0 ? 1 : 1 - j));
        return d;
    }
    function nomJour(d) { var s = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "short" }); return s.charAt(0).toUpperCase() + s.slice(1); }

    function rendreEdt() {
        var debut = lundiReference(); debut.setDate(debut.getDate() + decalageSemaine * 7);
        var fin = new Date(debut); fin.setDate(fin.getDate() + 5);
        var estReference = decalageSemaine === 0, archive = ECampus.estArchive();
        document.getElementById("titreSemaine").textContent = "Semaine du " + debut.toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) +
            " au " + fin.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

        var alertes = vider(document.getElementById("alertesEdt"));
        if (archive) alertes.appendChild(ajouter(el("div", "alert-info-e"), icone("bi-archive"), el("span", "", "Programmation archivée, disponible uniquement en consultation.")));
        else if (estReference) alertes.appendChild(ajouter(el("div", "alert-warn-e", ""), icone("bi-exclamation-triangle"),
            el("span", "", "Changement de salle : le cours de Développement Web se déroule en B14 au lieu de B12.")));

        var grille = vider(document.getElementById("grilleEdt"));
        var aujourdhui = new Date().toDateString();
        for (var j = 1; j <= 6; j++) {
            var date = new Date(debut); date.setDate(debut.getDate() + j - 1);
            var colonne = el("section", "day" + (date.toDateString() === aujourdhui ? " is-today" : ""));
            colonne.setAttribute("aria-label", nomJour(date));
            var tete = el("h3", "day__title", nomJour(date));
            if (date.toDateString() === aujourdhui) tete.appendChild(el("span", "pill pill-blue ms-2", "Aujourd'hui"));
            colonne.appendChild(tete);
            var cours = D.horaire.filter(function (c) { return c.jour === j; });
            if (!cours.length) colonne.appendChild(el("p", "empty-line", "Aucun cours"));
            cours.forEach(function (c) {
                var f = D.academie.fiches[c.ens];
                var changee = !archive && estReference && j === 1 && c.ens === 0;
                var salle = changee ? "Salle B14 (au lieu de B12)" : "Salle " + c.salle;
                var item = el("div", "lesson"); item.style.borderLeftColor = f.couleur;
                ajouter(item, el("span", "lesson__time", c.debut + " – " + c.fin),
                    el("strong", "", annee().enseignements[c.ens].nom),
                    el("small", "", D.enseignants[c.ens].nom),
                    el("small", changee ? "text-danger fw-semibold" : "", salle));
                if (changee) item.appendChild(el("span", "pill bg-amber", "Salle modifiée"));
                colonne.appendChild(item);
            });
            grille.appendChild(colonne);
        }
    }

    /* ---------- D. Ressources ---------- */
    var ICONES = { PDF: "bi-file-earmark-pdf", DOCX: "bi-file-earmark-word", PPTX: "bi-file-earmark-ppt" };
    function ligneRessource(r, compact) {
        var ligne = el("article", "row-item");
        var b = el("button", "btn btn-icon btn-sm"); b.type = "button";
        b.setAttribute("aria-label", "Télécharger l'exemple : " + r.titre);
        b.appendChild(icone("bi-download"));
        b.addEventListener("click", function () { U.telechargerDemo(r.titre, annee().enseignements[r.ens].nom); });
        var sous = (compact ? "" : annee().enseignements[r.ens].nom + " · " + D.enseignants[r.ens].nom + " · ") + U.formaterDate(r.date);
        return ajouter(ligne, icone(ICONES[r.format] || "bi-file-earmark", "file-icon"),
            ajouter(el("div", "row-item__body"), el("h4", "row-item__title", r.titre), el("small", "text-muted", sous)),
            ECampus.preferences().nouveautes && ECampus.estNouveau(r.date) ? el("span", "pill bg-teal", "Nouveau") : null,
            el("span", "pill bg-slate", r.format), b);
    }
    function remplirFiltreEns() {
        var s = document.getElementById("filtreEns"), v = s.value;
        vider(s);
        var tous = el("option", "", "Tous les enseignements"); tous.value = ""; s.appendChild(tous);
        annee().enseignements.forEach(function (e, i) { var o = el("option", "", e.nom); o.value = String(i); s.appendChild(o); });
        s.value = v;
    }
    function rendreRessources() {
        var cont = vider(document.getElementById("listeRessources"));
        var q = document.getElementById("rechTitre").value.trim().toLowerCase();
        var ens = document.getElementById("filtreEns").value, fmt = document.getElementById("filtreFormat").value;
        var liste = ressources().filter(function (r) {
            return (!q || r.titre.toLowerCase().indexOf(q) !== -1) && (ens === "" || String(r.ens) === ens) && (!fmt || r.format === fmt);
        });
        if (!liste.length) return cont.appendChild(U.etatVide("Aucune ressource ne correspond à vos critères."));
        liste.forEach(function (r) { cont.appendChild(ligneRessource(r, false)); });
    }

    /* ---------- E. Cours en ligne ---------- */
    function rendreCours() {
        var cont = vider(document.getElementById("listeCours"));
        enseignements().forEach(function (e) {
            var col = el("div", "col-12 col-md-6");
            var a = el("a", "btn btn-outline-primary btn-sm", "Accéder à l'espace"); a.href = "#detail-" + e.index;
            a.setAttribute("aria-label", "Accéder à l'espace : " + e.nom);
            var carte = el("article", "card-e course"); carte.style.borderTopColor = e.couleur;
            ajouter(carte, ajouter(el("div", "course__top"), el("span", "pill bg-slate", e.code), icone("bi-laptop", "text-muted")),
                el("h3", "course__title", e.nom),
                ajouter(el("div", "course__teacher"), U.avatar(e.ens.nom, e.couleur), el("span", "", e.ens.nom)),
                el("p", "course__desc", e.description),
                ajouter(el("div", "course__hours"), el("span", "", "Progression"), el("strong", "", e.pct + " %")),
                U.progression(e.pct, e.couleur), ajouter(el("div", "course__foot"), a));
            col.appendChild(carte); cont.appendChild(col);
        });
    }

    /* ---------- Initialisation ---------- */
    function toutRendre() {
        remplirFiltreEns(); rendreEnseignements(); rendreEdt(); rendreRessources(); rendreCours();
        afficher(cibleCourante());
    }
    function init() {
        initOnglets();
        document.getElementById("rechercheEns").addEventListener("input", rendreEnseignements);
        ["rechTitre", "filtreEns", "filtreFormat"].forEach(function (id) {
            var c = document.getElementById(id); c.addEventListener("input", rendreRessources); c.addEventListener("change", rendreRessources);
        });
        document.getElementById("semainePrec").addEventListener("click", function () { decalageSemaine--; rendreEdt(); });
        document.getElementById("semaineSuiv").addEventListener("click", function () { decalageSemaine++; rendreEdt(); });
        document.getElementById("semaineRef").addEventListener("click", function () { decalageSemaine = 0; rendreEdt(); });
        toutRendre();
    }
    document.addEventListener("DOMContentLoaded", init);
    ECampus.surChangement(function () { decalageSemaine = 0; toutRendre(); });
})();
