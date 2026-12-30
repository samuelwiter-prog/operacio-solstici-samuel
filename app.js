/*
  Operació Solstici — Lògica de l'aplicació
  Clau: operacio_solstici_estat
  Esquema JSON de l'estat inicial:
  {
    "districteActiu": "Tots",
    "prioritatActiva": "Totes",
    "cerca": "",
    "ordreActiu": "cap",
    "tornActiu": 1,
    "tema": "nit",
    "enllestides": [],
    "inventari": { "llacos": 8, "mantes": 5, "torxes": 5 },
    "historial": [],
    "notes": ""
  }
*/


const CLAU_ESTAT = "operacio_solstici_estat";

const SELECTORS_INVENTARI = {
  llacos: "#estocLlacos",
  mantes: "#estocMantes",
  torxes: "#estocTorxes"
};

// Estat inicial de la nit.
let estat = {
  districteActiu: "Tots",
  prioritatActiva: "Totes",
  cerca: "",
  ordreActiu: "cap",
  tornActiu: 1,
  tema: "nit",
  enllestides: [],
  inventari: {
    llacos: INVENTARI_INICIAL.llacos,
    mantes: INVENTARI_INICIAL.mantes,
    torxes: INVENTARI_INICIAL.torxes
  },
  historial: [],
  notes: ""
};

function carregarEstat() {
  // Llegeix i valida l'estat desat a localStorage i actualitza els camps valids d'estat.

  let text_desat = localStorage.getItem(CLAU_ESTAT);

  if (!text_desat) {
    return;
  }


  let dades;

  try {
    dades = JSON.parse(text_desat);
  } catch (error) {
    return;
  }

  if (!dades || typeof dades !== "object") {
    return;
  }


  if (DISTRICTES.indexOf(dades.districteActiu) !== -1) {
    estat.districteActiu = dades.districteActiu;
  }
  
  if (PRIORITATS.indexOf(dades.prioritatActiva) !== -1) {
    estat.prioritatActiva = dades.prioritatActiva;
  }

  if (ORDENACIONS.indexOf(dades.ordreActiu) !== -1) {
    estat.ordreActiu = dades.ordreActiu
  }

  if (typeof dades.cerca === "string") {
    estat.cerca = dades.cerca;
  }

  if (typeof dades.notes === "string") {
    estat.notes = dades.notes;
  }

  if (dades.tornActiu === 1 || dades.tornActiu === 2 || dades.tornActiu === 3) {
    estat.tornActiu = dades.tornActiu;
  }

  if (dades.tema === "nit" || dades.tema === "clar") {
    estat.tema = dades.tema;
  }

  if (Array.isArray(dades.enllestides)) {
    estat.enllestides = dades.enllestides;
  }

  if (Array.isArray(dades.historial)) {
    estat.historial = dades.historial;
  }

  if (dades.inventari && typeof dades.inventari === "object") {
  for (const clau of CLAUS_INVENTARI) {
    let quantitat = dades.inventari[clau];
    if (typeof quantitat === "number" && quantitat >= 0) {
      estat.inventari[clau] = quantitat;
    }
  }
}


}

function desarEstat() {
  // Converteix l'estat actual a text JSON i el desa a localStorage.

  let text_estat = JSON.stringify(estat);
  localStorage.setItem(CLAU_ESTAT, text_estat);

}

function esEnllestida(id) {
  // TODO 7: Retorna true si l'id és a estat.enllestides. Pots fer servir indexOf.
}

function trobarCarta(id) {
  // TODO 7: Recorre CARTES amb for...of i retorna la carta amb aquest id.
  // Si no existeix, retorna null.
}

function calcularCarregaTorn(torn) {
  // Calcula i retorna el pes total en kg de les cartes enllestides d'un torn concret; no modifica estat.

  let suma = 0;
  for (const carta of CARTES) {
    if (carta.torn === torn && estat.enllestides.indexOf(carta.id) !== -1) {
      suma = suma + carta.pesKg;
    }
  }
  return suma;

}


function pintarResum() {
  // Calcula els totals de la nit i els pinta al resum del DOM; no modifica estat ni retorna res.

  let total = CARTES.length;
  let enllestides = estat.enllestides.length;
  let pendents = total - enllestides;
  let pesPendent = 0;

  for (const carta of CARTES) {
    if (estat.enllestides.indexOf(carta.id) === -1) {
      pesPendent = pesPendent + carta.pesKg;
    }
  }

  let carrega = calcularCarregaTorn(estat.tornActiu);

  document.querySelector("#totalCartes").textContent = total;
  document.querySelector("#totalEnllestides").textContent = enllestides;
  document.querySelector("#totalPendents").textContent = pendents;
  document.querySelector("#pesPendent").textContent = pesPendent;
  document.querySelector("#carregaTorn").textContent = carrega + " / " + CAPACITAT_TORN;

}



function pintarInventari() {
  // Actualitza al DOM l'estoc restant de cada material de l'inventari; no modifica estat ni retorna res.

  for (const clau of CLAUS_INVENTARI) {
    document.querySelector(SELECTORS_INVENTARI[clau]).textContent = estat.inventari[clau];
  }

}

function pintarProgresDistrictes() {
  // Compta i pinta al DOM el progrés i el pes pendent de cada districte; no modifica estat ni retorna res.

  let llista = document.querySelector("#progresDistrictes"); 
  llista.textContent = "";

  for (const districte of DISTRICTES) {
    if (districte === "Tots") {
      continue;
    }

    let total = 0;
    let enllestides = 0;
    let pesPendent = 0;

    for (const carta of CARTES) {

      if (carta.districte === districte) {
        total = total + 1;

        if (estat.enllestides.indexOf(carta.id) !== -1) {
          enllestides = enllestides + 1;

        } else {
          pesPendent = pesPendent + carta.pesKg;
        }
      }
    }
    let item = document.createElement("li");
    item.className = "progres__item";

    let nom = document.createElement("span");
    nom.className = "progres__nom";
    nom.textContent = districte;

    let detall = document.createElement("span");
    detall.className = "progres__detall";
    detall.textContent = enllestides + " / " + total + " enllestides · " + pesPendent + " kg pendents";

    item.appendChild(nom);
    item.appendChild(detall);
    llista.appendChild(item);
  }

}

function pintarHistorial() {
  // Pinta al DOM la llista d'accions de l'historial o un avís si està buit; no modifica estat ni retorna res.

  let llista = document.querySelector("#llistaHistorial")
  llista.textContent = "";

  if (estat.historial.length) === 0 {

    let itemBuit = document.createElement("li");
    itemBuit.className = "historial__buit";
    itemBuit.textContent = "Encara no hi ha cap acció registrada.";
    llista.appendChild(itemBuit);

  } else {
    
    for (const accio of estat.historial) {
      let item = document.createElement("li");
      item.textContent = accio;
      llista.appendChild(item);
    }
  }
}


function ordenarCartes(llista) {
  // Ordena una llista de cartes per prioritat o pes sense modificar estat i retorna la llista ordenada.
  

  if (estat.ordreActiu === "cap") {
    return llista;
  }


  let resultat = [];

  if (estat.ordreActiu === "prioritat") {

    let ordrePrioritats = ["alta", "mitjana", "baixa"];

    for (const nivell of ordrePrioritats) {

      for (const carta of llista) {
        if (carta.prioritat === nivell) {
          resultat.push(carta);
        }
      }
    }
    return resultat;
  }


  if (estat.ordreActiu === "pes") {

    let ordrePesos = [6, 5, 4, 3, 2, 1];

    for (const pes of ordrePesos) {

      for (const carta of llista) {
        if (carta.pesKg === pes) {
          resultat.push(carta);
        }
      }
    }
    return resultat;
  }


}


function pintarCartes() {
  // Filtra, ordena i pinta les targetes del torn actiu al DOM. No modifica estat ni retorna res.


  const llista = document.querySelector("#llistaCartes");
  llista.textContent = "";

  let cartes_filtrades = []

  for (const carta of CARTES) {
    if (carta.torn !== estat.tornActiu) {
      continue;
    }
    if (estat.districteActiu !== "Tots" && carta.districte !== estat.districteActiu) {
      continue;
    }
    if (estat.prioritatActiva !== "Totes" && carta.prioritat !== estat.prioritatActiva) {
      continue;
    }
    
    let text_cerca = estat.cerca.trim().toLowerCase();

    if (text_cerca !== "") {
      let dest = carta.destinatari.toLowerCase();
      let codi = carta.codi.toLowerCase();
      if (dest.indexOf(text_cerca) === -1 && codi.indexOf(text_cerca) === -1) {
        continue;
      }
    } 

    cartes_filtrades.push(carta)
  }
  
  let cartes_ordenades = ordenarCartes(cartes_filtrades)

  for (const carta of cartes_ordenades) {
    const targeta = document.createElement("li");
    targeta.className = "carta";

    const capcalera = document.createElement("div");
    capcalera.className = "carta__capcalera";

    const codi = document.createElement("span");
    codi.className = "carta__codi";
    codi.textContent = carta.codi;

    const prioritat = document.createElement("span");
    prioritat.className = "carta__prioritat carta__prioritat--" + carta.prioritat;
    prioritat.textContent = "Prioritat " + carta.prioritat;

    capcalera.appendChild(codi);
    capcalera.appendChild(prioritat);

    const destinatari = document.createElement("h3");
    destinatari.className = "carta__destinatari";
    destinatari.textContent = carta.destinatari;

    const detall = document.createElement("p");
    detall.className = "carta__detall";
    detall.textContent =
    carta.districte + " · " + carta.pesKg + " kg · " + NOMS_INVENTARI[carta.requereix];

    const boto = document.createElement("button");
    boto.type = "button";
    boto.className = "boto boto--carta";
    boto.textContent = "Marca com a enllestida";
    if (estat.enllestides.indexOf(carta.id) !== -1) {
      boto.textContent = "Desfés";
      targeta.classList.add("carta--enllestida");
      boto.setAttribute("aria-label", "Desfés " + carta.destinatari);
    } else {
      boto.textContent = "Marca com a enllestida";
      boto.setAttribute("aria-label", "Marca com a enllestida " + carta.destinatari);
    }

    targeta.appendChild(capcalera);
    targeta.appendChild(destinatari);
    targeta.appendChild(detall);
    targeta.appendChild(boto);
    llista.appendChild(targeta);

  }

  const missatge = document.querySelector("#missatgeEstat");
  if (cartes_ordenades.length === 0) {
    missatge.textContent = "No s'ha trobat cap carta amb aquests filtres.";
  }  else {
    missatge.textContent = "";
  }


}


function canviarDistricte(event) {
  // TODO 6: estat.districteActiu = event.target.value; desa i repinta.
}

function canviarPrioritat(event) {
  // TODO 6: estat.prioritatActiva = event.target.value; desa i repinta.
}

function canviarCerca(event) {
  // TODO 6: estat.cerca = event.target.value; desa i repinta.
}

function canviarTorn(event) {
  // TODO 6: estat.tornActiu = Number(event.target.value); desa i repinta
  // el resum i les cartes (també la càrrega del torn).
}

function canviarOrdre(event) {
  // TODO 6: estat.ordreActiu = event.target.value; desa i repinta les cartes.
}

function canviarNotes(event) {
  // TODO 10: estat.notes = event.target.value; desa l'estat.
}

function aplicarTema() {
  // TODO 8: Posa l'atribut data-tema a document.documentElement amb estat.tema
  // i actualitza aria-pressed de #botoTema ("true" si "clar", "false" si "nit").
}

function canviarTema() {
  // TODO 8: Alterna estat.tema entre "nit" i "clar", desa i aplica el tema.
}

function registrarAccio(text) {
  // TODO 7: Afegeix text a estat.historial i conserva només les 8 últimes accions.
}

function alternarEnllestida(id) {
  // TODO 7: Busca la carta amb trobarCarta(id). Si no existeix, surt.
  // Si ja és enllestida: treu l'id de estat.enllestides, retorna 1 unitat
  // del seu material a estat.inventari i registra l'acció "Desfeta...".
  // Si no és enllestida, comprova abans:
  //   1) capacitat: calcularCarregaTorn(estat.tornActiu) + carta.pesKg
  //      no pot superar CAPACITAT_TORN. Si supera, escriu un missatge clar
  //      a #missatgeEstat i no canviïs res més.
  //   2) inventari: estat.inventari[carta.requereix] ha de ser > 0.
  //      Si és 0, escriu un missatge clar a #missatgeEstat i no canviïs res més.
  // Si passa les dues regles: resta 1 al material, afegeix l'id a
  // estat.enllestides i registra l'acció "Enllestida...".
  // Després: desa i torna a pintar resum, inventari, progrés, historial i cartes.
}

function reiniciarNit() {
  // TODO 9: Torna a l'estat inicial de partida (filtres, cerca, ordre, torn 1,
  // enllestides, inventari inicial, historial i notes) però CONSERVA estat.tema.
  // Desa, sincronitza controls, aplica tema, repinta tots els panells
  // i buida #informeNit i #missatgeEstat.
}

function construirInforme() {
  // TODO 11: Retorna un text amb:
  //   - títol "INFORME DE LA NIT — OPERACIÓ SOLSTICI"
  //   - resum: cartes, enllestides, pendents i pes pendent
  //   - detall per torn 1, 2 i 3: enllestides i "X / 25 kg"
  //   - detall per districte (sense "Tots"): "X / Y enllestides"
  //   - inventari restant amb NOMS_INVENTARI
  //   - historial o "Sense accions registrades."
  // Calcula-ho tot amb bucles for...of, sense map/filter/reduce.
}

function generarInforme() {
  // TODO 11: Escriu construirInforme() a #informeNit amb textContent.
}

function sincronitzarControls() {
  document.querySelector("#filtreDistricte").value = estat.districteActiu;
  document.querySelector("#filtrePrioritat").value = estat.prioritatActiva;
  document.querySelector("#filtreTorn").value = String(estat.tornActiu);
  document.querySelector("#filtreOrdre").value = estat.ordreActiu;
  document.querySelector("#cercaDestinatari").value = estat.cerca;
  document.querySelector("#notesGuarda").value = estat.notes;
}

function iniciar() {
  document.querySelector("#filtreDistricte").addEventListener("change", canviarDistricte);
  document.querySelector("#filtrePrioritat").addEventListener("change", canviarPrioritat);
  document.querySelector("#filtreTorn").addEventListener("change", canviarTorn);
  document.querySelector("#filtreOrdre").addEventListener("change", canviarOrdre);
  document.querySelector("#cercaDestinatari").addEventListener("input", canviarCerca);
  document.querySelector("#notesGuarda").addEventListener("input", canviarNotes);
  document.querySelector("#botoTema").addEventListener("click", canviarTema);
  document.querySelector("#botoReiniciar").addEventListener("click", reiniciarNit);
  document.querySelector("#botoInforme").addEventListener("click", generarInforme);

  carregarEstat();
  sincronitzarControls();
  aplicarTema();
  pintarResum();
  pintarInventari();
  pintarProgresDistrictes();
  pintarHistorial();
  pintarCartes();
}

iniciar();
