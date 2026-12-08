/* e-Campus · Tableau de bord étudiant */
(function () {
    "use strict";

    var D = window.ECampusData;
    var racine = document.getElementById("dashboard");
    if (!D || !racine) return;

    var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
    var CATEGORIES = { "Scolarité": "bg-blue", "Événements": "bg-teal", "Vie du campus": "bg-violet", "Documents": "bg-amber" };
    var ICONES = { PDF: "bi-file-earmark-pdf", DOCX: "bi-file-earmark-word", PPTX: "bi-file-earmark-ppt" };

    /* ---------- Outils ---------- */
    function el(tag, classe, texte) {
        var e = document.createElement(tag);
        if (classe) e.className = classe;
        if (texte !== undefined) e.textContent = texte;
        return e;
    }
    function ajouter(parent) {
        for (var i = 1; i < arguments.length; i++) if (arguments[i]) parent.appendChild(arguments[i]);
        return parent;
    }
    function vider(e) { while (e.firstChild) e.removeChild(e.firstChild); return e; }
    function url(page) { return racine.getAttribute("data-url-" + page) || "#"; }
    function formaterDate(iso) {
        var p = iso.slice(0, 10).split("-");
        return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    }
    function lireJson(cle, defaut) {
        try { var v = localStorage.getItem(cle); return v ? JSON.parse(v) : defaut; } catch (e) { return defaut; }
    }
    function ecrireJson(cle, valeur) {
        try { localStorage.setItem(cle, JSON.stringify(valeur)); } catch (e) { /* stockage indisponible */ }
    }
    function etatVide(texte) { return el("p", "empty-line", texte); }
    function donnees() { return D.annees[ECampus.annee()]; }
    function nomEns(i) { return donnees().enseignements[i].nom; }

    /* ---------- Travaux (état local, par année) ---------- */
    function termines() { return lireJson(ECampus.cle("travaux-termines"), []); }
    function rappels() { return lireJson(ECampus.cle("rappels"), {}); }
    function basculerTermine(id) {
        var t = termines(), i = t.indexOf(id);
        if (i === -1) t.push(id); else t.splice(i, 1);
        ecrireJson(ECampus.cle("travaux-termines"), t);
    }
    function travauxAFaire() {
        var t = termines();
        return donnees().travaux.filter(function (x) { return t.indexOf(x.id) === -1; })
            .sort(function (a, b) { return a.limite < b.limite ? -1 : 1; });
    }

    /* ---------- Indicateurs ---------- */
    function carteIndicateur(page, icone, valeur, libelle, detail, lien) {
        var col = el("div", "col-12 col-md-4");
        var a = el("a", "stat");
        a.href = lien;
        ajouter(a,
            ajouter(el("span", "stat__icon " + page), Object.assign(el("i", "bi " + icone), { ariaHidden: "true" })),
            ajouter(el("span", "stat__body"), el("strong", "stat__value", valeur), el("span", "stat__label", libelle), el("small", "stat__detail", detail)),
            el("i", "bi bi-arrow-right stat__go"));
        col.appendChild(a);
        return col;
    }
    function rendreIndicateurs() {
        var cont = vider(document.getElementById("indicateurs"));
        var d = donnees(), p = d.presence;
        var taux = Math.round((p.seances - p.absences) / p.seances * 100);
        var nbTravaux = travauxAFaire().length;
        ajouter(cont,
            carteIndicateur("ind-ens", "bi-mortarboard", String(d.enseignements.length), "Enseignements", "Semestre en cours", url("EAcademie")),
            carteIndicateur("ind-pres", "bi-calendar-check", taux + " %", "Taux de présence", p.seances + " séances enregistrées", url("EPresence")),
            carteIndicateur("ind-trav", "bi-journal-check", String(nbTravaux), "Travaux à faire", nbTravaux ? "Voir mes travaux" : "Tout est terminé", url("ETextBook") + "#travaux"));
    }

    /* ---------- Emploi du temps du jour ---------- */
    function minutes(hhmm) { var p = hhmm.split(":"); return +p[0] * 60 + +p[1]; }
    function ligneCours(c, prochain) {
        var li = el("li", "slot" + (prochain ? " is-next" : ""));
        ajouter(li,
            el("span", "slot__time", c.debut + " – " + c.fin),
            ajouter(el("span", "slot__body"),
                el("strong", "", nomEns(c.ens)),
                el("small", "", D.enseignants[c.ens].nom + " · Salle " + c.salle)),
            prochain ? el("span", "pill pill-blue", "Prochain cours") : null);
        return li;
    }
    function rendreEdt() {
        var cont = vider(document.getElementById("edtJour"));
        var maintenant = new Date(), jour = maintenant.getDay();
        var cours = D.horaire.filter(function (c) { return c.jour === jour; });

        if (!cours.length) {
            // Aucun cours aujourd'hui : on annonce le prochain jour avec cours
            var suivant = null;
            for (var k = 1; k <= 7 && !suivant; k++) {
                var j = (jour + k) % 7;
                var liste = D.horaire.filter(function (c) { return c.jour === j; });
                if (liste.length) suivant = { jour: j, cours: liste[0] };
            }
            cont.appendChild(etatVide("Aucun cours aujourd'hui."));
            if (suivant) cont.appendChild(etatVide("Prochain cours : " + JOURS[suivant.jour] + " à " + suivant.cours.debut + " — " + nomEns(suivant.cours.ens) + "."));
            return;
        }
        var nowMin = maintenant.getHours() * 60 + maintenant.getMinutes();
        var idxProchain = -1;
        cours.forEach(function (c, i) { if (idxProchain === -1 && minutes(c.fin) > nowMin) idxProchain = i; });
        var ul = el("ul", "slots");
        cours.forEach(function (c, i) { ul.appendChild(ligneCours(c, i === idxProchain)); });
        cont.appendChild(ul);
    }

    /* ---------- Annonces + modale ---------- */
    function badgeCategorie(cat) { return el("span", "pill " + (CATEGORIES[cat] || "bg-blue"), cat); }
    function rendreAnnonces() {
        var cont = vider(document.getElementById("annonces"));
        var liste = donnees().annonces.slice(0, 2);
        if (!liste.length) return cont.appendChild(etatVide("Aucune annonce pour cette année."));
        liste.forEach(function (a) {
            var bouton = el("button", "btn btn-sm btn-outline-primary", "Consulter");
            bouton.type = "button";
            bouton.addEventListener("click", function () { ouvrirAnnonce(a, bouton); });
            var item = el("article", "row-item");
            ajouter(item,
                ajouter(el("div", "row-item__body"),
                    badgeCategorie(a.categorie),
                    el("h4", "row-item__title", a.titre),
                    el("small", "text-muted", a.auteur + " · " + formaterDate(a.date))),
                bouton);
            cont.appendChild(item);
        });
    }
    var declencheur = null;
    function ouvrirAnnonce(a, bouton) {
        declencheur = bouton;
        document.getElementById("modalAnnonceTitre").textContent = a.titre;
        var corps = vider(document.getElementById("modalAnnonceCorps"));
        ajouter(corps,
            ajouter(el("p", "mb-2"), badgeCategorie(a.categorie)),
            el("p", "text-muted mb-3", a.auteur + " · " + formaterDate(a.date) + " · Année " + ECampus.annee()),
            el("p", "", a.description),
            el("p", "mb-0", "Public concerné : " + a.public));
        bootstrap.Modal.getOrCreateInstance(document.getElementById("modalAnnonce")).show();
    }
    document.getElementById("modalAnnonce").addEventListener("hidden.bs.modal", function () {
        if (declencheur) declencheur.focus(); // le focus revient sur le bouton d'origine
    });

    /* ---------- Documents ---------- */
    function telecharger(doc) {
        var contenu = "DOCUMENT DE DÉMONSTRATION\n\n" + doc.titre + "\n" + nomEns(doc.ens) + "\n\n" +
            "Ce fichier est un exemple généré par la maquette e-Campus. Ce n'est pas un document universitaire officiel.\n";
        var blob = new Blob([contenu], { type: "text/plain;charset=utf-8" });
        var lien = document.createElement("a");
        lien.href = URL.createObjectURL(blob);
        lien.download = doc.titre.replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-") + "-demo.txt";
        document.body.appendChild(lien); lien.click(); lien.remove();
        setTimeout(function () { URL.revokeObjectURL(lien.href); }, 1000);
    }
    function rendreDocuments() {
        var cont = vider(document.getElementById("documents"));
        var liste = donnees().documents;
        if (!liste.length) return cont.appendChild(etatVide("Aucun document pour cette année."));
        liste.forEach(function (doc) {
            var b = el("button", "btn btn-icon btn-sm");
            b.type = "button"; b.setAttribute("aria-label", "Télécharger l'exemple : " + doc.titre);
            b.appendChild(el("i", "bi bi-download"));
            b.addEventListener("click", function () { telecharger(doc); });
            var item = el("article", "row-item");
            ajouter(item,
                el("i", "bi " + (ICONES[doc.format] || "bi-file-earmark") + " file-icon"),
                ajouter(el("div", "row-item__body"),
                    el("h4", "row-item__title", doc.titre),
                    el("small", "text-muted", nomEns(doc.ens) + " · " + D.enseignants[doc.ens].nom + " · " + formaterDate(doc.date))),
                ECampus.preferences().nouveautes && ECampus.estNouveau(doc.date) ? el("span", "pill bg-teal", "Nouveau") : null,
                el("span", "pill bg-slate", doc.format), b);
            cont.appendChild(item);
        });
    }

    /* ---------- Prochain travail ---------- */
    function rendreTravail() {
        var cont = vider(document.getElementById("travail"));
        var archive = ECampus.estArchive();
        var t = travauxAFaire()[0];
        if (!t) return cont.appendChild(etatVide("Aucun travail à faire. Bravo !"));

        var rap = rappels()[t.id];
        var bloc = el("div", "task");
        ajouter(bloc,
            ajouter(el("div", "task__head"), el("h4", "row-item__title", t.titre), el("span", "pill bg-amber", "À faire")),
            el("p", "text-muted mb-1", nomEns(t.ens)),
            el("p", "mb-3", "Date limite : " + formaterDate(t.limite)));

        if (rap && ECampus.preferences().rappels) {
            var ligneRappel = ajouter(el("p", "reminder"), el("i", "bi bi-bell"), document.createTextNode(" Rappel personnel : " + formaterDate(rap) + " "));
            var retirer = el("button", "btn btn-link btn-sm p-0", "Supprimer");
            retirer.type = "button"; retirer.disabled = archive;
            retirer.addEventListener("click", function () { var r = rappels(); delete r[t.id]; ecrireJson(ECampus.cle("rappels"), r); rendreTravail(); });
            ligneRappel.appendChild(retirer);
            bloc.appendChild(ligneRappel);
        }

        var actions = el("div", "task__actions");
        var fini = el("button", "btn btn-primary btn-sm", "Marquer comme terminé");
        fini.type = "button"; fini.disabled = archive;
        fini.addEventListener("click", function () { basculerTermine(t.id); rendreIndicateurs(); rendreTravail(); });

        var champ = el("input", "form-control form-control-sm rappel-date");
        champ.type = "date"; champ.id = "rappelDate"; champ.hidden = true; champ.setAttribute("aria-label", "Date du rappel");
        var ajoutRappel = el("button", "btn btn-outline-secondary btn-sm", rap ? "Changer le rappel" : "Ajouter un rappel");
        ajoutRappel.type = "button"; ajoutRappel.disabled = archive;
        ajoutRappel.addEventListener("click", function () {
            if (champ.hidden) { champ.hidden = false; champ.focus(); ajoutRappel.textContent = "Enregistrer"; return; }
            if (!champ.value) { champ.focus(); return; }
            var r = rappels(); r[t.id] = champ.value; ecrireJson(ECampus.cle("rappels"), r); rendreTravail();
        });
        ajouter(actions, fini, ajoutRappel, champ);
        bloc.appendChild(actions);
        if (archive) bloc.appendChild(el("small", "text-muted d-block mt-2", "Année archivée : consultation uniquement."));
        else bloc.appendChild(el("small", "text-muted d-block mt-2", "Rien n'est envoyé à l'enseignant. Données enregistrées localement dans ce navigateur."));
        cont.appendChild(bloc);
    }

    /* ---------- Notifications récentes (données et état « lu » partagés avec la page Notifications) ---------- */
    function rendreNotifications() {
        var cont = vider(document.getElementById("notifications"));
        var N = window.ECampusNotifs;
        var liste = N ? N.liste().slice(0, 3) : [];
        if (!liste.length) return cont.appendChild(etatVide("Aucune notification."));
        liste.forEach(function (n) {
            var lue = N.estLue(n);
            var a = el("a", "row-item row-link" + (lue ? "" : " is-unread"));
            a.href = N.url(n);
            a.addEventListener("click", function () { N.marquerLue(n.id); }); // ouvrir = marquer comme lue
            ajouter(a,
                el("i", "bi " + N.icone(n.module) + " file-icon"),
                ajouter(el("div", "row-item__body"),
                    el("h4", "row-item__title", n.titre),
                    el("small", "text-muted", n.module + " · " + formaterDate(n.date) + " à " + n.date.slice(11))),
                lue ? null : el("span", "pill pill-blue", "Non lue"));
            cont.appendChild(a);
        });
    }

    /* ---------- Rendu global ---------- */
    function tout() {
        rendreIndicateurs(); rendreEdt(); rendreAnnonces(); rendreDocuments(); rendreTravail(); rendreNotifications();
    }
    document.addEventListener("ecampus:notifs-change", rendreNotifications);
    document.addEventListener("DOMContentLoaded", tout);
    ECampus.surChangement(tout);
})();
