/* e-Campus · Module e-Présence */
(function () {
    "use strict";

    var D = window.ECampusData, U = window.ECampusUi;
    var racine = document.getElementById("presence");
    if (!D || !U || !racine) return;

    var el = U.el, ajouter = U.ajouter, vider = U.vider, icone = U.icone;
    var ONGLETS = ["vue-ensemble", "historique", "par-enseignement", "reclamations"];
    var CLASSES_STATUT = { "Présent": "bg-teal", "Absent": "bg-red", "En retard": "bg-orange",
                           "En attente": "bg-amber", "En cours de traitement": "pill-blue", "Acceptée": "bg-teal", "Rejetée": "bg-red" };
    var declencheur = null;

    /* ---------- Données ---------- */
    function annee() { return D.annees[ECampus.annee()]; }
    function nomEns(i) { return annee().enseignements[i].nom; }
    function seances() { return D.presence.seances[ECampus.annee()]; }
    function locales() { return U.lireJson(ECampus.cle("reclamations"), []); }
    function reclamations() {
        return locales().concat(D.presence.reclamations[ECampus.annee()] || []).sort(function (a, b) { return a.creeLe < b.creeLe ? 1 : -1; });
    }
    function pill(texte) { return el("span", "pill " + (CLASSES_STATUT[texte] || "bg-slate"), texte); }
    function mois(isoDate) { var s = new Date(isoDate.slice(0, 7) + "-15T12:00:00").toLocaleDateString("fr-FR", { month: "long", year: "numeric" }); return s.charAt(0).toUpperCase() + s.slice(1); }

    /* ---------- Onglets ---------- */
    function afficher(cible) {
        var onglet = ONGLETS.indexOf(cible) !== -1 ? cible : "vue-ensemble";
        ONGLETS.forEach(function (o) {
            var actif = o === onglet;
            document.getElementById("panneau-" + o).hidden = !actif;
            var t = document.getElementById("tab-" + o);
            t.setAttribute("aria-selected", actif ? "true" : "false"); t.tabIndex = actif ? 0 : -1;
        });
        document.getElementById("filtresPresence").hidden = !(onglet === "historique" || onglet === "par-enseignement");
    }
    function cibleCourante() { return (location.hash || "#vue-ensemble").slice(1); }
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

    /* ---------- A. Vue d'ensemble ---------- */
    function compter(liste) {
        return { total: liste.length, presents: liste.filter(function (s) { return s.statut === "Présent"; }).length,
                 absences: liste.filter(function (s) { return s.statut === "Absent"; }).length, retards: liste.filter(function (s) { return s.statut === "En retard"; }).length };
    }
    function carteStat(classe, nomIcone, valeur, libelle) {
        var a = el("div", "stat stat--static");
        ajouter(a, ajouter(el("span", "stat__icon " + classe), icone(nomIcone)),
            ajouter(el("span", "stat__body"), el("strong", "stat__value", String(valeur)), el("span", "stat__label", libelle)));
        return ajouter(el("div", "col-6 col-lg-3"), a);
    }
    var SVG = "http://www.w3.org/2000/svg";
    function segment(pct, decalage, couleur) {
        var c = document.createElementNS(SVG, "circle");
        c.setAttribute("cx", "18"); c.setAttribute("cy", "18"); c.setAttribute("r", "15.9155"); c.setAttribute("fill", "none");
        c.setAttribute("stroke", couleur); c.setAttribute("stroke-width", "4");
        c.setAttribute("stroke-dasharray", pct + " " + (100 - pct)); c.setAttribute("stroke-dashoffset", String(25 - decalage));
        return c;
    }
    function rendreVueEnsemble() {
        var c = compter(seances());
        var cont = vider(document.getElementById("statsPresence"));
        ajouter(cont, carteStat("ind-ens", "bi-calendar3", c.total, "Séances enregistrées"), carteStat("ind-pres", "bi-check-circle", c.presents, "Présences"),
            carteStat("ind-abs", "bi-x-circle", c.absences, "Absences"), carteStat("ind-trav", "bi-clock-history", c.retards, "Retards"));

        // Taux global = séances moins absences (un retard compte comme présent)
        var taux = Math.round((c.total - c.absences) / c.total * 100);
        var pPres = c.presents / c.total * 100, pRet = c.retards / c.total * 100, pAbs = c.absences / c.total * 100;
        var description = "Taux global de présence : " + taux + " %. " + c.absences + " absence" + (c.absences > 1 ? "s" : "") + " et " + c.retards + " retard" + (c.retards > 1 ? "s" : "") + " sur " + c.total + " séances.";

        var svg = document.createElementNS(SVG, "svg");
        svg.setAttribute("viewBox", "0 0 36 36"); svg.setAttribute("class", "donut"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", description);
        svg.appendChild(segment(100, 0, "#e2e8f0"));
        svg.appendChild(segment(pPres, 0, "#14b8a6"));
        svg.appendChild(segment(pRet, pPres, "#f97316"));
        svg.appendChild(segment(pAbs, pPres + pRet, "#ef4444"));
        var texte = document.createElementNS(SVG, "text");
        texte.setAttribute("x", "18"); texte.setAttribute("y", "19.5"); texte.setAttribute("text-anchor", "middle"); texte.setAttribute("class", "donut__value"); texte.textContent = taux + " %";
        svg.appendChild(texte);

        var legende = el("ul", "donut__legend");
        [["#14b8a6", "Présent", c.presents], ["#f97316", "En retard", c.retards], ["#ef4444", "Absent", c.absences]].forEach(function (l) {
            var puce = el("span", "dot"); puce.style.background = l[0]; puce.setAttribute("aria-hidden", "true");
            legende.appendChild(ajouter(el("li"), puce, document.createTextNode(" " + l[1] + " : " + l[2])));
        });
        ajouter(vider(document.getElementById("graphique")), svg, ajouter(el("div", ""), el("p", "mb-2 fw-semibold", description), legende));
    }

    /* ---------- Filtres communs ---------- */
    function remplirFiltres() {
        var e = document.getElementById("filtreEns"), v = e.value;
        vider(e);
        var tous = el("option", "", "Tous les enseignements"); tous.value = ""; e.appendChild(tous);
        annee().enseignements.forEach(function (x, i) { var o = el("option", "", x.nom); o.value = String(i); e.appendChild(o); });
        e.value = v;

        var p = document.getElementById("filtrePeriode"), pv = p.value;
        vider(p);
        var toute = el("option", "", "Toute l'année"); toute.value = ""; p.appendChild(toute);
        var vus = {};
        seances().slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).forEach(function (s) {
            var m = s.date.slice(0, 7);
            if (!vus[m]) { vus[m] = true; var o = el("option", "", mois(s.date)); o.value = m; p.appendChild(o); }
        });
        p.value = pv;
    }
    function filtrees() {
        var ens = document.getElementById("filtreEns").value, per = document.getElementById("filtrePeriode").value;
        return seances().filter(function (s) { return (ens === "" || String(s.ens) === ens) && (!per || s.date.slice(0, 7) === per); });
    }
    function ligneVide(corps, colonnes, texte) { var td = el("td", "text-center text-muted py-4", texte); td.colSpan = colonnes; corps.appendChild(ajouter(el("tr"), td)); }

    /* ---------- B. Historique / C. Par enseignement ---------- */
    function rendreHistorique() {
        var corps = vider(document.getElementById("corpsHistorique")), liste = filtrees();
        if (!liste.length) return ligneVide(corps, 5, "Aucune séance ne correspond à vos filtres.");
        liste.forEach(function (s) {
            corps.appendChild(ajouter(el("tr"), el("td", "", U.formaterDate(s.date)), el("td", "", nomEns(s.ens)), el("td", "", D.enseignants[s.ens].nom),
                ajouter(el("td"), pill(s.statut)), el("td", "text-muted", s.observation || "—")));
        });
    }
    function rendreSynthese() {
        var corps = vider(document.getElementById("corpsSynthese")), liste = filtrees(), vide = true;
        annee().enseignements.forEach(function (e, i) {
            var c = compter(liste.filter(function (s) { return s.ens === i; }));
            if (!c.total) return;
            vide = false;
            corps.appendChild(ajouter(el("tr"), el("td", "", e.nom), el("td", "text-end", String(c.total)), el("td", "text-end", String(c.absences)), el("td", "text-end", String(c.retards))));
        });
        if (vide) ligneVide(corps, 4, "Aucune séance ne correspond à vos filtres.");
    }

    /* ---------- D. Réclamations ---------- */
    function rendreReclamations() {
        var corps = vider(document.getElementById("corpsReclamations")), liste = reclamations();
        if (!liste.length) return ligneVide(corps, 6, "Vous n'avez fait aucune réclamation pour cette année.");
        liste.forEach(function (r) {
            var motif = el("td", "motif-cell", r.motif);
            if (r.demo) motif.appendChild(el("small", "d-block text-muted", "Exemple de démonstration"));
            corps.appendChild(ajouter(el("tr"), el("td", "", U.formaterDate(r.date)), el("td", "", nomEns(r.ens)), motif,
                el("td", "", r.fichier || "—"), el("td", "", U.formaterDate(r.creeLe)), ajouter(el("td"), pill(r.statut))));
        });
    }

    /* ---------- Formulaire de réclamation ---------- */
    var champs = { ens: "recEns", date: "recDate", motif: "recMotif", fichier: "recFichier" };
    function erreur(nom, message) {
        var id = champs[nom], zone = document.getElementById("erreur" + id.slice(3));
        document.getElementById(id).setAttribute("aria-invalid", message ? "true" : "false");
        zone.hidden = !message; zone.textContent = message || "";
        return !message;
    }
    function bornesAnnee() {
        var d = ECampus.annee().split("-");
        return { debut: d[0] + "-09-01", fin: d[1] + "-08-31" };
    }
    function aujourdhui() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
    function valider() {
        var ens = document.getElementById("recEns").value, date = document.getElementById("recDate").value;
        var motif = document.getElementById("recMotif").value.trim(), fichier = document.getElementById("recFichier").files[0];
        var b = bornesAnnee(), ok = true;
        ok = erreur("ens", ens === "" ? "Choisissez l'enseignement concerné." : "") && ok;
        var msgDate = !date ? "Indiquez la date de la séance." : (date < b.debut || date > b.fin) ? "La date doit appartenir à l'année " + ECampus.annee() + "." : date > aujourdhui() ? "La date ne peut pas être dans le futur." : "";
        ok = erreur("date", msgDate) && ok;
        ok = erreur("motif", !motif ? "Le motif est obligatoire." : motif.length < 20 ? "Détaillez davantage le motif (20 caractères minimum, " + motif.length + " saisis)." : "") && ok;
        ok = erreur("fichier", fichier && !/\.(pdf|png|jpe?g)$/i.test(fichier.name) ? "Format non accepté : PDF, PNG, JPG ou JPEG uniquement." : "") && ok;
        if (!ok) { var premier = document.querySelector("#formReclamation [aria-invalid='true']"); if (premier) premier.focus(); }
        return ok;
    }
    function ouvrirFormulaire(bouton) {
        if (ECampus.estArchive()) return;
        declencheur = bouton;
        document.getElementById("formReclamation").reset();
        Object.keys(champs).forEach(function (k) { erreur(k, ""); });
        var s = document.getElementById("recEns"); vider(s);
        var o0 = el("option", "", "Sélectionnez un enseignement"); o0.value = ""; s.appendChild(o0);
        annee().enseignements.forEach(function (e, i) { var o = el("option", "", e.nom); o.value = String(i); s.appendChild(o); });
        var b = bornesAnnee(), champDate = document.getElementById("recDate"); champDate.min = b.debut; champDate.max = aujourdhui() < b.fin ? aujourdhui() : b.fin;
        bootstrap.Modal.getOrCreateInstance(document.getElementById("modalReclamation")).show();
    }
    function envoyer(e) {
        e.preventDefault();
        if (!valider()) return;
        var fichier = document.getElementById("recFichier").files[0];
        var liste = locales();
        liste.push({ id: "rec-" + Date.now(), ens: +document.getElementById("recEns").value, date: document.getElementById("recDate").value,
                     motif: document.getElementById("recMotif").value.trim(), fichier: fichier ? fichier.name : "", statut: "En attente", creeLe: aujourdhui() });
        U.ecrireJson(ECampus.cle("reclamations"), liste);   // seul le nom du fichier est conservé
        bootstrap.Modal.getOrCreateInstance(document.getElementById("modalReclamation")).hide();
        rendreReclamations();
        var conf = document.getElementById("confirmation");
        conf.hidden = false;
        conf.textContent = "Votre réclamation a bien été enregistrée localement avec le statut « En attente ». Elle n'est pas transmise à l'administration.";
        location.hash = "reclamations";
    }
    function majBoutonsReclamation() {
        document.querySelectorAll("[data-ouvrir-reclamation]").forEach(function (b) {
            b.disabled = ECampus.estArchive();
            b.title = ECampus.estArchive() ? "Année archivée : consultation uniquement" : "";
        });
    }

    /* ---------- Initialisation ---------- */
    function toutRendre() {
        remplirFiltres(); rendreVueEnsemble(); rendreHistorique(); rendreSynthese(); rendreReclamations(); majBoutonsReclamation();
        document.getElementById("confirmation").hidden = true;
        afficher(cibleCourante());
    }
    function init() {
        initOnglets();
        ["filtreEns", "filtrePeriode"].forEach(function (id) {
            document.getElementById(id).addEventListener("change", function () { rendreHistorique(); rendreSynthese(); });
        });
        document.querySelectorAll("[data-ouvrir-reclamation]").forEach(function (b) { b.addEventListener("click", function () { ouvrirFormulaire(b); }); });
        document.getElementById("formReclamation").addEventListener("submit", envoyer);
        document.getElementById("modalReclamation").addEventListener("hidden.bs.modal", function () { if (declencheur) declencheur.focus(); });
        toutRendre();
    }
    document.addEventListener("DOMContentLoaded", init);
    ECampus.surChangement(toutRendre);
})();
