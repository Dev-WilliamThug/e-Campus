/* e-Campus · Page « Notifications » */
(function () {
    "use strict";

    var N = window.ECampusNotifs, U = window.ECampusUi;
    var liste = document.getElementById("listeNotifs");
    if (!N || !U || !liste) return;
    var el = U.el, ajouter = U.ajouter, icone = U.icone;

    function formater(date) { return U.formaterDate(date) + " à " + date.slice(11); }

    function ligne(n) {
        var lue = N.estLue(n);
        var consulter = el("button", "btn btn-primary btn-sm", "Consulter"); consulter.type = "button";
        consulter.setAttribute("aria-label", "Consulter : " + n.titre);
        consulter.addEventListener("click", function () { N.ouvrir(n); });   // marque comme lue puis ouvre le bon onglet

        var actions = ajouter(el("div", "notif__actions"), consulter);
        if (!lue) {
            var marquer = el("button", "btn btn-outline-secondary btn-sm", "Marquer comme lue"); marquer.type = "button";
            marquer.setAttribute("aria-label", "Marquer comme lue : " + n.titre);
            marquer.addEventListener("click", function () { N.marquerLue(n.id); });
            actions.appendChild(marquer);
        }
        var puce = ajouter(el("span", "notif__icon" + (lue ? "" : " is-unread")), icone(N.icone(n.module)));
        return ajouter(el("article", "row-item notif" + (lue ? "" : " is-unread")), puce,
            ajouter(el("div", "row-item__body"),
                el("h3", "notif__title", n.titre),
                el("small", "text-muted", n.module + " · " + formater(n.date))),
            el("span", "pill " + (lue ? "bg-slate" : "pill-blue"), lue ? "Lue" : "Non lue"),
            actions);
    }

    function rendre() {
        var toutes = N.liste(), nb = N.nonLues();
        document.getElementById("resumeNotifs").textContent = nb ? nb + (nb > 1 ? " notifications non lues" : " notification non lue") : "Vous êtes à jour : aucune notification non lue.";
        document.getElementById("toutLire").disabled = nb === 0;
        U.vider(liste);
        if (!toutes.length) return liste.appendChild(U.etatVide("Aucune notification pour cette année."));
        toutes.forEach(function (n) { liste.appendChild(ligne(n)); });
    }

    document.getElementById("toutLire").addEventListener("click", function () { N.toutLire(); });
    document.addEventListener("DOMContentLoaded", rendre);
    document.addEventListener("ecampus:notifs-change", rendre);
    document.addEventListener("ecampus:annee-change", rendre);
})();
