/* e-Campus · Outils d'interface partagés par les modules de l'espace étudiant */
window.ECampusUi = (function () {
    "use strict";

    function el(tag, classe, texte) {
        var e = document.createElement(tag);
        if (classe) e.className = classe;
        if (texte !== undefined) e.textContent = texte;
        return e;
    }
    function icone(nom, classe) {
        var i = el("i", "bi " + nom + (classe ? " " + classe : ""));
        i.setAttribute("aria-hidden", "true");
        return i;
    }
    function ajouter(parent) {
        for (var i = 1; i < arguments.length; i++) if (arguments[i]) parent.appendChild(arguments[i]);
        return parent;
    }
    function vider(e) { while (e.firstChild) e.removeChild(e.firstChild); return e; }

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

    // "Dr. Sophie Martin" -> "SM"
    function initiales(nom) {
        return nom.replace(/^(Dr\.|Pr\.|Mme|M\.)\s+/, "").split(/\s+/).map(function (m) { return m.charAt(0); }).join("").slice(0, 2).toUpperCase();
    }
    function avatar(nom, couleur) {
        var a = el("span", "avatar avatar-sm", initiales(nom));
        a.setAttribute("aria-hidden", "true");
        if (couleur) { a.style.background = couleur + "22"; a.style.color = couleur; }
        return a;
    }
    function etatVide(texte) {
        var d = el("div", "empty-block");
        return ajouter(d, icone("bi-inbox"), el("p", "", texte));
    }
    function progression(pct, couleur) {
        var barre = el("div", "progress progress-e");
        barre.setAttribute("role", "progressbar");
        barre.setAttribute("aria-valuenow", String(pct)); barre.setAttribute("aria-valuemin", "0"); barre.setAttribute("aria-valuemax", "100");
        barre.setAttribute("aria-label", "Progression : " + pct + " %");
        var interieur = el("div", "progress-bar"); interieur.style.width = pct + "%";
        if (couleur) interieur.style.background = couleur;
        barre.appendChild(interieur);
        return barre;
    }
    // Téléchargement d'un fichier texte de démonstration (jamais un document officiel)
    function telechargerDemo(titre, detail) {
        var contenu = "DOCUMENT DE DÉMONSTRATION\n\n" + titre + "\n" + (detail || "") + "\n\n" +
            "Ce fichier est un exemple généré par la maquette e-Campus. Ce n'est pas un document universitaire officiel.\n";
        var lien = document.createElement("a");
        lien.href = URL.createObjectURL(new Blob([contenu], { type: "text/plain;charset=utf-8" }));
        lien.download = titre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-") + "-demo.txt";
        document.body.appendChild(lien); lien.click(); lien.remove();
        setTimeout(function () { URL.revokeObjectURL(lien.href); }, 1000);
    }

    return { el: el, icone: icone, ajouter: ajouter, vider: vider, formaterDate: formaterDate, lireJson: lireJson, ecrireJson: ecrireJson,
             initiales: initiales, avatar: avatar, etatVide: etatVide, progression: progression, telechargerDemo: telechargerDemo };
})();
