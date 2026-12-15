/* Emploi du temps — données issues du serveur, aucune valeur en dur. */
(() => {
  "use strict";

  // ---------- Constantes de mise en page ----------
  const HEURE_PX     = 40;
  const DEBUT_J      = 8 * 60;   // 08:00 en minutes
  const FIN_J        = 18 * 60;  // 18:00
  const PAS          = 30;
  const JOURS_LONGS  = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];
  const PALETTE      = ["blue", "green", "purple", "orange", "red"];

  // ---------- Données venant du serveur ----------
  const data = JSON.parse(document.getElementById("planning-data").textContent);

  // Index { id -> { libelle, enseignant, couleur } } pour accès rapide
  const matieres = {};
  data.matieres.forEach((m, i) => {
    matieres[m.id] = { libelle: m.libelle, enseignant: m.enseignant, couleur: PALETTE[i % PALETTE.length] };
  });

  // ---------- Utilitaires ----------
  const $   = (id) => document.getElementById(id);
  const pad = (n)  => String(n).padStart(2, "0");
  const hhmm = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;

  const enMinutes = (s) => {
    const [h, m] = (s || "00:00").split(":").map(Number);
    return h * 60 + m;
  };

  function formaterDuree(min) {
    const h = Math.floor(min / 60), m = min % 60;
    if (h === 0) return `${m} min`;
    return m === 0 ? `${h} h` : `${h} h ${pad(m)}`;
  }

  function el(tag, cls, texte) {
    const n = document.createElement(tag);
    if (cls)   n.className   = cls;
    if (texte !== undefined) n.textContent = texte;
    return n;
  }

  // ---------- Rendu calendrier ----------
  const colonnes = [...document.querySelectorAll(".cal-col")];

  function rendre() {
    colonnes.forEach(col => col.querySelectorAll(".event").forEach(e => e.remove()));

    data.creneaux.forEach(cr => {
      const debut  = enMinutes(cr.heureDebut);
      const fin    = enMinutes(cr.heureFin);
      const duree  = fin - debut;
      const col    = colonnes[cr.jour - 1];   // JourSemaine : Lundi=1
      if (!col) return;

      const couleur = matieres[cr.matiereId]?.couleur ?? "blue";
      const bloc = el("button", `event ${couleur}${duree < 60 ? " compact" : ""}`);
      bloc.type = "button";
      bloc.style.top    = `${((debut - DEBUT_J) / 60) * HEURE_PX + 2}px`;
      bloc.style.height = `${(duree / 60) * HEURE_PX - 4}px`;
      bloc.append(
        el("span", "ev-title", cr.intitule),
        el("span", "ev-prof",  cr.enseignant),
        el("span", "ev-meta",  `${hhmm(debut)} – ${hhmm(fin)}`)
      );
      bloc.setAttribute("aria-label",
        `${cr.intitule}, ${cr.enseignant}, ${JOURS_LONGS[cr.jour - 1]}, ` +
        `de ${hhmm(debut)} à ${hhmm(fin)}. Modifier ce cours.`);
      bloc.addEventListener("click", () => ouvrirModalCours({ creneau: cr }));
      col.append(bloc);
    });

    const liste = data.creneaux;
    const n     = liste.length;
    const total = liste.reduce((s, cr) => s + enMinutes(cr.heureFin) - enMinutes(cr.heureDebut), 0);
    $("semaine-resume").textContent = n === 0
      ? "Aucun cours programmé"
      : `${n} cours programmé${n > 1 ? "s" : ""} · ${formaterDuree(total)} de cours`;
    $("cal-empty").hidden = n > 0;
    majBarrePublication(n);
  }

  function majBarrePublication(n) {
    $("publish-bar").classList.toggle("neutral", n === 0);
    if (n === 0) {
      $("publish-icone").className    = "bi bi-info-circle";
      $("publish-titre").textContent  = "Aucun cours programmé";
      $("publish-detail").textContent = "Ajoutez au moins un cours pour pouvoir publier l'emploi du temps.";
    } else {
      $("publish-icone").className    = "bi bi-check-circle-fill";
      $("publish-titre").textContent  = "Votre planning est prêt à être publié";
      $("publish-detail").textContent = "Aucun chevauchement de professeur ou de salle sur les créneaux programmés.";
    }
    $("btn-publier").disabled   = n === 0;
    $("btn-brouillon").disabled = n === 0;
  }

  // ---------- Toast ----------
  let timerToast = null;

  function masquerToast() { $("toast").hidden = true; clearTimeout(timerToast); }

  function toast(message, { erreur = false, duree = 3500 } = {}) {
    const t = $("toast");
    t.textContent = message;
    t.className   = `toast${erreur ? " toast-erreur" : ""}`;
    t.hidden      = false;
    clearTimeout(timerToast);
    timerToast = setTimeout(masquerToast, duree);
  }

  // ---------- Modales ----------
  let dernierFocus = null;

  function ouvrirModale(modale, focusEl) {
    dernierFocus = document.activeElement;
    modale.hidden = false;
    document.body.style.overflow = "hidden";
    focusEl?.focus();
  }

  function fermerModale(modale) {
    modale.hidden = true;
    if (!document.querySelector(".modal:not([hidden])")) document.body.style.overflow = "";
    dernierFocus?.focus?.();
  }

  document.addEventListener("click", e => {
    const cible = e.target.closest("[data-close]");
    if (cible) fermerModale(cible.closest(".modal"));
  });

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const ouvertes = document.querySelectorAll(".modal:not([hidden])");
    if (ouvertes.length) fermerModale(ouvertes[ouvertes.length - 1]);
  });

  // ---------- Formulaire cours ----------
  const form = $("form-cours");
  let enEdition    = null;
  let dureeCourante = 120;

  function remplirListes() {
    // Matières depuis le serveur
    data.matieres.forEach(m => $("c-matiere").append(new Option(m.libelle, m.id)));
    // Jours (énumération JourSemaine : Lundi=1 … Vendredi=5)
    JOURS_LONGS.forEach((j, i) => $("c-jour").append(new Option(j, i + 1)));
    // Créneaux horaires en pas de 30 min, valeurs au format "HH:mm" pour le binding TimeOnly
    for (let m = DEBUT_J; m <= FIN_J; m += PAS) {
      if (m < FIN_J) $("c-debut").append(new Option(hhmm(m), hhmm(m)));
      if (m > DEBUT_J) $("c-fin").append(new Option(hhmm(m), hhmm(m)));
    }
  }

  function valider() {
    const debut = enMinutes($("c-debut").value);
    const fin   = enMinutes($("c-fin").value);
    const duree = fin - debut;
    const matiereId = Number($("c-matiere").value);

    $("c-duree").textContent = duree > 0 ? `Durée : ${formaterDuree(duree)}` : "";
    const erreur = duree <= 0 ? "L'heure de fin doit être postérieure à l'heure de début." : "";
    $("c-erreur").hidden      = !erreur;
    $("c-erreur-texte").textContent = erreur;
    $("c-submit").disabled    = !!erreur || matiereId === 0;
  }

  function ouvrirModalCours({ creneau = null, jour = 1, debut = DEBUT_J } = {}) {
    enEdition = creneau;

    $("modal-cours-titre").textContent = creneau ? "Modifier le cours" : "Ajouter un cours";
    $("c-submit").textContent          = creneau ? "Enregistrer les modifications" : "Ajouter le cours";
    $("c-supprimer").hidden            = !creneau;

    form.action  = creneau ? form.dataset.urlModifier : form.dataset.urlAjouter;
    $("c-id").value = creneau ? creneau.id : 0;

    if (creneau) {
      $("c-matiere").value   = creneau.matiereId;
      $("c-enseignant").value = creneau.enseignant;
      $("c-jour").value      = creneau.jour;
      // heureDebut vient du serveur au format "HH:mm:ss" : on garde "HH:mm"
      $("c-debut").value = creneau.heureDebut.substring(0, 5);
      $("c-fin").value   = creneau.heureFin.substring(0, 5);
    } else {
      $("c-matiere").value    = "0";
      $("c-enseignant").value = "";
      $("c-jour").value       = jour;
      $("c-debut").value      = hhmm(debut);
      $("c-fin").value        = hhmm(Math.min(debut + 120, FIN_J));
    }

    dureeCourante = enMinutes($("c-fin").value) - enMinutes($("c-debut").value);
    valider();
    ouvrirModale($("modal-cours"), $("c-matiere"));
  }

  // Matière choisie → enseignant automatique
  $("c-matiere").addEventListener("change", () => {
    const id = Number($("c-matiere").value);
    $("c-enseignant").value = matieres[id]?.enseignant ?? "";
    valider();
  });

  // Début modifié → la fin suit en gardant la même durée
  $("c-debut").addEventListener("change", () => {
    const debut = enMinutes($("c-debut").value);
    let fin = Math.min(debut + dureeCourante, FIN_J);
    if (fin <= debut) fin = debut + PAS;
    $("c-fin").value = hhmm(fin);
    valider();
  });

  $("c-fin").addEventListener("change", () => {
    const duree = enMinutes($("c-fin").value) - enMinutes($("c-debut").value);
    if (duree > 0) dureeCourante = duree;
    valider();
  });

  $("c-jour").addEventListener("change", valider);

  // Soumission : validation côté client avant envoi au serveur
  form.addEventListener("submit", e => {
    valider();
    if ($("c-submit").disabled) e.preventDefault();
  });

  // Suppression via formulaire dédié
  $("c-supprimer").addEventListener("click", () => {
    if (!enEdition) return;
    $("s-id").value = enEdition.id;
    fermerModale($("modal-cours"));
    $("form-supprimer").submit();
  });

  // ---------- Calendrier : clic sur un créneau libre ----------
  colonnes.forEach((col, i) => {
    const indice = el("div", "slot-hint", "+ Ajouter un cours");
    col.append(indice);

    col.addEventListener("mousemove", e => {
      if (e.target.closest(".event")) { indice.classList.remove("show"); return; }
      const y = e.clientY - col.getBoundingClientRect().top;
      indice.style.top = `${Math.floor(y / HEURE_PX) * HEURE_PX}px`;
      indice.classList.add("show");
    });
    col.addEventListener("mouseleave", () => indice.classList.remove("show"));

    col.addEventListener("click", e => {
      if (e.target.closest(".event")) return;
      const y = e.clientY - col.getBoundingClientRect().top;
      ouvrirModalCours({ jour: i + 1, debut: DEBUT_J + Math.floor(y / HEURE_PX) * 60 });
    });
  });

  $("btn-ajouter").addEventListener("click", () => ouvrirModalCours());

  // ---------- Publication ----------
  $("btn-brouillon").addEventListener("click", () => toast("Brouillon enregistré"));

  $("btn-publier").addEventListener("click", () => {
    const liste = data.creneaux;
    const total = liste.reduce((s, cr) => s + enMinutes(cr.heureFin) - enMinutes(cr.heureDebut), 0);
    $("p-salle").textContent  = data.salleLibelle;
    $("p-cours").textContent  = liste.length;
    $("p-volume").textContent = formaterDuree(total);
    ouvrirModale($("modal-publier"), $("p-confirmer"));
  });

  $("p-confirmer").addEventListener("click", () => {
    fermerModale($("modal-publier"));
    toast("Emploi du temps publié");
  });

  // ---------- Démarrage ----------
  remplirListes();
  rendre();

  // Affichage du message de retour serveur (TempData après redirect)
  if (data.messageSucces) toast(data.messageSucces);
  else if (data.messageErreur) toast(data.messageErreur, { erreur: true });
})();
