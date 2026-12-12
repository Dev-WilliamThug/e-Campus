/* Créer un emploi du temps : prototype.
   Les données vivent en mémoire : rien n'est conservé après un rechargement. */
(() => {
  "use strict";

  // ---------- Constantes ----------
  const HEURE_PX = 40;            // même valeur que --hour dans emploi-temps.css
  const DEBUT_JOURNEE = 8 * 60;   // 08:00, en minutes
  const FIN_JOURNEE = 18 * 60;    // 18:00
  const PAS = 30;                 // pas des créneaux, en minutes

  const MATIERES = {
    "Algorithmique":     { enseignant: "Pr. Marie Ngo",     couleur: "blue" },
    "Programmation":     { enseignant: "Pr. Marie Ngo",     couleur: "blue" },
    "Bases de données":  { enseignant: "Dr. Alain Tchoumi", couleur: "green" },
    "Réseaux":           { enseignant: "Dr. Alain Tchoumi", couleur: "purple" },
    "Anglais technique": { enseignant: "Pr. Nadia Essono",  couleur: "orange" },
    "Statistiques":      { enseignant: "Dr. Paul Kamga",    couleur: "green" }
  };

  const SALLES = ["A02", "A03", "A04", "A05", "B03", "B12"];
  const JOURS_COURTS = ["Lun.", "Mar.", "Mer.", "Jeu.", "Ven."];
  const JOURS_LONGS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];

  // Clé = valeur de l'option du select « Période »
  const SEMAINES = {
    "2024-10-14": { titre: "Semaine du 14 au 18 octobre 2024",           jours: [14, 15, 16, 17, 18] },
    "2024-10-21": { titre: "Semaine du 21 au 25 octobre 2024",           jours: [21, 22, 23, 24, 25] },
    "2024-10-28": { titre: "Semaine du 28 octobre au 1er novembre 2024", jours: [28, 29, 30, 31, 1] }
  };

  // Seul ce planning contient des cours au départ
  const CLE_DEMO = "L2-FR|S1|2024-2025|2024-10-14";

  // ---------- Éléments de la page ----------
  const $ = (id) => document.getElementById(id);
  const fClasse = $("f-classe");
  const fSemestre = $("f-semestre");
  const fAnnee = $("f-annee");
  const fPeriode = $("f-periode");
  const colonnes = [...document.querySelectorAll(".cal-col")];

  // ---------- État ----------
  const plannings = {};   // "classe|semestre|année|période" -> liste de cours
  const statuts = {};     // même clé -> "brouillon" | "publié"
  let compteur = 0;
  let enEdition = null;   // cours en cours de modification (null = ajout)
  let dureeCourante = 120;
  let dernierFocus = null;
  let timerToast = null;

  // ---------- Utilitaires ----------
  const pad = (n) => String(n).padStart(2, "0");
  const hhmm = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;
  const enMinutes = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };

  function formaterDuree(min) {
    const h = Math.floor(min / 60), m = min % 60;
    if (h === 0) return `${m} min`;
    return m === 0 ? `${h} h` : `${h} h ${pad(m)}`;
  }

  function el(tag, classe, texte) {
    const n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texte !== undefined) n.textContent = texte;
    return n;
  }

  const libelleClasse = (code) =>
    document.querySelector(`#f-classe option[value="${code}"]`)?.textContent ?? code;

  // ---------- Données ----------
  const cleCourante = () => [fClasse.value, fSemestre.value, fAnnee.value, fPeriode.value].join("|");
  const classeDe = (cle) => cle.slice(0, cle.indexOf("|"));
  const contexteDe = (cle) => cle.slice(cle.indexOf("|") + 1);   // tout sauf la classe

  function creerEvenement(matiere, jour, debut, fin, salle) {
    const m = MATIERES[matiere];
    return {
      id: ++compteur, matiere, enseignant: m.enseignant, couleur: m.couleur,
      jour, debut: enMinutes(debut), fin: enMinutes(fin), salle
    };
  }

  function planningDemo() {
    return [
      creerEvenement("Algorithmique",     0, "10:30", "12:30", "A04"),
      creerEvenement("Bases de données",  1, "08:00", "10:00", "A02"),
      creerEvenement("Réseaux",           2, "14:00", "16:00", "A05"),
      creerEvenement("Programmation",     3, "08:00", "10:00", "A04"),
      creerEvenement("Anglais technique", 4, "10:30", "12:30", "B03")
    ];
  }

  function evenements() {
    const cle = cleCourante();
    if (!plannings[cle]) plannings[cle] = cle === CLE_DEMO ? planningDemo() : [];
    return plannings[cle];
  }

  const statutCourant = () => statuts[cleCourante()] || "brouillon";

  // Cherche un chevauchement avec la classe, l'enseignant ou la salle.
  // Renvoie un message d'erreur, ou "" si le créneau est libre.
  function trouverConflit(candidat, ignorerId) {
    const contexte = contexteDe(cleCourante());
    for (const [cle, liste] of Object.entries(plannings)) {
      if (contexteDe(cle) !== contexte) continue;
      const classe = classeDe(cle);
      for (const e of liste) {
        if (e.id === ignorerId || e.jour !== candidat.jour) continue;
        if (!(candidat.debut < e.fin && e.debut < candidat.fin)) continue;

        if (classe === fClasse.value)
          return `Ce créneau chevauche « ${e.matiere} » (${hhmm(e.debut)} – ${hhmm(e.fin)}), déjà programmé pour cette classe.`;
        if (e.enseignant === candidat.enseignant)
          return `${e.enseignant} enseigne déjà « ${e.matiere} » à ce moment pour la classe ${libelleClasse(classe)}.`;
        if (e.salle === candidat.salle)
          return `La salle ${e.salle} est déjà occupée à ce moment par la classe ${libelleClasse(classe)}.`;
      }
    }
    return "";
  }

  // ---------- Affichage ----------
  function rendre() {
    const semaine = SEMAINES[fPeriode.value];
    $("semaine-titre").textContent = semaine.titre;
    document.querySelectorAll(".cal-day-title").forEach((t, i) => {
      t.textContent = `${JOURS_COURTS[i]} ${semaine.jours[i]}`;
    });

    colonnes.forEach((col) => col.querySelectorAll(".event").forEach((e) => e.remove()));

    const liste = evenements();
    liste.forEach((ev) => {
      const duree = ev.fin - ev.debut;
      const bloc = el("button", `event ${ev.couleur}${duree < 60 ? " compact" : ""}`);
      bloc.type = "button";
      bloc.style.top = `${((ev.debut - DEBUT_JOURNEE) / 60) * HEURE_PX + 2}px`;
      bloc.style.height = `${(duree / 60) * HEURE_PX - 4}px`;
      bloc.append(
        el("span", "ev-title", ev.matiere),
        el("span", "ev-prof", ev.enseignant),
        el("span", "ev-meta", `${hhmm(ev.debut)} – ${hhmm(ev.fin)} · ${ev.salle}`)
      );
      bloc.setAttribute("aria-label",
        `${ev.matiere}, ${ev.enseignant}, ${JOURS_LONGS[ev.jour]} ${semaine.jours[ev.jour]}, ` +
        `de ${hhmm(ev.debut)} à ${hhmm(ev.fin)}, salle ${ev.salle}. Modifier ce cours.`);
      bloc.addEventListener("click", () => ouvrirModalCours({ evenement: ev }));
      colonnes[ev.jour].append(bloc);
    });

    const n = liste.length;
    const total = liste.reduce((somme, e) => somme + (e.fin - e.debut), 0);
    $("semaine-resume").textContent = n === 0
      ? "Aucun cours programmé cette semaine"
      : `${n} cours programmé${n > 1 ? "s" : ""} · ${formaterDuree(total)} de cours cette semaine`;
    $("cal-empty").hidden = n > 0;

    majBarrePublication(n);
  }

  function afficherStatut() {
    const publie = statutCourant() === "publié";
    const badge = $("statut");
    badge.textContent = publie ? "Publié" : "Brouillon";
    badge.className = `badge ${publie ? "badge-published" : "badge-draft"}`;
  }

  function majBarrePublication(n) {
    const publie = statutCourant() === "publié";
    $("publish-bar").classList.toggle("neutral", n === 0);

    if (n === 0) {
      $("publish-icone").className = "bi bi-info-circle";
      $("publish-titre").textContent = "Aucun cours programmé";
      $("publish-detail").textContent = "Ajoutez au moins un cours pour pouvoir publier l'emploi du temps.";
    } else if (publie) {
      $("publish-icone").className = "bi bi-check-circle-fill";
      $("publish-titre").textContent = "Emploi du temps publié";
      $("publish-detail").textContent = "Il est visible par les enseignants et les étudiants de la classe.";
    } else {
      $("publish-icone").className = "bi bi-check-circle-fill";
      $("publish-titre").textContent = "Votre planning est prêt à être publié";
      $("publish-detail").textContent = "Aucun chevauchement de professeur, de classe ou de salle sur les créneaux programmés.";
    }

    $("btn-publier").disabled = n === 0 || publie;
    $("btn-publier").textContent = publie ? "Publié" : "Publier l'emploi du temps";
    $("btn-brouillon").disabled = n === 0 || publie;
  }

  function rafraichirTout() { afficherStatut(); rendre(); }

  // Toute modification repasse le planning en brouillon
  function modifie() { statuts[cleCourante()] = "brouillon"; rafraichirTout(); }

  // ---------- Message de confirmation ----------
  function masquerToast() { $("toast").hidden = true; clearTimeout(timerToast); }

  function toast(message, { action, onAction } = {}) {
    const t = $("toast");
    t.replaceChildren(el("span", "", message));
    if (action) {
      const b = el("button", "", action);
      b.type = "button";
      b.addEventListener("click", () => { onAction(); masquerToast(); });
      t.append(b);
    }
    t.hidden = false;
    clearTimeout(timerToast);
    timerToast = setTimeout(masquerToast, action ? 6000 : 3500);
  }

  // ---------- Fenêtres modales ----------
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

  document.addEventListener("click", (e) => {
    const cible = e.target.closest("[data-close]");
    if (cible) fermerModale(cible.closest(".modal"));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const ouvertes = document.querySelectorAll(".modal:not([hidden])");
    if (ouvertes.length) fermerModale(ouvertes[ouvertes.length - 1]);
  });

  // ---------- Formulaire d'un cours ----------
  function remplirListes() {
    Object.keys(MATIERES).forEach((nom) => $("c-matiere").append(new Option(nom, nom)));
    SALLES.forEach((s) => $("c-salle").append(new Option(s, s)));
    for (let m = DEBUT_JOURNEE; m <= FIN_JOURNEE; m += PAS) {
      if (m < FIN_JOURNEE) $("c-debut").append(new Option(hhmm(m), m));
      if (m > DEBUT_JOURNEE) $("c-fin").append(new Option(hhmm(m), m));
    }
  }

  function remplirJours() {
    const semaine = SEMAINES[fPeriode.value];
    $("c-jour").replaceChildren(
      ...semaine.jours.map((j, i) => new Option(`${JOURS_LONGS[i]} ${j}`, i))
    );
  }

  function lireFormulaire() {
    const matiere = $("c-matiere").value;
    const m = MATIERES[matiere];
    return {
      matiere,
      enseignant: m ? m.enseignant : "",
      couleur: m ? m.couleur : "blue",
      jour: Number($("c-jour").value),
      debut: Number($("c-debut").value),
      fin: Number($("c-fin").value),
      salle: $("c-salle").value
    };
  }

  function valider() {
    const f = lireFormulaire();
    const duree = f.fin - f.debut;
    const erreur = duree <= 0
      ? "L'heure de fin doit être postérieure à l'heure de début."
      : trouverConflit(f, enEdition?.id);

    $("c-duree").textContent = duree > 0 ? `Durée : ${formaterDuree(duree)}` : "";
    $("c-erreur").hidden = !erreur;
    $("c-erreur-texte").textContent = erreur;
    $("c-submit").disabled = !!erreur || !f.matiere || !f.salle;
  }

  function ouvrirModalCours({ evenement = null, jour = 0, debut = DEBUT_JOURNEE } = {}) {
    enEdition = evenement;
    remplirJours();

    $("modal-cours-titre").textContent = evenement ? "Modifier le cours" : "Ajouter un cours";
    $("c-submit").textContent = evenement ? "Enregistrer les modifications" : "Ajouter le cours";
    $("c-supprimer").hidden = !evenement;

    if (evenement) {
      $("c-matiere").value = evenement.matiere;
      $("c-enseignant").value = evenement.enseignant;
      $("c-jour").value = evenement.jour;
      $("c-debut").value = evenement.debut;
      $("c-fin").value = evenement.fin;
      $("c-salle").value = evenement.salle;
    } else {
      $("c-matiere").value = "";
      $("c-enseignant").value = "";
      $("c-jour").value = jour;
      $("c-debut").value = debut;
      $("c-fin").value = Math.min(debut + 120, FIN_JOURNEE);
      $("c-salle").value = "";
    }

    dureeCourante = Number($("c-fin").value) - Number($("c-debut").value);
    valider();
    ouvrirModale($("modal-cours"), $("c-matiere"));
  }

  // Matière choisie -> enseignant automatique
  $("c-matiere").addEventListener("change", () => {
    const m = MATIERES[$("c-matiere").value];
    $("c-enseignant").value = m ? m.enseignant : "";
    valider();
  });

  // Début modifié -> la fin suit, en gardant la même durée
  $("c-debut").addEventListener("change", () => {
    const debut = Number($("c-debut").value);
    let fin = Math.min(debut + dureeCourante, FIN_JOURNEE);
    if (fin <= debut) fin = debut + PAS;
    $("c-fin").value = fin;
    valider();
  });

  $("c-fin").addEventListener("change", () => {
    const duree = Number($("c-fin").value) - Number($("c-debut").value);
    if (duree > 0) dureeCourante = duree;
    valider();
  });

  $("c-jour").addEventListener("change", valider);
  $("c-salle").addEventListener("change", valider);

  $("form-cours").addEventListener("submit", (e) => {
    e.preventDefault();
    valider();
    if ($("c-submit").disabled) return;

    const f = lireFormulaire();
    if (enEdition) {
      Object.assign(enEdition, f);
      toast("Cours modifié");
    } else {
      evenements().push({ id: ++compteur, ...f });
      toast("Cours ajouté à l'emploi du temps");
    }
    fermerModale($("modal-cours"));
    modifie();
  });

  $("c-supprimer").addEventListener("click", () => {
    const liste = evenements();
    const index = liste.indexOf(enEdition);
    if (index === -1) return;

    const [supprime] = liste.splice(index, 1);
    fermerModale($("modal-cours"));
    modifie();
    toast("Cours supprimé", {
      action: "Annuler",
      onAction: () => { liste.push(supprime); modifie(); }
    });
  });

  // ---------- Calendrier : clic et survol sur les créneaux libres ----------
  colonnes.forEach((col, jour) => {
    const indice = el("div", "slot-hint", "+ Ajouter un cours");
    col.append(indice);

    col.addEventListener("mousemove", (e) => {
      if (e.target.closest(".event")) { indice.classList.remove("show"); return; }
      const y = e.clientY - col.getBoundingClientRect().top;
      indice.style.top = `${Math.floor(y / HEURE_PX) * HEURE_PX}px`;
      indice.classList.add("show");
    });
    col.addEventListener("mouseleave", () => indice.classList.remove("show"));

    col.addEventListener("click", (e) => {
      if (e.target.closest(".event")) return;
      const y = e.clientY - col.getBoundingClientRect().top;
      const heure = Math.floor(y / HEURE_PX);
      ouvrirModalCours({ jour, debut: DEBUT_JOURNEE + heure * 60 });
    });
  });

  $("btn-ajouter").addEventListener("click", () => ouvrirModalCours());

  // ---------- Filtres ----------
  [fClasse, fSemestre, fAnnee, fPeriode].forEach((f) =>
    f.addEventListener("change", () => { masquerToast(); rafraichirTout(); })
  );

  // ---------- Brouillon et publication ----------
  $("btn-brouillon").addEventListener("click", () => toast("Brouillon enregistré"));

  $("btn-publier").addEventListener("click", () => {
    const liste = evenements();
    const total = liste.reduce((somme, e) => somme + (e.fin - e.debut), 0);
    $("p-classe").textContent = libelleClasse(fClasse.value);
    $("p-semaine").textContent = SEMAINES[fPeriode.value].titre;
    $("p-cours").textContent = liste.length;
    $("p-volume").textContent = formaterDuree(total);
    ouvrirModale($("modal-publier"), $("p-confirmer"));
  });

  $("p-confirmer").addEventListener("click", () => {
    fermerModale($("modal-publier"));
    statuts[cleCourante()] = "publié";
    rafraichirTout();
    toast("Emploi du temps publié");
  });

  // ---------- Démarrage ----------
  remplirListes();
  rafraichirTout();
})();