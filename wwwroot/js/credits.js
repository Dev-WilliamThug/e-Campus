/* Consommation des crédits : prototype.
   Toutes les données sont écrites en dur. L'étape affichée dépend de l'adresse :
   (vide) -> choix de la classe · #L2-FR -> choix de la matière · #L2-FR/1 -> rapport */
(() => {
  "use strict";

  // ---------- Données fictives ----------
  const NIVEAUX = { L1: "Licence 1", L2: "Licence 2", L3: "Licence 3" };
  const SECTIONS = { FR: "Francophone", EN: "Anglophone" };

  const PROFESSEURS = {
    ngo:     { nom: "Pr. Marie Ngo",     titre: "Professeure titulaire", departement: "Département d'Informatique", email: "marie.ngo@campus.edu",     telephone: "+237 6 99 12 34 56" },
    tchoumi: { nom: "Dr. Alain Tchoumi", titre: "Chargé de cours",       departement: "Département d'Informatique", email: "alain.tchoumi@campus.edu", telephone: "+237 6 55 78 90 12" },
    essono:  { nom: "Pr. Nadia Essono",  titre: "Professeure associée",  departement: "Département des Langues",    email: "nadia.essono@campus.edu",  telephone: "+237 6 70 45 23 11" },
    kamga:   { nom: "Dr. Paul Kamga",    titre: "Maître de conférences", departement: "Département des Sciences",   email: "paul.kamga@campus.edu",    telephone: "+237 6 77 42 18 90" },
    fotso:   { nom: "Dr. Sarah Fotso",   titre: "Chargée de cours",      departement: "Département d'Informatique", email: "sarah.fotso@campus.edu",   telephone: "+237 6 91 36 27 48" }
  };

  // alloue = crédit en heures · duree = durée d'une séance en heures
  // faites = dates des séances validées · enAttente = séances non encore validées (non décomptées)
  const ENSEIGNEMENTS = [
    { id: 1,  code: "INF201", matiere: "Algorithmique",                 classe: "L2-FR", prof: "ngo",     alloue: 30, duree: 2, enAttente: 0,
      faites: ["2024-09-16", "2024-09-23", "2024-09-30", "2024-10-07", "2024-10-14"] },
    { id: 2,  code: "INF202", matiere: "Programmation",                 classe: "L2-FR", prof: "ngo",     alloue: 30, duree: 2, enAttente: 1,
      faites: ["2024-09-19", "2024-09-26", "2024-10-03", "2024-10-10"] },
    { id: 3,  code: "INF203", matiere: "Bases de données",              classe: "L2-FR", prof: "tchoumi", alloue: 30, duree: 2, enAttente: 0,
      faites: ["2024-09-17", "2024-09-24", "2024-10-01", "2024-10-08", "2024-10-15"] },
    { id: 4,  code: "INF205", matiere: "Réseaux",                       classe: "L2-FR", prof: "tchoumi", alloue: 24, duree: 2, enAttente: 0,
      faites: ["2024-09-18", "2024-10-02", "2024-10-09", "2024-10-16"] },
    { id: 5,  code: "ANG201", matiere: "Anglais technique",             classe: "L2-FR", prof: "essono",  alloue: 20, duree: 2, enAttente: 0,
      faites: ["2024-09-20", "2024-09-27", "2024-10-04", "2024-10-11"] },

    { id: 6,  code: "ANG101", matiere: "Anglais technique",             classe: "L1-FR", prof: "essono",  alloue: 20, duree: 2, enAttente: 0,
      faites: ["2024-09-20", "2024-10-04"] },
    { id: 7,  code: "INF101", matiere: "Introduction à l'informatique", classe: "L1-FR", prof: "kamga",   alloue: 30, duree: 2, enAttente: 0,
      faites: ["2024-09-17", "2024-09-24", "2024-10-01"] },
    { id: 8,  code: "MAT101", matiere: "Mathématiques générales",       classe: "L1-FR", prof: "kamga",   alloue: 30, duree: 2, enAttente: 0,
      faites: ["2024-09-18", "2024-09-25", "2024-10-02", "2024-10-09"] },

    { id: 9,  code: "INF301", matiere: "Génie logiciel",                classe: "L3-FR", prof: "fotso",   alloue: 36, duree: 2, enAttente: 0,
      faites: ["2024-09-16", "2024-09-23", "2024-09-30"] },
    { id: 10, code: "MAT301", matiere: "Analyse numérique",             classe: "L3-FR", prof: "kamga",   alloue: 24, duree: 2, enAttente: 0,
      faites: ["2024-09-19", "2024-09-26"] }
  ];

  // ---------- Utilitaires ----------
  const $ = (id) => document.getElementById(id);

  function el(tag, classe, texte) {
    const n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texte !== undefined) n.textContent = texte;
    return n;
  }

  const nombre = (n) => String(Math.round(n * 100) / 100).replace(".", ",");
  const fmtH = (n) => `${nombre(n)} h`;
  const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
  const dateComplete = (iso) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
  const classeBarre = (pct) => (pct >= 100 ? "danger" : pct >= 85 ? "warn" : "");

  function classeValide(code) {
    const [niveau, section] = code.split("-");
    return !!(NIVEAUX[niveau] && SECTIONS[section]);
  }
  const libelleClasse = (code) => {
    const [niveau, section] = code.split("-");
    return `${NIVEAUX[niveau]} · ${SECTIONS[section]}`;
  };

  // Chiffres d'un enseignement
  function bilan(e) {
    const consomme = e.faites.length * e.duree;
    const prevues = Math.round(e.alloue / e.duree);
    return {
      consomme,
      restant: e.alloue - consomme,
      pct: Math.round((consomme / e.alloue) * 100),
      faites: e.faites.length,
      prevues,
      restantes: prevues - e.faites.length
    };
  }

  // ---------- Navigation (l'étape est mémorisée dans l'adresse) ----------
  function etatDepuisAdresse() {
    const [classe = "", id = ""] = decodeURIComponent(location.hash.slice(1)).split("/");
    if (!classe || !classeValide(classe)) return { classe: "", ens: null };
    const ens = ENSEIGNEMENTS.find((e) => e.id === Number(id) && e.classe === classe) ?? null;
    return { classe, ens };
  }

  function naviguer(cible) {
    if (cible) {
      location.hash = cible;          // déclenche « hashchange » -> afficher()
    } else {
      history.pushState(null, "", location.pathname + location.search);
      afficher();
    }
  }

  // ---------- Barre d'étapes ----------
  const etapesEls = [...document.querySelectorAll("#etapes .step")];

  function majEtapes(etape, classe, ens) {
    const libelles = [classe ? `Classe · ${classe}` : "Classe", ens ? ens.matiere : "Matière", "Rapport"];
    const cibles = ["", classe, ""];

    etapesEls.forEach((li, i) => {
      const numero = i + 1;
      const fait = numero < etape;

      li.className = `step${fait ? " done" : numero === etape ? " active" : ""}`;
      li.querySelector(".step-num").textContent = fait ? "✓" : numero;
      li.querySelector(".step-label").textContent = libelles[i];

      // Une étape terminée est cliquable pour revenir en arrière
      li.onclick = fait ? () => naviguer(cibles[i]) : null;
      li.onkeydown = fait ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); naviguer(cibles[i]); } } : null;
      li.tabIndex = fait ? 0 : -1;
      if (fait) li.setAttribute("role", "link"); else li.removeAttribute("role");
    });
  }

  // ---------- Étape 1 : classes ----------
  function rendreClasses() {
    const conteneur = $("liste-classes");
    conteneur.replaceChildren();

    Object.keys(NIVEAUX).forEach((niveau) => {
      const bloc = el("section", "level-section");
      bloc.append(el("h3", "section-title", NIVEAUX[niveau]));
      const grille = el("div", "grid-2");

      Object.keys(SECTIONS).forEach((section) => {
        const code = `${niveau}-${section}`;
        const liste = ENSEIGNEMENTS.filter((e) => e.classe === code);

        let sousTitre;
        if (liste.length === 0) {
          sousTitre = `${SECTIONS[section]} · Aucune matière`;
        } else {
          const alloue = liste.reduce((t, e) => t + e.alloue, 0);
          const consomme = liste.reduce((t, e) => t + bilan(e).consomme, 0);
          sousTitre = `${SECTIONS[section]} · ${pluriel(liste.length, "matière", "matières")} · ${Math.round((consomme / alloue) * 100)} % consommé`;
        }

        const carte = el("button", "class-card");
        carte.type = "button";
        carte.disabled = liste.length === 0;

        const icone = el("span", "class-card-icon");
        icone.append(el("i", "bi bi-people"));
        const corps = el("span", "class-card-body");
        corps.append(el("span", "class-card-title", code), el("span", "class-card-sub", sousTitre));

        carte.append(icone, corps, el("i", "bi bi-chevron-right class-card-arrow"));
        carte.addEventListener("click", () => naviguer(code));
        grille.append(carte);
      });

      bloc.append(grille);
      conteneur.append(bloc);
    });
  }

  // ---------- Étape 2 : matières ----------
  function rendreMatieres(classe) {
    $("nom-classe").textContent = libelleClasse(classe);

    const liste = ENSEIGNEMENTS.filter((e) => e.classe === classe);
    const conteneur = $("liste-matieres");
    conteneur.replaceChildren();
    $("matieres-vide").hidden = liste.length > 0;

    liste.forEach((e) => {
      const b = bilan(e);

      const haut = el("div", "matiere-top");
      haut.append(el("span", "matiere-nom", e.matiere), el("span", "code-tag", e.code));

      const prof = el("div", "matiere-prof");
      prof.append(el("i", "bi bi-person"), el("span", "", PROFESSEURS[e.prof].nom));

      const barre = el("div", "bar");
      const rempli = el("div", `bar-fill ${classeBarre(b.pct)}`);
      rempli.style.width = `${Math.min(b.pct, 100)}%`;
      barre.append(rempli);

      const conso = el("div", "matiere-conso");
      conso.append(el("span", "", `${fmtH(b.consomme)} consommées sur ${fmtH(e.alloue)}`), el("span", "", `${b.pct} %`));

      const carte = el("button", "matiere-card");
      carte.type = "button";
      carte.append(haut, prof, barre, conso);
      carte.addEventListener("click", () => naviguer(`${e.classe}/${e.id}`));
      conteneur.append(carte);
    });
  }

  // ---------- Étape 3 : rapport ----------
  function rendreRapport(e) {
    const b = bilan(e);
    const p = PROFESSEURS[e.prof];

    // Identité de l'enseignement
    $("titre-3").textContent = e.matiere;
    $("r-code").textContent = e.code;
    $("r-classe").textContent = libelleClasse(e.classe);
    $("r-prof").textContent = p.nom;

    const statut = b.pct >= 100 ? ["tag tag-danger", "Crédit épuisé"]
                 : b.pct >= 85  ? ["tag tag-wait", "Crédit bientôt épuisé"]
                 :                ["tag tag-info", "Crédit en cours de consommation"];
    $("r-statut").className = statut[0];
    $("r-statut").textContent = statut[1];

    // Chiffres clés
    $("k-alloue").textContent = fmtH(e.alloue);
    $("k-consomme").textContent = fmtH(b.consomme);
    $("k-consomme-sub").textContent = `${b.pct} % du crédit alloué`;
    $("k-faites").textContent = b.faites;
    $("k-faites-sub").textContent = `sur ${b.prevues} séances prévues`;
    $("k-restantes").textContent = b.restantes;
    $("k-restantes-sub").textContent = `soit ${fmtH(b.restant)} à assurer`;

    // Progression
    $("p-pct").textContent = `${b.pct} %`;
    $("p-restant").textContent = fmtH(b.restant);
    $("p-consomme").textContent = `${fmtH(b.consomme)} consommées`;
    $("p-alloue").textContent = `${fmtH(e.alloue)} alloués`;
    const barre = $("p-barre");
    barre.style.width = `${Math.min(b.pct, 100)}%`;
    barre.className = `bar-fill ${classeBarre(b.pct)}`;

    rendreProfesseur(e, p);
    rendreSeances(e, b);
  }

  function rendreProfesseur(e, p) {
    // « Pr. Marie Ngo » -> « MN »
    const initiales = p.nom.replace(/^(Pr\.|Dr\.)\s*/, "").split(" ").map((m) => m[0]).join("");
    $("pr-initiales").textContent = initiales;
    $("pr-nom").textContent = p.nom;
    $("pr-titre").textContent = p.titre;
    $("pr-dept").textContent = p.departement;

    const email = $("pr-email");
    email.textContent = p.email;
    email.href = `mailto:${p.email}`;
    const tel = $("pr-tel");
    tel.textContent = p.telephone;
    tel.href = `tel:${p.telephone.replaceAll(" ", "")}`;

    const conteneur = $("pr-autres");
    conteneur.replaceChildren();
    const autres = ENSEIGNEMENTS.filter((x) => x.prof === e.prof && x.id !== e.id);

    if (autres.length === 0) {
      conteneur.append(el("span", "empty-text", "Aucun autre enseignement."));
    }
    autres.forEach((x) => {
      const puce = el("button", "chip", `${x.matiere} · ${x.classe}`);
      puce.type = "button";
      puce.addEventListener("click", () => naviguer(`${x.classe}/${x.id}`));
      conteneur.append(puce);
    });
  }

  function rendreSeances(e, b) {
    $("s-resume").textContent = `${pluriel(b.faites, "séance validée", "séances validées")}`;

    const tbody = $("tb-faites");
    tbody.replaceChildren();
    e.faites.forEach((iso, i) => {
      const tr = el("tr");
      tr.append(el("td", "", `Séance ${i + 1}`), el("td", "", dateComplete(iso)), el("td", "num", fmtH(e.duree)));
      tbody.append(tr);
    });
    $("s-total").textContent = fmtH(b.consomme);

    $("s-restantes").textContent = b.restantes > 0
      ? `Il reste ${pluriel(b.restantes, "séance", "séances")} (${fmtH(b.restant)}) pour consommer l'intégralité du crédit.`
      : "Le crédit alloué est entièrement consommé.";

    const attente = $("s-attente");
    attente.hidden = e.enAttente === 0;
    attente.textContent = e.enAttente === 1
      ? "1 séance en attente de validation n'est pas encore décomptée."
      : `${e.enAttente} séances en attente de validation ne sont pas encore décomptées.`;
  }

  // ---------- Affichage de l'étape courante ----------
  let premierAffichage = true;

  function afficher() {
    const { classe, ens } = etatDepuisAdresse();
    const etape = ens ? 3 : classe ? 2 : 1;

    [1, 2, 3].forEach((n) => { $(`etape-${n}`).hidden = n !== etape; });
    majEtapes(etape, classe, ens);

    if (etape === 1) rendreClasses();
    if (etape === 2) rendreMatieres(classe);
    if (etape === 3) rendreRapport(ens);

    if (!premierAffichage) {
      window.scrollTo({ top: 0 });
      $(`titre-${etape}`).focus({ preventScroll: true });   // utile pour les lecteurs d'écran
    }
    premierAffichage = false;
  }

  // ---------- Événements ----------
  window.addEventListener("hashchange", afficher);
  $("retour-classes").addEventListener("click", () => naviguer(""));
  $("retour-matieres").addEventListener("click", () => naviguer(etatDepuisAdresse().classe));

  afficher();
})();