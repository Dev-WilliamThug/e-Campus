/* e-Campus · Page « Paramètres » */
(function () {
    "use strict";

    var D = window.ECampusData;
    var rappels = document.getElementById("prefRappels"), nouveautes = document.getElementById("prefNouveautes");
    if (!rappels || !nouveautes) return;

    function enregistrer() {
        ECampus.enregistrerPreferences({ rappels: rappels.checked, nouveautes: nouveautes.checked });
        document.getElementById("statutPrefs").hidden = false;
    }

    function resume() {
        // Rappels de l'année sélectionnée
        var r = {}; try { r = JSON.parse(localStorage.getItem(ECampus.cle("rappels")) || "{}"); } catch (e) { r = {}; }
        document.getElementById("nbRappels").textContent = Object.keys(r).length;
        // Documents de la bibliothèque publiés depuis moins de 30 jours
        var docs = (D && D.academie && D.academie.ressources[ECampus.annee()]) || [];
        document.getElementById("nbNouveautes").textContent = docs.filter(function (x) { return ECampus.estNouveau(x.date); }).length;
    }

    document.addEventListener("DOMContentLoaded", function () {
        var p = ECampus.preferences();
        rappels.checked = p.rappels; nouveautes.checked = p.nouveautes;
        rappels.addEventListener("change", enregistrer); nouveautes.addEventListener("change", enregistrer);
        resume();
    });
    ECampus.surChangement(resume);
})();
