/* e-Campus · Module e-Babillard */
(function () {
    "use strict";

    var D = window.ECampusData, U = window.ECampusUi;
    var racine = document.getElementById("babillard");
    if (!D || !U || !racine) return;

    var el = U.el, ajouter = U.ajouter, vider = U.vider, icone = U.icone;
    var ONGLETS = ["annonces", "documents", "evenements"];
    var CATEGORIES = { "Scolarité": "bg-blue", "Événements": "bg-teal", "Vie du campus": "bg-violet", "Documents": "bg-amber" };
    var ICONES = { PDF: "bi-file-earmark-pdf", DOCX: "bi-file-earmark-word", PPTX: "bi-file-earmark-ppt" };
    var seulementFavoris = false, declencheur = null;

    /* ---------- Données ---------- */
    function publications() { return D.babillard.publications[ECampus.annee()] || []; }
    function favoris() { return U.lireJson(ECampus.cle("favoris"), []); }
    function estFavori(id) { return favoris().indexOf(id) !== -1; }
    function basculerFavori(id) {
        var f = favoris(), i = f.indexOf(id);
        if (i === -1) f.push(id); else f.splice(i, 1);
        U.ecrireJson(ECampus.cle("favoris"), f);
    }
    // Applique recherche, catégorie et favoris
    function filtrees() {
        var q = document.getElementById("rechBabillard").value.trim().toLowerCase();
        var cat = document.getElementById("filtreCategorie").value, fav = favoris();
        return publications().filter(function (p) {
            var texte = (p.titre + " " + p.resume + " " + p.description + " " + p.auteur).toLowerCase();
            return (!q || texte.indexOf(q) !== -1) && (!cat || p.categorie === cat) && (!seulementFavoris || fav.indexOf(p.id) !== -1);
        });
    }
    function pillCategorie(c) { return el("span", "pill " + (CATEGORIES[c] || "bg-blue"), c); }
    function videMessage(defaut) {
        return U.etatVide(seulementFavoris ? "Vous n'avez aucun favori correspondant à ces critères." : defaut);
    }
    function telecharger(p) { U.telechargerDemo(p.piece.nom + " (" + p.piece.format + ")", p.titre + " — " + p.auteur); }

    /* ---------- Onglets + ouverture directe d'une annonce (#annonce-b1) ---------- */
    function afficher(cible) {
        var direct = /^annonce-(.+)$/.exec(cible);
        var onglet = direct ? "annonces" : (ONGLETS.indexOf(cible) !== -1 ? cible : "annonces");
        ONGLETS.forEach(function (o) {
            var actif = o === onglet;
            document.getElementById("panneau-" + o).hidden = !actif;
            var t = document.getElementById("tab-" + o);
            t.setAttribute("aria-selected", actif ? "true" : "false"); t.tabIndex = actif ? 0 : -1;
        });
        if (direct) {
            var p = publications().filter(function (x) { return x.id === direct[1]; })[0];
            if (p) ouvrirDetail(p, null);
        }
    }
    function cibleCourante() { return (location.hash || "#annonces").slice(1); }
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

    /* ---------- Annonces ---------- */
    function boutonFavori(p) {
        var b = el("button", "btn btn-icon btn-fav"); b.type = "button";
        var actif = estFavori(p.id);
        b.setAttribute("aria-pressed", actif ? "true" : "false");
        b.setAttribute("aria-label", "Favori : " + p.titre);
        b.appendChild(icone(actif ? "bi-star-fill" : "bi-star"));
        b.addEventListener("click", function () { basculerFavori(p.id); rendreTout(); });
        return b;
    }
    function carteAnnonce(p) {
        var consulter = el("button", "btn btn-primary btn-sm", "Consulter"); consulter.type = "button";
        consulter.setAttribute("aria-label", "Consulter l'annonce : " + p.titre);
        consulter.addEventListener("click", function () { ouvrirDetail(p, consulter); });
        var carte = el("article", "card-e notice");
        ajouter(carte,
            ajouter(el("div", "notice__top"), pillCategorie(p.categorie), boutonFavori(p)),
            el("h3", "notice__title", p.titre),
            el("p", "text-muted small mb-2", p.auteur + " · " + U.formaterDate(p.date) + " · Année " + ECampus.annee()),
            el("p", "notice__desc", p.resume),
            ajouter(el("div", "notice__meta"),
                ajouter(el("span", ""), icone("bi-people"), document.createTextNode(" " + p.audience + " : " + p.public)),
                p.piece ? ajouter(el("span", ""), icone("bi-paperclip"), document.createTextNode(" Pièce jointe : " + p.piece.format)) : null),
            ajouter(el("div", "course__foot"), consulter));
        return ajouter(el("div", "col-12 col-lg-6"), carte);
    }
    function rendreAnnonces() {
        var cont = vider(document.getElementById("listeAnnonces")), liste = filtrees().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
        if (!liste.length) return cont.appendChild(ajouter(el("div", "col-12"), videMessage("Aucune annonce ne correspond à votre recherche.")));
        liste.forEach(function (p) { cont.appendChild(carteAnnonce(p)); });
    }

    /* ---------- Détail dans une fenêtre modale ---------- */
    function ouvrirDetail(p, bouton) {
        declencheur = bouton;
        document.getElementById("modalAnnonceTitre").textContent = p.titre;
        ajouter(vider(document.getElementById("modalAnnonceCorps")),
            ajouter(el("p", "mb-2"), pillCategorie(p.categorie)),
            el("p", "text-muted mb-3", p.auteur + " · " + U.formaterDate(p.date) + " · Année " + ECampus.annee()),
            el("p", "", p.description),
            p.evenement ? el("p", "", "Date : " + U.formaterDate(p.evenement.date) + " · " + p.evenement.horaire + " · " + p.evenement.lieu) : null,
            el("p", "mb-0", "Public concerné : " + p.audience + " (" + p.public + ")"));
        var pied = vider(document.getElementById("modalAnnoncePied"));
        if (p.piece) {
            var dl = el("button", "btn btn-primary", "Télécharger la pièce jointe (" + p.piece.format + ")"); dl.type = "button";
            dl.addEventListener("click", function () { telecharger(p); });
            pied.appendChild(dl);
        }
        var fermer = el("button", "btn btn-outline-secondary", "Fermer"); fermer.type = "button"; fermer.setAttribute("data-bs-dismiss", "modal");
        pied.appendChild(fermer);
        bootstrap.Modal.getOrCreateInstance(document.getElementById("modalAnnonce")).show();
    }

    /* ---------- Documents partagés (publications avec pièce jointe) ---------- */
    function rendreDocuments() {
        var cont = vider(document.getElementById("listeDocuments"));
        var liste = filtrees().filter(function (p) { return p.piece; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
        if (!liste.length) return cont.appendChild(videMessage("Aucun document ne correspond à votre recherche."));
        liste.forEach(function (p) {
            var dl = el("button", "btn btn-icon btn-sm"); dl.type = "button";
            dl.setAttribute("aria-label", "Télécharger l'exemple : " + p.piece.nom); dl.appendChild(icone("bi-download"));
            dl.addEventListener("click", function () { telecharger(p); });
            cont.appendChild(ajouter(el("article", "row-item"), icone(ICONES[p.piece.format] || "bi-file-earmark", "file-icon"),
                ajouter(el("div", "row-item__body"), el("h4", "row-item__title", p.piece.nom),
                    el("small", "text-muted", p.auteur + " · " + U.formaterDate(p.date)), ajouter(el("span", "mt-1"), pillCategorie(p.categorie))),
                el("span", "pill bg-slate", p.piece.format), boutonFavori(p), dl));
        });
    }

    /* ---------- Événements ---------- */
    function rendreEvenements() {
        var cont = vider(document.getElementById("listeEvenements"));
        var liste = filtrees().filter(function (p) { return p.type === "evenement"; }).sort(function (a, b) { return a.evenement.date < b.evenement.date ? -1 : 1; });
        if (!liste.length) return cont.appendChild(ajouter(el("div", "col-12"), videMessage("Aucun événement ne correspond à votre recherche.")));
        liste.forEach(function (p) {
            var d = new Date(p.evenement.date + "T12:00:00");
            var date = ajouter(el("div", "event__date"), el("strong", "", String(d.getDate())), el("span", "", d.toLocaleDateString("fr-FR", { month: "short" }).replace(".", "")));
            var voir = el("button", "btn btn-outline-primary btn-sm", "Consulter"); voir.type = "button";
            voir.setAttribute("aria-label", "Consulter l'événement : " + p.titre);
            voir.addEventListener("click", function () { ouvrirDetail(p, voir); });
            var carte = ajouter(el("article", "card-e event"), date,
                ajouter(el("div", "event__body"), el("h3", "notice__title", p.titre),
                    el("p", "mb-1", U.formaterDate(p.evenement.date) + " · " + p.evenement.horaire),
                    ajouter(el("p", "mb-1"), icone("bi-geo-alt"), document.createTextNode(" " + p.evenement.lieu)),
                    el("p", "notice__desc", p.description),
                    el("small", "text-muted d-block mb-2", "Organisé par : " + p.auteur + " · Public : " + p.public), voir),
                boutonFavori(p));
            cont.appendChild(ajouter(el("div", "col-12 col-lg-6"), carte));
        });
    }

    /* ---------- Initialisation ---------- */
    function rendreTout() { rendreAnnonces(); rendreDocuments(); rendreEvenements(); }
    function majBoutonFavoris() {
        var b = document.getElementById("boutonFavoris");
        b.setAttribute("aria-pressed", seulementFavoris ? "true" : "false");
        b.classList.toggle("active", seulementFavoris);
        vider(b); b.appendChild(icone(seulementFavoris ? "bi-star-fill" : "bi-star")); b.appendChild(document.createTextNode(" Mes favoris"));
    }
    function init() {
        initOnglets();
        document.getElementById("rechBabillard").addEventListener("input", rendreTout);
        document.getElementById("filtreCategorie").addEventListener("change", rendreTout);
        document.getElementById("boutonFavoris").addEventListener("click", function () { seulementFavoris = !seulementFavoris; majBoutonFavoris(); rendreTout(); });
        document.getElementById("modalAnnonce").addEventListener("hidden.bs.modal", function () { if (declencheur) declencheur.focus(); });
        rendreTout(); afficher(cibleCourante());
    }
    document.addEventListener("DOMContentLoaded", init);
    ECampus.surChangement(function () { seulementFavoris = false; majBoutonFavoris(); rendreTout(); afficher(cibleCourante()); });
})();
