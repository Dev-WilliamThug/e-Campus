/* Récapitulatif horaire : prototype.
   Toutes les données sont écrites en dur, rien n'est enregistré. */
(() => {
  "use strict";

  // ---------- Données fictives ----------
  const FIN_SEMESTRE = "2025-01-31";

  const CLASSES = {
    "L1-FR": "Licence 1 · Francophone",
    "L1-EN": "Licence 1 · Anglophone",
    "L2-FR": "Licence 2 · Francophone",
    "L2-EN": "Licence 2 · Anglophone",
    "L3-FR": "Licence 3 · Francophone",
    "L3-EN": "Licence 3 · Anglophone"
  };

  // credit = volume horaire alloué à l'enseignement pour le semestre (en heures)
  const ENSEIGNEMENTS = [
    { id: 1, matiere: "Algorithmique",              classe: "L2-FR", enseignant: "Pr. Marie Ngo",     credit: 30 },
    { id: 2, matiere: "Programmation",              classe: "L2-FR", enseignant: "Pr. Marie Ngo",     credit: 30 },
    { id: 3, matiere: "Bases de données",           classe: "L2-FR", enseignant: "Dr. Alain Tchoumi", credit: 30 },
    { id: 4, matiere: "Réseaux",                    classe: "L2-FR", enseignant: "Dr. Alain Tchoumi", credit: 24 },
    { id: 5, matiere: "Anglais technique",          classe: "L2-FR", enseignant: "Pr. Nadia Essono",  credit: 20 },
    { id: 6, matiere: "Anglais technique",          classe: "L1-FR", enseignant: "Pr. Nadia Essono",  credit: 20 },
    { id: 7, matiere: "Introduction à l'informatique", classe: "L1-FR", enseignant: "Dr. Paul Kamga", credit: 30 }
  ];

  const PERIODES = {
    semestre:  { libelle: "Semestre 1 · 2024-2025",             debut: "2024-09-09", fin: FIN_SEMESTRE },
    septembre: { libelle: "Septembre 2024",                      debut: "2024-09-01", fin: "2024-09-30" },
    octobre:   { libelle: "Octobre 2024",                        debut: "2024-10-01", fin: "2024-10-31" },
    semaine:   { libelle: "Semaine du 14 au 18 octobre 2024",    debut: "2024-10-14", fin: "2024-10-18" }
  };

  // statut : "validee" (décomptée des crédits) ou "attente" (en attente de validation)
  const S = (ens, date, debut, fin, statut, notions, travaux = []) =>
    ({ ens, date, debut, fin, statut, notions, travaux });

  const SEANCES = [
    // 1 · Algorithmique (L2-FR)
    S(1, "2024-09-16", "10:30", "12:30", "validee", ["Rappels : variables et types de données", "Structures conditionnelles"]),
    S(1, "2024-09-23", "10:30", "12:30", "validee", ["Boucles : pour, tant que, répéter"],
      [{ titre: "Série d'exercices n°1 sur les boucles", echeance: "2024-09-30" }]),
    S(1, "2024-09-30", "10:30", "12:30", "validee", ["Tableaux à une dimension", "Recherche séquentielle"]),
    S(1, "2024-10-07", "10:30", "12:30", "validee", ["Tris : sélection et à bulles"],
      [{ titre: "TP : implémenter le tri à bulles", echeance: "2024-10-14" }]),
    S(1, "2024-10-14", "10:30", "12:30", "validee", ["Fonctions et passage de paramètres"]),

    // 2 · Programmation (L2-FR)
    S(2, "2024-09-19", "08:00", "10:00", "validee", ["Présentation du langage C#", "Structure d'un programme"]),
    S(2, "2024-09-26", "08:00", "10:00", "validee", ["Types, variables et opérateurs"],
      [{ titre: "Exercices de prise en main de Visual Studio", echeance: "2024-10-03" }]),
    S(2, "2024-10-03", "08:00", "10:00", "validee", ["Structures de contrôle en C#"]),
    S(2, "2024-10-10", "08:00", "10:00", "validee", ["Classes et objets"],
      [{ titre: "Mini-projet : la classe Étudiant", echeance: "2024-10-24" }]),
    S(2, "2024-10-17", "08:00", "10:00", "attente", ["Constructeurs et propriétés"]),

    // 3 · Bases de données (L2-FR)
    S(3, "2024-09-17", "08:00", "10:00", "validee", ["Introduction aux systèmes de gestion de bases de données", "Modèle entité-association"]),
    S(3, "2024-09-24", "08:00", "10:00", "validee", ["Passage au modèle relationnel"],
      [{ titre: "Modéliser une bibliothèque (entité-association)", echeance: "2024-10-01" }]),
    S(3, "2024-10-01", "08:00", "10:00", "validee", ["Algèbre relationnelle"]),
    S(3, "2024-10-08", "08:00", "10:00", "validee", ["SQL : SELECT, WHERE, ORDER BY"],
      [{ titre: "TP SQL n°1 : requêtes de sélection", echeance: "2024-10-15" }]),
    S(3, "2024-10-15", "08:00", "10:00", "validee", ["SQL : jointures et regroupements"]),

    // 4 · Réseaux (L2-FR)
    S(4, "2024-09-18", "14:00", "16:00", "validee", ["Généralités sur les réseaux", "Le modèle OSI"]),
    S(4, "2024-10-02", "14:00", "16:00", "validee", ["Le modèle TCP/IP"],
      [{ titre: "Questions de cours sur TCP/IP", echeance: "2024-10-09" }]),
    S(4, "2024-10-09", "14:00", "16:00", "validee", ["Adressage IPv4"]),
    S(4, "2024-10-16", "14:00", "16:00", "validee", ["Masques et sous-réseaux"],
      [{ titre: "Exercices de découpage en sous-réseaux", echeance: "2024-10-23" }]),

    // 5 · Anglais technique (L2-FR)
    S(5, "2024-09-20", "10:30", "12:30", "validee", ["Vocabulary of computing"]),
    S(5, "2024-09-27", "10:30", "12:30", "validee", ["Reading technical documentation"],
      [{ titre: "Résumé d'un article technique en anglais", echeance: "2024-10-04" }]),
    S(5, "2024-10-04", "10:30", "12:30", "validee", ["Writing a professional email"]),
    S(5, "2024-10-11", "10:30", "12:30", "validee", ["Describing a process : the passive voice"],
      [{ titre: "Décrire un algorithme en anglais", echeance: "2024-10-18" }]),

    // 6 · Anglais technique (L1-FR)
    S(6, "2024-09-20", "08:00", "10:00", "validee", ["Greetings and introductions"]),
    S(6, "2024-10-04", "08:00", "10:00", "validee", ["Describing your studies"],
      [{ titre: "Présentation orale de deux minutes", echeance: "2024-10-18" }]),

    // 7 · Introduction à l'informatique (L1-FR)
    S(7, "2024-09-17", "14:00", "16:00", "validee", ["Histoire et évolution de l'informatique"]),
    S(7, "2024-09-24", "14:00", "16:00", "validee", ["Représentation de l'information : le binaire"]),
    S(7, "2024-10-01", "14:00", "16:00", "validee", ["Les composants d'un ordinateur"],
      [{ titre: "Fiche de révision sur le binaire", echeance: "2024-10-08" }])
  ];

  // ---------- Éléments de la page ----------
  const $ = (id) => document.getElementById(id);
  const fClasse = $("f-classe");
  const fEnseignant = $("f-enseignant");
  const fEns = $("f-ens");
  const fPeriode = $("f-periode");
  const fDu = $("f-du");
  const fAu = $("f-au");

  let courant = null;   // dernier récapitulatif calculé (utilisé par l'export CSV)

  // ---------- Utilitaires ----------
  function el(tag, classe, texte) {
    const n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texte !== undefined) n.textContent = texte;
    return n;
  }

  const minutes = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const dureeH = (s) => (minutes(s.fin) - minutes(s.debut)) / 60;
  const nombre = (n) => String(Math.round(n * 100) / 100).replace(".", ",");
  const fmtH = (n) => `${nombre(n)} h`;

  const date = (iso) => new Date(`${iso}T00:00:00`);
  const dateCourte = (iso) => date(iso).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
  const dateLongue = (iso) => date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

  const libelleEns = (e) => `${e.matiere} · ${e.classe}`;
  const somme = (liste, f) => liste.reduce((t, x) => t + f(x), 0);

  function ligneVide(tbody, colonnes, texte) {
    const tr = el("tr");
    const td = el("td", "empty-text", texte);
    td.colSpan = colonnes;
    tr.append(td);
    tbody.append(tr);
  }

  // ---------- Filtres ----------
  function initialiserFiltres() {
    Object.entries(CLASSES).forEach(([code, lib]) => fClasse.append(new Option(lib, code)));

    [...new Set(ENSEIGNEMENTS.map((e) => e.enseignant))]
      .sort()
      .forEach((nom) => fEnseignant.append(new Option(nom, nom)));

    majListeEnseignements();
  }

  // La liste des enseignements dépend de la classe et de l'enseignant choisis
  function majListeEnseignements() {
    const precedent = fEns.value;
    fEns.replaceChildren(new Option("Tous les enseignements", ""));

    ENSEIGNEMENTS
      .filter((e) => (!fClasse.value || e.classe === fClasse.value)
                  && (!fEnseignant.value || e.enseignant === fEnseignant.value))
      .forEach((e) => fEns.append(new Option(libelleEns(e), e.id)));

    fEns.value = precedent;
    if (fEns.selectedIndex === -1) fEns.value = "";   // l'ancien choix n'existe plus
  }

  function periodeChoisie() {
    if (fPeriode.value === "perso") {
      const debut = fDu.value;
      const fin = fAu.value;
      if (!debut || !fin || debut > fin) return null;
      return { libelle: `Du ${dateLongue(debut)} au ${dateLongue(fin)}`, debut, fin };
    }
    return PERIODES[fPeriode.value];
  }

  function criteres() {
    const parties = [];
    if (fClasse.value) parties.push(CLASSES[fClasse.value]);
    if (fEnseignant.value) parties.push(fEnseignant.value);
    if (fEns.value) parties.push(libelleEns(ENSEIGNEMENTS.find((e) => e.id === Number(fEns.value))));
    return parties.length ? parties.join(" · ") : "Tous les enseignements";
  }

  // ---------- Calcul ----------
  function calculer(periode) {
    const enseignements = ENSEIGNEMENTS.filter((e) =>
      (!fClasse.value || e.classe === fClasse.value) &&
      (!fEnseignant.value || e.enseignant === fEnseignant.value) &&
      (!fEns.value || e.id === Number(fEns.value)));

    const ids = new Set(enseignements.map((e) => e.id));
    const seancesEns = SEANCES.filter((s) => ids.has(s.ens));

    const seances = seancesEns
      .filter((s) => s.date >= periode.debut && s.date <= periode.fin)
      .sort((a, b) => (a.date + a.debut).localeCompare(b.date + b.debut));

    // Crédit consommé = séances validées depuis le début du semestre jusqu'à la fin de la période
    const credits = enseignements.map((e) => {
      const consomme = somme(
        seancesEns.filter((s) => s.ens === e.id && s.statut === "validee" && s.date <= periode.fin),
        dureeH
      );
      return { ens: e, alloue: e.credit, consomme, restant: e.credit - consomme };
    });

    return { periode, enseignements, seances, credits };
  }

  // ---------- Affichage ----------
  function afficher(r) {
    const validees = r.seances.filter((s) => s.statut === "validee");
    const enAttente = r.seances.length - validees.length;

    $("rapport-titre").textContent = `Récapitulatif · ${criteres()}`;
    $("rapport-periode").textContent = r.periode.libelle;
    $("print-criteres").textContent = `${criteres()} — ${r.periode.libelle}`;
    $("print-date").textContent = `Édité le ${dateLongue(new Date().toISOString().slice(0, 10))}`;

    afficherChiffres(r, validees, enAttente);
    afficherSeances(r, validees);
    afficherNotions(r);
    afficherTravaux(r);
    afficherCredits(r);
  }


  const classeBarre = (pct) => (pct >= 100 ? "danger" : pct >= 85 ? "warn" : "");

  function afficherSeances(r, validees) {
    const tbody = $("tb-seances");
    tbody.replaceChildren();

    if (r.seances.length === 0) {
      ligneVide(tbody, 7, "Aucune séance sur cette période.");
    }

    r.seances.forEach((s) => {
      const e = r.enseignements.find((x) => x.id === s.ens);
      const tr = el("tr");

      tr.append(
        el("td", "", dateCourte(s.date)),
        el("td", "", `${s.debut} – ${s.fin}`),
        el("td", "", e.matiere),
        el("td", "", e.classe),
        el("td", "", e.enseignant),
        el("td", "num", fmtH(dureeH(s)))
      );

      const statut = el("td");
      statut.append(s.statut === "validee"
        ? el("span", "tag tag-ok", "Validée")
        : el("span", "tag tag-wait", "En attente"));
      tr.append(statut);

      tbody.append(tr);
    });

    $("tot-heures").textContent = fmtH(somme(validees, dureeH));
  }

  function afficherNotions(r) {
    const conteneur = $("liste-notions");
    conteneur.replaceChildren();

    r.enseignements.forEach((e) => {
      const seances = r.seances.filter((s) => s.ens === e.id);
      if (seances.length === 0) return;

      const groupe = el("div", "groupe");
      const titre = el("div", "groupe-titre", libelleEns(e));
      titre.append(el("span", "groupe-sub", e.enseignant));
      groupe.append(titre);

      const liste = el("ul", "timeline");
      seances.forEach((s) => {
        const li = el("li");

        const entete = el("div", "li-date", dateCourte(s.date));
        if (s.statut !== "validee") entete.append(el("span", "tag tag-wait", "En attente"));

        const corps = el("div", "li-body");
        s.notions.forEach((n) => corps.append(el("span", "", n)));

        li.append(entete, corps);
        liste.append(li);
      });

      groupe.append(liste);
      conteneur.append(groupe);
    });

    if (!conteneur.hasChildNodes()) {
      conteneur.append(el("p", "empty-text", "Aucune notion enregistrée sur cette période."));
    }
  }

  function afficherTravaux(r) {
    const conteneur = $("liste-travaux");
    conteneur.replaceChildren();

    const travaux = [];
    r.seances.forEach((s) => {
      const e = r.enseignements.find((x) => x.id === s.ens);
      s.travaux.forEach((t) => travaux.push({ ...t, donneLe: s.date, ens: e }));
    });
    travaux.sort((a, b) => a.echeance.localeCompare(b.echeance));

    travaux.forEach((t) => {
      const bloc = el("div", "travail");
      bloc.append(
        el("div", "travail-titre", t.titre),
        el("div", "travail-meta", `${libelleEns(t.ens)} · ${t.ens.enseignant}`),
        el("div", "travail-meta", `Donné le ${dateCourte(t.donneLe)}`),
        el("span", "due", `À rendre le ${dateLongue(t.echeance)}`)
      );
      conteneur.append(bloc);
    });

    if (travaux.length === 0) {
      conteneur.append(el("p", "empty-text", "Aucun travail donné sur cette période."));
    }
  }

  function afficherCredits(r) {
    const tbody = $("tb-credits");
    tbody.replaceChildren();

    r.credits.forEach((c) => {
      const pct = c.alloue ? Math.round((c.consomme / c.alloue) * 100) : 0;
      const tr = el("tr");

      const nom = el("td", "", c.ens.matiere);
      nom.append(el("span", "sub", c.ens.classe));

      const progression = el("td");
      const cellule = el("div", "bar-cell");
      const barre = el("div", "bar");
      const remplissage = el("div", `bar-fill ${classeBarre(pct)}`);
      remplissage.style.width = `${Math.min(pct, 100)}%`;
      barre.append(remplissage);
      cellule.append(barre, el("span", "", `${pct} %`));
      progression.append(cellule);

      tr.append(
        nom,
        el("td", "", c.ens.enseignant),
        el("td", "num", fmtH(c.alloue)),
        el("td", "num", fmtH(c.consomme)),
        el("td", "num", fmtH(c.restant)),
        progression
      );
      tbody.append(tr);
    });

    const alloue = somme(r.credits, (c) => c.alloue);
    const consomme = somme(r.credits, (c) => c.consomme);
    $("tc-alloue").textContent = fmtH(alloue);
    $("tc-consomme").textContent = fmtH(consomme);
    $("tc-restant").textContent = fmtH(alloue - consomme);
  }

  // ---------- Mise à jour de la page ----------
  function rafraichir() {
    const perso = fPeriode.value === "perso";
    $("box-du").hidden = !perso;
    $("box-au").hidden = !perso;

    const periode = periodeChoisie();
    $("periode-erreur").hidden = !(perso && fDu.value && fAu.value && fDu.value > fAu.value);

    if (!periode) {                       // dates personnalisées incomplètes ou incohérentes
      $("rapport").hidden = true;
      $("etat-vide").hidden = true;
      courant = null;
      return;
    }

    const r = calculer(periode);
    courant = r;

    const aucun = r.enseignements.length === 0;
    $("etat-vide").hidden = !aucun;
    $("rapport").hidden = aucun;
    if (!aucun) afficher(r);
  }

  // ---------- Export CSV ----------
  function exporterCSV() {
    if (!courant) return;

    const q = (v) => `"${String(v).replaceAll('"', '""')}"`;
    const lignes = [["Date", "Début", "Fin", "Durée (h)", "Enseignement", "Classe", "Enseignant", "Statut", "Notions vues", "Travaux donnés"]];

    courant.seances.forEach((s) => {
      const e = courant.enseignements.find((x) => x.id === s.ens);
      lignes.push([
        s.date, s.debut, s.fin, nombre(dureeH(s)),
        e.matiere, e.classe, e.enseignant,
        s.statut === "validee" ? "Validée" : "En attente",
        s.notions.join(" | "),
        s.travaux.map((t) => t.titre).join(" | ")
      ]);
    });

    // BOM + point-virgule : s'ouvre correctement dans Excel en français
    const contenu = "\uFEFF" + lignes.map((l) => l.map(q).join(";")).join("\r\n");
    const lien = document.createElement("a");
    lien.href = URL.createObjectURL(new Blob([contenu], { type: "text/csv;charset=utf-8" }));
    lien.download = "recapitulatif-horaire.csv";
    document.body.append(lien);
    lien.click();
    lien.remove();
    URL.revokeObjectURL(lien.href);
  }

  // ---------- Événements ----------
  fClasse.addEventListener("change", () => { majListeEnseignements(); rafraichir(); });
  fEnseignant.addEventListener("change", () => { majListeEnseignements(); rafraichir(); });
  fEns.addEventListener("change", rafraichir);

  fPeriode.addEventListener("change", () => {
    if (fPeriode.value === "perso" && !fDu.value && !fAu.value) {
      fDu.value = PERIODES.octobre.debut;     // valeurs de départ pratiques
      fAu.value = PERIODES.octobre.fin;
    }
    rafraichir();
  });
  fDu.addEventListener("change", rafraichir);
  fAu.addEventListener("change", rafraichir);

  $("btn-reset").addEventListener("click", () => {
    fClasse.value = "";
    fEnseignant.value = "";
    fPeriode.value = "octobre";
    majListeEnseignements();
    rafraichir();
  });

  $("btn-imprimer").addEventListener("click", () => window.print());
  $("btn-csv").addEventListener("click", exporterCSV);

  // ---------- Démarrage ----------
  initialiserFiltres();
  rafraichir();
})();