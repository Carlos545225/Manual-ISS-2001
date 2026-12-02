/* ==========================================================================
   HOMOLOGADOR CUPS A ISS 2001 & MANUAL ISS 2001 PURO — ACUERDO 256 DE 2001
   Motor Exacto Artículos 59–85 · Tablero, Homologador, Manual Solo y Liquidador
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. TARIFAS OFICIALES EXACTAS DEL ACUERDO 256 DE 2001 (MANUAL ISS 2001)
// --------------------------------------------------------------------------
const ISS_RULES = {
  // Artículo 59
  HONORARIOS: {
    ESP: 1270,      // S41101 Especialistas clínicas quirúrgicas / ginecoobstétricas
    ANE: 960,       // S41201 Especialistas en anestesiología
    AYU: 360,       // S41301 Médico ayudante quirúrgico (solo quirófano >= 50 UVR, Art. 63)
    AYU_ESP: 960,   // Art. 63 Parágrafo (>= 450 UVR o código 815101 con especialista)
    GEN: 810        // S41401 Médico u odontólogo general
  },

  // Artículo 77 — Sala de Cirugía (Quirófanos) y de Parto
  SALA_QUIROFANO: [
    { min: 1, max: 20, cod: "S23101", label: "Hasta 20 UVR", val: 12890 },
    { min: 21, max: 30, cod: "S23102", label: "21 a 30 UVR", val: 26790 },
    { min: 31, max: 40, cod: "S23201", label: "31 a 40 UVR", val: 44270 },
    { min: 41, max: 50, cod: "S23202", label: "41 a 50 UVR", val: 55605 },
    { min: 51, max: 60, cod: "S23203", label: "51 a 60 UVR", val: 81175 },
    { min: 61, max: 70, cod: "S23204", label: "61 a 70 UVR", val: 96520 },
    { min: 71, max: 80, cod: "S23205", label: "71 a 80 UVR", val: 114830 },
    { min: 81, max: 90, cod: "S23301", label: "81 a 90 UVR", val: 129655 },
    { min: 91, max: 100, cod: "S23302", label: "91 a 100 UVR", val: 144645 },
    { min: 101, max: 110, cod: "S23303", label: "101 a 110 UVR", val: 148545 },
    { min: 111, max: 130, cod: "S23304", label: "111 a 130 UVR", val: 153075 },
    { min: 131, max: 150, cod: "S23305", label: "131 a 150 UVR", val: 186410 },
    { min: 151, max: 170, cod: "S23306", label: "151 a 170 UVR", val: 204700 },
    { min: 171, max: 200, cod: "S23307", label: "171 a 200 UVR", val: 246970 },
    { min: 201, max: 230, cod: "S23308", label: "201 a 230 UVR", val: 279405 },
    { min: 231, max: 260, cod: "S23309", label: "231 a 260 UVR", val: 318255 },
    { min: 261, max: 290, cod: "S23310", label: "261 a 290 UVR", val: 356455 },
    { min: 291, max: 320, cod: "S23311", label: "291 a 320 UVR", val: 401015 },
    { min: 321, max: 350, cod: "S23312", label: "321 a 350 UVR", val: 445560 },
    { min: 351, max: 380, cod: "S23313", label: "351 a 380 UVR", val: 471015 },
    { min: 381, max: 410, cod: "S23314", label: "381 a 410 UVR", val: 503460 },
    { min: 411, max: 450, cod: "S23315", label: "411 a 450 UVR", val: 548020 },
    { min: 451, max: 999999, cod: "Art.77 P1", label: "> 450 UVR", val: 1410, perUvr: true }
  ],

  // Artículo 79 — Sala de Procedimientos Especial (hasta 200 UVR)
  SALA_ESPECIAL: [
    { min: 1, max: 20, cod: "S22201", val: 6445 },
    { min: 21, max: 30, cod: "S22202", val: 13400 },
    { min: 31, max: 40, cod: "S22203", val: 22395 },
    { min: 41, max: 50, cod: "S22204", val: 27800 },
    { min: 51, max: 60, cod: "S22205", val: 40590 },
    { min: 61, max: 70, cod: "S22206", val: 48260 },
    { min: 71, max: 80, cod: "S22207", val: 57415 },
    { min: 81, max: 90, cod: "S22208", val: 64830 },
    { min: 91, max: 100, cod: "S22209", val: 72325 },
    { min: 101, max: 110, cod: "S22210", val: 74275 },
    { min: 111, max: 130, cod: "S22211", val: 76540 },
    { min: 131, max: 150, cod: "S22212", val: 93210 },
    { min: 151, max: 170, cod: "S22213", val: 102350 },
    { min: 171, max: 200, cod: "S22214", val: 123485 }
  ],

  // Artículo 80 — Sala de Endoscopia (hasta 200 UVR)
  SALA_ENDOSCOPIA: [
    { min: 1, max: 20, cod: "S22224", val: 5160 },
    { min: 21, max: 30, cod: "S22225", val: 10720 },
    { min: 31, max: 40, cod: "S22226", val: 17915 },
    { min: 41, max: 50, cod: "S22227", val: 22240 },
    { min: 51, max: 60, cod: "S22228", val: 32470 },
    { min: 61, max: 70, cod: "S22229", val: 38605 },
    { min: 71, max: 80, cod: "S22230", val: 45930 },
    { min: 81, max: 90, cod: "S22231", val: 51865 },
    { min: 91, max: 100, cod: "S22232", val: 57855 },
    { min: 101, max: 110, cod: "S22233", val: 59420 },
    { min: 111, max: 130, cod: "S22234", val: 61230 },
    { min: 131, max: 150, cod: "S22235", val: 74565 },
    { min: 151, max: 170, cod: "S22236", val: 81880 },
    { min: 171, max: 200, cod: "S22237", val: 98785 }
  ],

  // Artículo 81 — Sala de Procedimientos Básica (hasta 150 UVR)
  SALA_BASICA: [
    { min: 1, max: 20, cod: "S22104", val: 3225 },
    { min: 21, max: 30, cod: "S22105", val: 6695 },
    { min: 31, max: 40, cod: "S22106", val: 11065 },
    { min: 41, max: 50, cod: "S22107", val: 13900 },
    { min: 51, max: 60, cod: "S22108", val: 20295 },
    { min: 61, max: 70, cod: "S22109", val: 24130 },
    { min: 71, max: 80, cod: "S22110", val: 28705 },
    { min: 81, max: 90, cod: "S22111", val: 32415 },
    { min: 91, max: 100, cod: "S22112", val: 36160 },
    { min: 101, max: 110, cod: "S22113", val: 37135 },
    { min: 111, max: 130, cod: "S22114", val: 38270 },
    { min: 131, max: 150, cod: "S22115", val: 46600 }
  ],

  // Artículo 85 — Materiales de Sutura y Curación, Agentes y Gases
  MATERIALES_QX: [
    { min: 1, max: 20, cod: "S55101", val: 31000 },
    { min: 21, max: 30, cod: "S55102", val: 32005 },
    { min: 31, max: 40, cod: "S55103", val: 33110 },
    { min: 41, max: 50, cod: "S55104", val: 45305 },
    { min: 51, max: 60, cod: "S55105", val: 57410 },
    { min: 61, max: 70, cod: "S55106", val: 82315 },
    { min: 71, max: 80, cod: "S55107", val: 88610 },
    { min: 81, max: 90, cod: "S55108", val: 95015 },
    { min: 91, max: 100, cod: "S55109", val: 109205 },
    { min: 101, max: 110, cod: "S55110", val: 123310 },
    { min: 111, max: 130, cod: "S55111", val: 131115 },
    { min: 131, max: 150, cod: "S55112", val: 140120 },
    { min: 151, max: 170, cod: "S55113", val: 152910 }
  ],
  MATERIALES_ESPECIAL: 24270, // S55114 (Art. 85 Par. 2 — Sala Especial / Endoscopia)
  MATERIALES_BASICA: 10350    // S55115 (Art. 85 Par. 3 — Sala Básica / Curaciones)
};

// --------------------------------------------------------------------------
// 2. HIDRATACIÓN DE DATOS (HOMOLOGADOR CUPS 2026 + MANUAL ISS 2001 PURO)
// --------------------------------------------------------------------------
const COB_MAP = ["", "POS", "NO POS"];
const TIPO_MAP = ["UVR", "FIJO", "SIN_TARIFA"];

const normText = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const HOM_DATA = (typeof ISS_HOM_RAW !== "undefined" ? ISS_HOM_RAW : []).map((r, idx) => {
  const sec = (typeof ISS_HOM_SECTIONS !== "undefined" && ISS_HOM_SECTIONS[r[5]]) || "General";
  const traz = (typeof ISS_TRAZ !== "undefined" && ISS_TRAZ[r[8]]) || "";
  const item = {
    id: idx,
    cups: r[0] || "",
    descCups: r[1] || "",
    ref: r[2] || "",
    iss: r[3] || "",
    descIss: r[4] || "",
    sec,
    tipo: TIPO_MAP[r[6]] || "SIN_TARIFA",
    val: r[7] || 0,
    traz,
    cob: COB_MAP[r[9]] || "",
    rips: r[10] || ""
  };
  item._search = normText(`${item.cups} ${item.iss} ${item.ref} ${item.descCups} ${item.descIss} ${item.sec}`);
  return item;
});

const MANUAL_DATA = (typeof ISS_MANUAL_RAW !== "undefined" ? ISS_MANUAL_RAW : []).map((r, idx) => {
  const cap = (typeof ISS_CAPS !== "undefined" && ISS_CAPS[r[0]]) || "I";
  const sec = (typeof ISS_MAN_SECTIONS !== "undefined" && ISS_MAN_SECTIONS[r[5]]) || "General";
  const item = {
    id: idx,
    cap,
    art: r[1] || 0,
    ref: r[2] || "",
    cod: r[3] || "",
    desc: r[4] || "",
    sec,
    tipo: r[6] === 0 ? "UVR" : "FIJO",
    val: r[7] || 0
  };
  item._search = normText(`${item.ref} ${item.cod} ${item.desc} ${item.sec} art ${item.art} cap ${item.cap}`);
  return item;
});

// --------------------------------------------------------------------------
// 3. ESTADO GLOBAL Y UTILIDADES DE FORMATO
// --------------------------------------------------------------------------
const STATE = {
  view: "tablero",
  pctDelta: 0, // 0 = ISS Pleno (sin % aplicado); ej. 30 => ISS + 30% (1.30x)
  globalSala: "QUIROFANO",
  homPage: 1,
  homPageSize: 50,
  homSort: { col: "cups", dir: 1 },
  homFiltered: [],
  missPage: 1,
  missPageSize: 50,
  missSort: { col: "art", dir: 1 },
  missFiltered: [],
  cart: [],
  charts: { esp: null, traz: null, stack: null }
};

function getFactor(pctDelta = STATE.pctDelta) {
  return Math.max(0.01, 1 + (Number(pctDelta) || 0) / 100);
}

function formatPctLabel(pctDelta = STATE.pctDelta) {
  const p = Number(pctDelta) || 0;
  if (p === 0) return "ISS Pleno (+0%)";
  return p > 0 ? `ISS +${p}%` : `ISS ${p}%`;
}

function formatPctFileTag(pctDelta = STATE.pctDelta) {
  const p = Number(pctDelta) || 0;
  if (p === 0) return "ISS_Pleno";
  return p > 0 ? `ISS_mas_${p}pct` : `ISS_menos_${Math.abs(p)}pct`;
}

const exact2 = (n) => Number(((n || 0) + Number.EPSILON).toFixed(2));

const cop = (n) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(exact2(n));

const copExact = cop;

const numFmt = (n) => new Intl.NumberFormat("es-CO").format(n || 0);

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg) {
  const el = document.getElementById("app-toast");
  document.getElementById("app-toast-msg").textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2400);
}

// --------------------------------------------------------------------------
// 4. MOTOR EXACTO DE LIQUIDACIÓN ACUERDO 256 DE 2001
// --------------------------------------------------------------------------
function lookupSala(uvr, salaType) {
  if (uvr <= 0) return { val: 0, cod: "—", note: "" };
  if (salaType === "QUIROFANO") {
    const r = ISS_RULES.SALA_QUIROFANO.find((x) => uvr >= x.min && uvr <= x.max);
    if (!r) return { val: 0, cod: "—", note: "" };
    return {
      val: r.perUvr ? uvr * r.val : r.val,
      cod: r.cod,
      note: r.perUvr ? `${uvr} × $1.410` : r.label
    };
  }
  if (salaType === "ESPECIAL") {
    const r = ISS_RULES.SALA_ESPECIAL.find((x) => uvr >= x.min && uvr <= x.max);
    if (!r) {
      // >200 UVR en Sala Especial no tiene tarifa en Art. 79 -> referencia Quirófano
      const q = lookupSala(uvr, "QUIROFANO");
      return { val: q.val, cod: q.cod, note: ">200 UVR (Quirófano)" };
    }
    return { val: r.val, cod: r.cod, note: "Art. 79" };
  }
  if (salaType === "ENDOSCOPIA") {
    const r = ISS_RULES.SALA_ENDOSCOPIA.find((x) => uvr >= x.min && uvr <= x.max);
    if (!r) {
      const q = lookupSala(uvr, "QUIROFANO");
      return { val: q.val, cod: q.cod, note: ">200 UVR (Quirófano)" };
    }
    return { val: r.val, cod: r.cod, note: "Art. 80" };
  }
  if (salaType === "BASICA") {
    const r = ISS_RULES.SALA_BASICA.find((x) => uvr >= x.min && uvr <= x.max);
    if (!r) {
      const q = lookupSala(uvr, "QUIROFANO");
      return { val: q.val, cod: q.cod, note: ">150 UVR (Quirófano)" };
    }
    return { val: r.val, cod: r.cod, note: "Art. 81" };
  }
  return { val: 0, cod: "—", note: "" };
}

function lookupMateriales(uvr, salaType) {
  if (uvr <= 0) return { val: 0, cod: "—", consumo: false, note: "" };
  if (salaType === "ESPECIAL" || salaType === "ENDOSCOPIA") {
    return { val: ISS_RULES.MATERIALES_ESPECIAL, cod: "S55114", consumo: false, note: "Fijo Sala Esp./Endo." };
  }
  if (salaType === "BASICA") {
    return { val: ISS_RULES.MATERIALES_BASICA, cod: "S55115", consumo: false, note: "Fijo Sala Básica" };
  }
  if (uvr > 170) {
    return { val: 0, cod: "Consumo", consumo: true, note: "Al consumo (>170 UVR)" };
  }
  const r = ISS_RULES.MATERIALES_QX.find((x) => uvr >= x.min && uvr <= x.max);
  return r
    ? { val: r.val, cod: r.cod, consumo: false, note: `Tramo ≤170 UVR (${r.cod})` }
    : { val: 0, cod: "—", consumo: false, note: "" };
}

function liquidateUvr(uvr, opts = {}) {
  const salaType = opts.salaType || STATE.globalSala || "QUIROFANO";
  const regla = opts.regla || "UNICA"; // UNICA | BILATERAL | IGUAL_VIA | DIF_VIA | DIF_ESP
  const cirTipo = opts.cirTipo || "ESP"; // ESP | GEN | NO
  const aneTipo = opts.aneTipo || "SI";  // SI | LOCAL
  const ayuTipo = opts.ayuTipo || "AUTO"; // AUTO | ESP960 | NO
  const salaDesc = typeof opts.salaDesc === "number" ? opts.salaDesc : 0; // 0, 0.2, 0.25, 0.45, 1
  const includeMat = opts.includeMat !== false;
  const pctDelta = typeof opts.pctDelta === "number" ? opts.pctDelta : STATE.pctDelta;
  const code = opts.code || "";

  // Multiplicadores exactos Acuerdo 256 (Art. 64, 65, 66, 67, 77 Par. 5-6, 85 Par. 5)
  let mCir = 1, mAne = 1, mAyu = 1, mSala = 1, mMat = 1;
  const isQxRoom = salaType === "QUIROFANO";

  if (regla === "BILATERAL") {
    mCir = 1.75; mAne = 1.75; mAyu = 1.75;
    mSala = isQxRoom ? 1.75 : 1.0; // Art. 79-81: sin recargo bilateral fuera de quirófano
    mMat = isQxRoom ? 1.75 : 1.0;
  } else if (regla === "IGUAL_VIA") {
    mCir = 0.60; mAne = 0.60; mAyu = 0.60;
    mSala = isQxRoom ? 0.50 : 0.0; // Art. 79-81 Par. 1: solo se cobra sala del mayor UVR
    mMat = isQxRoom ? 0.50 : 0.0;
  } else if (regla === "DIF_VIA") {
    mCir = 0.75; mAne = 0.75; mAyu = 0.75;
    mSala = isQxRoom ? 0.50 : 0.0;
    mMat = isQxRoom ? 0.50 : 0.0;
  } else if (regla === "DIF_ESP") {
    mCir = 1.00; mAne = 0.75; mAyu = 0.50;
    mSala = isQxRoom ? 1.00 : 0.0;
    mMat = isQxRoom ? 1.00 : 0.0;
  }

  // Cirujano (Art. 59)
  const cirRate = cirTipo === "ESP" ? ISS_RULES.HONORARIOS.ESP : cirTipo === "GEN" ? ISS_RULES.HONORARIOS.GEN : 0;
  const cirPleno = uvr * cirRate * mCir;

  // Anestesia (Art. 59 y 61)
  const anePleno = aneTipo === "SI" ? uvr * ISS_RULES.HONORARIOS.ANE * mAne : 0;

  // Ayudantía (Art. 63: únicamente en quirófano y >= 50 UVR; Parágrafo: $960 si >=450 o 815101)
  let ayuRate = 0;
  if (ayuTipo === "ESP960") {
    ayuRate = ISS_RULES.HONORARIOS.AYU_ESP;
  } else if (ayuTipo === "AUTO") {
    if (isQxRoom && uvr >= 50) {
      ayuRate = (uvr >= 450 || code === "815101") ? ISS_RULES.HONORARIOS.AYU_ESP : ISS_RULES.HONORARIOS.AYU;
    }
  }
  const ayuPleno = uvr * ayuRate * mAyu;

  // Derechos de Sala (Art. 77, 79, 80, 81)
  const salaInfo = lookupSala(uvr, salaType);
  const salaPleno = salaDesc >= 1 ? 0 : salaInfo.val * (1 - salaDesc) * mSala;

  // Materiales (Art. 85)
  const matInfo = lookupMateriales(uvr, salaType);
  const matPleno = includeMat && !matInfo.consumo ? matInfo.val * mMat : 0;

  const totalPleno = cirPleno + anePleno + ayuPleno + salaPleno + matPleno;
  const f = getFactor(pctDelta);

  return {
    uvr,
    salaType,
    regla,
    cirRate,
    ayuRate,
    salaInfo,
    matInfo,
    cir: { pleno: cirPleno, net: cirPleno * f },
    ane: { pleno: anePleno, net: anePleno * f },
    ayu: { pleno: ayuPleno, net: ayuPleno * f },
    sal: { pleno: salaPleno, net: salaPleno * f },
    mat: { pleno: matPleno, net: matPleno * f },
    totalPleno,
    totalNet: totalPleno * f
  };
}

function liquidateItem(tipo, val, code = "") {
  if (tipo === "UVR") {
    return liquidateUvr(val, { code }).totalNet;
  }
  if (tipo === "FIJO") {
    return val * getFactor();
  }
  return 0;
}

// --------------------------------------------------------------------------
// 5. NAVEGACIÓN ENTRE VISTAS
// --------------------------------------------------------------------------
const VIEW_ORDER = ["tablero", "homologador", "manual-iss", "quirurgico", "manual"];

function switchView(viewName) {
  STATE.view = viewName;
  document.querySelectorAll(".view-panel").forEach((el) => {
    el.classList.toggle("active-view", el.id === `view-${viewName}`);
  });
  document.querySelectorAll(".dock-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.view === viewName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (viewName === "tablero") renderCharts();
  if (viewName === "quirurgico") {
    renderSimulator();
    renderQxMatrix();
  }
}

// --------------------------------------------------------------------------
// 6. VISTA 1: TABLERO EJECUTIVO + CONSULTA INSTANTÁNEA + APEXCHARTS
// --------------------------------------------------------------------------
function renderDashboard() {
  const totalHom = HOM_DATA.length;
  const uvrItems = HOM_DATA.filter((d) => d.tipo === "UVR");
  const fijoItems = HOM_DATA.filter((d) => d.tipo === "FIJO");
  const mappedCount = uvrItems.length + fijoItems.length;

  document.getElementById("kpi-total").textContent = numFmt(totalHom);
  document.getElementById("kpi-hom-badge").textContent = `${numFmt(mappedCount)} homologados ISS`;
  document.getElementById("kpi-uvr").textContent = numFmt(uvrItems.length);
  document.getElementById("kpi-uvr-pct").textContent = `${((uvrItems.length / totalHom) * 100).toFixed(1)}% · Cap. I`;
  document.getElementById("kpi-fija").textContent = numFmt(fijoItems.length);
  document.getElementById("kpi-fija-pct").textContent = `${((fijoItems.length / totalHom) * 100).toFixed(1)}% · Cap. II–IV`;
  document.getElementById("kpi-manual-puro").textContent = numFmt(MANUAL_DATA.length);

  // Filtros dinámicos del tablero
  const fTipo = document.getElementById("dash-filter-tipo").value;
  const fCob = document.getElementById("dash-filter-cob").value;
  const fRips = document.getElementById("dash-filter-rips").value;
  const fTraz = document.getElementById("dash-filter-traz").value;

  const filtered = HOM_DATA.filter((d) => {
    if (fTipo === "HOMOLOGADOS" && d.tipo === "SIN_TARIFA") return false;
    if (fTipo === "UVR" && d.tipo !== "UVR") return false;
    if (fTipo === "FIJO" && d.tipo !== "FIJO") return false;
    if (fCob !== "TODOS" && d.cob !== fCob) return false;
    if (fRips !== "TODOS" && d.rips !== fRips) return false;
    if (fTraz !== "TODOS" && d.traz !== fTraz) return false;
    return true;
  });

  let sum = 0, cntWithVal = 0, minV = Infinity, maxV = 0;
  for (let i = 0; i < filtered.length; i++) {
    const d = filtered[i];
    if (d.tipo === "SIN_TARIFA") continue;
    const v = liquidateItem(d.tipo, d.val, d.cups);
    sum += v;
    cntWithVal++;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }

  document.getElementById("kpi-filtro-count").textContent = numFmt(filtered.length);
  document.getElementById("kpi-filtro-avg").textContent = `Prom: ${cop(cntWithVal ? sum / cntWithVal : 0)}`;
  document.getElementById("dash-filter-range").textContent = cntWithVal
    ? `${cop(minV)} — ${cop(maxV)}`
    : "$0 — $0";

  renderQuickLookup();
}

let currentQuickItem = null;

function renderQuickLookup() {
  const q = normText(document.getElementById("quick-cups-input").value.trim());
  const matches = q
    ? HOM_DATA.filter((d) => d.cups.toLowerCase() === q || d.iss.toLowerCase() === q || d._search.includes(q))
    : HOM_DATA.slice(0, 1);

  document.getElementById("quick-cups-matches").textContent = `${numFmt(matches.length)} registro${matches.length === 1 ? "" : "s"}`;

  const exact = matches.find((d) => d.cups.toLowerCase() === q || d.iss.toLowerCase() === q) || matches[0];
  currentQuickItem = exact || null;

  const breakdownEl = document.getElementById("qc-uvr-breakdown");
  if (!exact) {
    document.getElementById("qc-cups").textContent = "Sin resultados";
    document.getElementById("qc-tipo").textContent = "—";
    document.getElementById("qc-meta").textContent = "—";
    document.getElementById("qc-desc-cups").textContent = "No se encontró ningún código con ese criterio.";
    document.getElementById("qc-iss").textContent = "—";
    document.getElementById("qc-desc-iss").textContent = "";
    document.getElementById("qc-base").textContent = "—";
    document.getElementById("qc-cop").textContent = "$0";
    breakdownEl.classList.add("hidden");
    return;
  }

  document.getElementById("qc-cups").textContent = exact.cups || exact.iss;
  document.getElementById("qc-tipo").textContent =
    exact.tipo === "UVR" ? "QUIRÚRGICO UVR" : exact.tipo === "FIJO" ? "TARIFA PLENA ($)" : "SIN HOMOLOGAR";
  document.getElementById("qc-meta").textContent = [exact.rips, exact.cob, exact.traz].filter(Boolean).join(" · ") || exact.sec;
  document.getElementById("qc-desc-cups").textContent = exact.descCups;
  document.getElementById("qc-iss").textContent = exact.iss ? `${exact.iss} (Ref. ${exact.ref || "—"})` : "No homologado";
  document.getElementById("qc-desc-iss").textContent = exact.descIss || exact.descCups;

  if (exact.tipo === "UVR") {
    const p = liquidateUvr(exact.val, { code: exact.cups });
    document.getElementById("qc-base").textContent = `${exact.val} UVR · ${formatPctLabel()}`;
    document.getElementById("qc-cop").textContent = cop(p.totalNet);
    breakdownEl.innerHTML = `
      <div class="bg-white rounded-lg p-2 border border-slate-200"><div class="text-slate-500 font-semibold">Cirujano</div><div class="font-mono-num font-bold text-[#0F2C59]">${cop(p.cir.net)}</div></div>
      <div class="bg-white rounded-lg p-2 border border-slate-200"><div class="text-slate-500 font-semibold">Anestesia</div><div class="font-mono-num font-bold text-[#2B6777]">${cop(p.ane.net)}</div></div>
      <div class="bg-white rounded-lg p-2 border border-slate-200"><div class="text-slate-500 font-semibold">Ayudantía</div><div class="font-mono-num font-bold text-slate-700">${cop(p.ayu.net)}</div></div>
      <div class="bg-white rounded-lg p-2 border border-slate-200"><div class="text-slate-500 font-semibold">Sala (${p.salaInfo.cod})</div><div class="font-mono-num font-bold text-[#9E2A2B]">${cop(p.sal.net)}</div></div>
      <div class="bg-white rounded-lg p-2 border border-slate-200"><div class="text-slate-500 font-semibold">Materiales</div><div class="font-mono-num font-bold text-amber-800">${p.matInfo.consumo ? "Al consumo" : cop(p.mat.net)}</div></div>
    `;
    breakdownEl.classList.remove("hidden");
  } else if (exact.tipo === "FIJO") {
    const valNet = exact.val * getFactor();
    document.getElementById("qc-base").textContent = `Pleno ${cop(exact.val)} · ${formatPctLabel()}`;
    document.getElementById("qc-cop").textContent = cop(valNet);
    breakdownEl.classList.add("hidden");
  } else {
    document.getElementById("qc-base").textContent = "Institucional";
    document.getElementById("qc-cop").textContent = "Sin tarifa";
    breakdownEl.classList.add("hidden");
  }
}

function renderCharts() {
  if (typeof ApexCharts === "undefined") return;

  // 1. Top 10 Especialidades UVR
  const counts = {};
  HOM_DATA.forEach((d) => {
    if (d.tipo === "UVR") counts[d.sec] = (counts[d.sec] || 0) + 1;
  });
  const top10 = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  if (STATE.charts.esp) STATE.charts.esp.destroy();
  STATE.charts.esp = new ApexCharts(document.querySelector("#chart-esp-counts"), {
    chart: { type: "bar", height: 300, toolbar: { show: false }, fontFamily: "Plus Jakarta Sans" },
    series: [{ name: "Procedimientos UVR", data: top10.map((x) => x[1]) }],
    xaxis: { categories: top10.map((x) => x[0].slice(0, 22)), labels: { style: { fontSize: "11px" } } },
    plotOptions: { bar: { borderRadius: 6, horizontal: true } },
    colors: ["#0F2C59"],
    dataLabels: { enabled: true, style: { fontSize: "10px" } }
  });
  STATE.charts.esp.render();

  // 2. Donut Trazabilidad
  const trazCounts = { "Exacto (Sin Cambios)": 0, Homologado: 0, "Sin Homologar": 0 };
  HOM_DATA.forEach((d) => {
    if (d.traz === "SIN CAMBIOS") trazCounts["Exacto (Sin Cambios)"]++;
    else if (d.traz === "HOMOLOGADO" || d.traz === "PARAGRAFO") trazCounts.Homologado++;
    else trazCounts["Sin Homologar"]++;
  });

  if (STATE.charts.traz) STATE.charts.traz.destroy();
  STATE.charts.traz = new ApexCharts(document.querySelector("#chart-trazabilidad"), {
    chart: { type: "donut", height: 300, fontFamily: "Plus Jakarta Sans" },
    labels: Object.keys(trazCounts),
    series: Object.values(trazCounts),
    colors: ["#2B6777", "#0F2C59", "#D4A017"],
    legend: { position: "bottom", fontSize: "12px" }
  });
  STATE.charts.traz.render();

  // 3. Stacked Bar Composición por Tramos UVR Clave
  const sampleUvrs = [20, 30, 50, 70, 100, 130, 170, 200, 260, 350, 450];
  const calcList = sampleUvrs.map((u) => liquidateUvr(u, { salaType: "QUIROFANO" }));

  if (STATE.charts.stack) STATE.charts.stack.destroy();
  STATE.charts.stack = new ApexCharts(document.querySelector("#chart-uvr-stack"), {
    chart: { type: "bar", stacked: true, height: 320, toolbar: { show: false }, fontFamily: "Plus Jakarta Sans" },
    series: [
      { name: "Cirujano", data: calcList.map((c) => exact2(c.cir.net)) },
      { name: "Anestesia", data: calcList.map((c) => exact2(c.ane.net)) },
      { name: "Ayudantía", data: calcList.map((c) => exact2(c.ayu.net)) },
      { name: "Sala Quirófano", data: calcList.map((c) => exact2(c.sal.net)) },
      { name: "Materiales", data: calcList.map((c) => exact2(c.mat.net)) }
    ],
    xaxis: { categories: sampleUvrs.map((u) => `${u} UVR`) },
    yaxis: { labels: { formatter: (v) => cop(v) } },
    colors: ["#0F2C59", "#2B6777", "#64748B", "#9E2A2B", "#D4A017"],
    dataLabels: { enabled: false },
    tooltip: { y: { formatter: (v) => cop(v) } }
  });
  STATE.charts.stack.render();
}

// --------------------------------------------------------------------------
// 7. VISTA 2: PLANO HOMOLOGADOR CUPS 2026 ↔ ISS 2001
// --------------------------------------------------------------------------
function populateHomFilters() {
  const sel = document.getElementById("hom-filter-esp");
  const esps = Array.from(new Set(HOM_DATA.map((d) => d.sec))).sort((a, b) => a.localeCompare(b, "es"));
  sel.innerHTML =
    `<option value="TODOS">Especialidad: Todas (${esps.length})</option>` +
    esps.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
}

function renderHomologador(resetPage = false) {
  if (resetPage) STATE.homPage = 1;

  const q = normText(document.getElementById("hom-search").value.trim());
  const fTipo = document.getElementById("hom-filter-tipo").value;
  const fEsp = document.getElementById("hom-filter-esp").value;
  const fRips = document.getElementById("hom-filter-rips").value;
  const fCob = document.getElementById("hom-filter-cob").value;
  const fTraz = document.getElementById("hom-filter-traz").value;

  const list = HOM_DATA.filter((d) => {
    if (fTipo === "HOMOLOGADOS" && d.tipo === "SIN_TARIFA") return false;
    if (fTipo === "UVR" && d.tipo !== "UVR") return false;
    if (fTipo === "FIJO" && d.tipo !== "FIJO") return false;
    if (fTipo === "SIN_TARIFA" && d.tipo !== "SIN_TARIFA") return false;
    if (fEsp !== "TODOS" && d.sec !== fEsp) return false;
    if (fRips !== "TODOS" && d.rips !== fRips) return false;
    if (fCob !== "TODOS" && d.cob !== fCob) return false;
    if (fTraz !== "TODOS" && d.traz !== fTraz) return false;
    return !q || d._search.includes(q);
  });

  // Sort
  const { col, dir } = STATE.homSort;
  list.sort((a, b) => {
    let va, vb;
    if (col === "cop") {
      va = liquidateItem(a.tipo, a.val, a.cups);
      vb = liquidateItem(b.tipo, b.val, b.cups);
      return (va - vb) * dir;
    }
    if (col === "val") return (a.val - b.val) * dir;
    va = String(a[col] || "");
    vb = String(b[col] || "");
    return va.localeCompare(vb, "es") * dir;
  });

  STATE.homFiltered = list;
  document.getElementById("hom-result-badge").textContent = `${numFmt(list.length)} registros`;

  const totalPages = Math.max(1, Math.ceil(list.length / STATE.homPageSize));
  if (STATE.homPage > totalPages) STATE.homPage = totalPages;
  const start = (STATE.homPage - 1) * STATE.homPageSize;
  const end = Math.min(start + STATE.homPageSize, list.length);
  const pageItems = list.slice(start, end);

  document.getElementById("hom-page-info").textContent = list.length
    ? `Mostrando ${numFmt(start + 1)}–${numFmt(end)} de ${numFmt(list.length)}`
    : "0 registros";
  document.getElementById("hom-page-num").textContent = `${numFmt(STATE.homPage)} / ${numFmt(totalPages)}`;
  document.getElementById("hom-prev-btn").disabled = STATE.homPage <= 1;
  document.getElementById("hom-next-btn").disabled = STATE.homPage >= totalPages;

  const tbody = document.getElementById("hom-tbody");
  if (!pageItems.length) {
    tbody.innerHTML = `<tr><td colspan="10" class="px-4 py-10 text-center text-slate-500">Sin resultados para los filtros seleccionados.</td></tr>`;
    return;
  }

  tbody.innerHTML = pageItems
    .map((d) => {
      const hasTar = d.tipo === "UVR" || d.tipo === "FIJO";
      const liq = hasTar ? liquidateItem(d.tipo, d.val, d.cups) : 0;

      const estadoBadge =
        d.traz === "SIN CAMBIOS"
          ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-900">Exacto</span>`
          : d.traz === "HOMOLOGADO"
          ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-900">Homologado</span>`
          : d.traz === "PARAGRAFO"
          ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900">Parágrafo</span>`
          : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-500">Sin homologar</span>`;

      const baseBadge =
        d.tipo === "UVR"
          ? `<span class="font-mono-num px-2 py-0.5 rounded-md text-[11px] font-bold bg-rose-100 text-rose-900">${d.val} UVR</span>`
          : d.tipo === "FIJO"
          ? `<span class="font-mono-num px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-100 text-amber-900">${cop(d.val)}</span>`
          : `<span class="text-slate-400">—</span>`;

      const actions =
        d.tipo === "UVR"
          ? `<div class="inline-flex gap-1">
               <button onclick="openInSimulator('${esc(d.cups)}', ${d.id}, 'hom')" title="Simular UVR" class="px-2 py-1 text-[11px] font-bold rounded-lg bg-rose-50 text-[#9E2A2B] hover:bg-[#9E2A2B] hover:text-white border border-rose-200 transition">UVR</button>
               <button onclick="addToCartFromHom(${d.id})" title="Agregar al Liquidador" class="px-2 py-1 text-[11px] font-bold rounded-lg bg-[#0F2C59] text-white hover:bg-[#1C4480] transition">+</button>
             </div>`
          : d.tipo === "FIJO"
          ? `<button onclick="addToCartFromHom(${d.id})" title="Agregar al Liquidador" class="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-[#0F2C59] text-white hover:bg-[#1C4480] transition">+ Liq.</button>`
          : `<span class="text-[10px] text-slate-400">Instit.</span>`;

      return `
        <tr class="hover:bg-blue-50/40 transition align-top">
          <td class="px-4 py-3 whitespace-nowrap">
            <button onclick="openDetailModal('hom', ${d.id})" class="font-mono-num font-bold text-[#0F2C59] hover:underline">${esc(d.cups)}</button>
            ${d.cob ? `<div class="text-[10px] font-semibold text-slate-400">${esc(d.cob)}</div>` : ""}
          </td>
          <td class="px-4 py-3 text-slate-800 leading-snug max-w-[280px]">${esc(d.descCups)}</td>
          <td class="px-3 py-3 whitespace-nowrap">
            <div class="font-mono-num font-bold text-slate-800">${esc(d.iss || "—")}</div>
            ${d.ref ? `<div class="font-mono-num text-[10px] text-slate-400">Ref. ${esc(d.ref)}</div>` : ""}
          </td>
          <td class="px-4 py-3 text-slate-600 leading-snug max-w-[260px]">${esc(d.descIss || (d.iss ? d.descCups : "—"))}</td>
          <td class="px-3 py-3 text-[11px] text-slate-500 whitespace-nowrap">${esc(d.sec)}</td>
          <td class="px-3 py-3 text-center whitespace-nowrap">${estadoBadge}</td>
          <td class="px-3 py-3 text-right whitespace-nowrap">${baseBadge}</td>
          <td class="px-4 py-3 text-right font-mono-num font-extrabold ${hasTar ? "text-[#0F2C59]" : "text-slate-400"} whitespace-nowrap">${hasTar ? cop(liq) : "—"}</td>
          <td class="px-3 py-3 text-center font-mono-num text-[11px] text-slate-500">${esc(d.rips || "—")}</td>
          <td class="px-3 py-3 text-center whitespace-nowrap">${actions}</td>
        </tr>`;
    })
    .join("");
}

// --------------------------------------------------------------------------
// 8. VISTA 3: MANUAL ISS 2001 SOLO (ACUERDO 256 PURO — SIN HOMOLOGACIÓN)
// --------------------------------------------------------------------------
function populateManualIssFilters() {
  const sel = document.getElementById("miss-filter-sec");
  const secs = Array.from(new Set(MANUAL_DATA.map((d) => d.sec))).sort((a, b) => a.localeCompare(b, "es"));
  sel.innerHTML =
    `<option value="TODOS">Sección: Todas (${secs.length})</option>` +
    secs.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("");

  document.getElementById("miss-kpi-total").textContent = numFmt(MANUAL_DATA.length);
  document.getElementById("miss-kpi-cap1").textContent = numFmt(MANUAL_DATA.filter((d) => d.cap === "I").length);
  document.getElementById("miss-kpi-cap2").textContent = numFmt(MANUAL_DATA.filter((d) => d.cap === "II").length);
  document.getElementById("miss-kpi-cap34").textContent = numFmt(MANUAL_DATA.filter((d) => d.cap === "III" || d.cap === "IV").length);
}

function renderManualIss(resetPage = false) {
  if (resetPage) STATE.missPage = 1;

  const q = normText(document.getElementById("miss-search").value.trim());
  const fCap = document.getElementById("miss-filter-cap").value;
  const fSec = document.getElementById("miss-filter-sec").value;
  const fTipo = document.getElementById("miss-filter-tipo").value;

  const list = MANUAL_DATA.filter((d) => {
    if (fCap !== "TODOS" && d.cap !== fCap) return false;
    if (fSec !== "TODOS" && d.sec !== fSec) return false;
    if (fTipo !== "TODOS" && d.tipo !== fTipo) return false;
    return !q || d._search.includes(q);
  });

  const { col, dir } = STATE.missSort;
  list.sort((a, b) => {
    if (col === "cop") {
      return (liquidateItem(a.tipo, a.val, a.cod) - liquidateItem(b.tipo, b.val, b.cod)) * dir;
    }
    if (col === "val" || col === "art") return (a[col] - b[col]) * dir;
    return String(a[col] || "").localeCompare(String(b[col] || ""), "es") * dir;
  });

  STATE.missFiltered = list;
  document.getElementById("miss-result-badge").textContent = `${numFmt(list.length)} códigos ISS`;

  const totalPages = Math.max(1, Math.ceil(list.length / STATE.missPageSize));
  if (STATE.missPage > totalPages) STATE.missPage = totalPages;
  const start = (STATE.missPage - 1) * STATE.missPageSize;
  const end = Math.min(start + STATE.missPageSize, list.length);
  const pageItems = list.slice(start, end);

  document.getElementById("miss-page-info").textContent = list.length
    ? `Mostrando ${numFmt(start + 1)}–${numFmt(end)} de ${numFmt(list.length)}`
    : "0 códigos";
  document.getElementById("miss-page-num").textContent = `${numFmt(STATE.missPage)} / ${numFmt(totalPages)}`;
  document.getElementById("miss-prev-btn").disabled = STATE.missPage <= 1;
  document.getElementById("miss-next-btn").disabled = STATE.missPage >= totalPages;

  const tbody = document.getElementById("miss-tbody");
  if (!pageItems.length) {
    tbody.innerHTML = `<tr><td colspan="8" class="px-4 py-10 text-center text-slate-500">No se encontraron códigos en el Manual ISS 2001.</td></tr>`;
    return;
  }

  tbody.innerHTML = pageItems
    .map((d) => {
      const liq = liquidateItem(d.tipo, d.val, d.cod);
      const baseBadge =
        d.tipo === "UVR"
          ? `<span class="font-mono-num px-2 py-0.5 rounded-md text-[11px] font-bold bg-rose-100 text-rose-900">${d.val} UVR</span>`
          : `<span class="font-mono-num px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-100 text-amber-900">${cop(d.val)}</span>`;

      const actions =
        d.tipo === "UVR"
          ? `<div class="inline-flex gap-1">
               <button onclick="openInSimulator('${esc(d.cod)}', ${d.id}, 'miss')" class="px-2 py-1 text-[11px] font-bold rounded-lg bg-rose-50 text-[#9E2A2B] hover:bg-[#9E2A2B] hover:text-white border border-rose-200 transition">UVR</button>
               <button onclick="addToCartFromManual(${d.id})" class="px-2 py-1 text-[11px] font-bold rounded-lg bg-[#0F2C59] text-white hover:bg-[#1C4480] transition">+</button>
             </div>`
          : `<button onclick="addToCartFromManual(${d.id})" class="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-[#0F2C59] text-white hover:bg-[#1C4480] transition">+ Liq.</button>`;

      return `
        <tr class="hover:bg-blue-50/40 transition align-top">
          <td class="px-4 py-3 font-mono-num text-slate-500 whitespace-nowrap">${esc(d.ref || "—")}</td>
          <td class="px-4 py-3 whitespace-nowrap">
            <button onclick="openDetailModal('miss', ${d.id})" class="font-mono-num font-bold text-[#0F2C59] hover:underline">${esc(d.cod)}</button>
          </td>
          <td class="px-3 py-3 whitespace-nowrap">
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700">Cap. ${d.cap} · Art. ${d.art}</span>
          </td>
          <td class="px-4 py-3 text-[11px] text-slate-600 whitespace-nowrap">${esc(d.sec)}</td>
          <td class="px-4 py-3 text-slate-800 leading-snug">${esc(d.desc)}</td>
          <td class="px-3 py-3 text-right whitespace-nowrap">${baseBadge}</td>
          <td class="px-4 py-3 text-right font-mono-num font-extrabold text-[#0F2C59] whitespace-nowrap">${cop(liq)}</td>
          <td class="px-3 py-3 text-center whitespace-nowrap">${actions}</td>
        </tr>`;
    })
    .join("");
}

// --------------------------------------------------------------------------
// 9. VISTA 4: SIMULADOR QUIRÚRGICO UVR + MATRIZ OFICIAL ACUERDO 256
// --------------------------------------------------------------------------
function renderUvrPills() {
  const curUvr = parseFloat(document.getElementById("sim-uvr").value) || 0;
  const grid = document.getElementById("uvr-pill-grid");
  grid.innerHTML = ISS_RULES.SALA_QUIROFANO.map((r) => {
    const sample = r.perUvr ? 500 : r.max;
    const isSel = curUvr >= r.min && curUvr <= r.max;
    const isHigh = r.min > 170;
    return `
      <button type="button" onclick="selectSimUvr(${sample})"
        class="uvr-pill ${isHigh ? "is-high" : ""} ${isSel ? "is-selected" : ""} rounded-xl px-2 py-1.5 text-center font-mono-num text-[11px] font-bold">
        ${r.perUvr ? ">450" : `${r.min}-${r.max}`}
      </button>`;
  }).join("");
}

window.selectSimUvr = (uvrVal) => {
  document.getElementById("sim-uvr").value = uvrVal;
  renderSimulator();
};

function getSimulatorOpts() {
  return {
    code: document.getElementById("sim-code").value.trim(),
    salaType: document.getElementById("sim-sala").value,
    regla: document.getElementById("sim-regla").value,
    cirTipo: document.getElementById("sim-cirujano-tipo").value,
    aneTipo: document.getElementById("sim-anestesia-tipo").value,
    ayuTipo: document.getElementById("sim-ayudantia-tipo").value,
    salaDesc: parseFloat(document.getElementById("sim-sala-desc").value) || 0,
    includeMat: document.getElementById("sim-opt-mat").checked,
    pctDelta: STATE.pctDelta
  };
}

function renderSimulator() {
  const uvr = Math.max(1, parseFloat(document.getElementById("sim-uvr").value) || 1);
  const opts = getSimulatorOpts();
  const p = liquidateUvr(uvr, opts);

  renderUvrPills();

  const salaLabels = { QUIROFANO: "QUIRÓFANO", ESPECIAL: "SALA ESPECIAL", ENDOSCOPIA: "ENDOSCOPIA", BASICA: "SALA BÁSICA" };
  const reglaLabels = {
    UNICA: "Única / Principal (100%)",
    BILATERAL: "Bilateral Art. 64 (+75%)",
    IGUAL_VIA: "Igual Vía Art. 65 (60%/50%)",
    DIF_VIA: "Diferente Vía Art. 66 (75%/50%)",
    DIF_ESP: "Distinta Esp. Art. 67"
  };

  document.getElementById("sim-card-title").textContent = `${uvr} UVR`;
  document.getElementById("sim-card-badge").textContent = salaLabels[opts.salaType] || "QUIRÓFANO";
  document.getElementById("sim-card-pleno").textContent = `ISS Pleno: ${cop(p.totalPleno)}`;
  document.getElementById("sim-card-cop").textContent = cop(p.totalNet);
  document.getElementById("sim-card-rule").textContent = reglaLabels[opts.regla] || "";
  document.getElementById("sim-card-factor").textContent = formatPctLabel();
  document.getElementById("sim-mat-note").textContent = p.matInfo.note || "Materiales Art. 85";

  const comps = [
    { name: "Cirujano", sub: p.cirRate ? `${uvr} × ${cop(p.cirRate)}` : "No aplica", val: p.cir.net, color: "bg-[#0F2C59]", text: "text-[#0F2C59]" },
    { name: "Anestesia", sub: opts.aneTipo === "SI" ? `${uvr} × $960` : "Local ($0)", val: p.ane.net, color: "bg-[#2B6777]", text: "text-[#2B6777]" },
    { name: "Ayudantía", sub: p.ayuRate ? `${uvr} × ${cop(p.ayuRate)}` : "<50 UVR / N.A.", val: p.ayu.net, color: "bg-slate-600", text: "text-slate-700" },
    { name: "Derechos Sala", sub: `${p.salaInfo.cod} · ${p.salaInfo.note}`, val: p.sal.net, color: "bg-[#9E2A2B]", text: "text-[#9E2A2B]" },
    { name: "Materiales", sub: p.matInfo.consumo ? "Al consumo (>170)" : p.matInfo.cod, val: p.mat.net, color: "bg-[#D4A017]", text: "text-amber-800" }
  ];

  document.getElementById("sim-components-grid").innerHTML = comps
    .map(
      (c) => `
    <div class="rounded-xl bg-white border border-slate-200 p-3 flex flex-col justify-between gap-1.5 shadow-xs">
      <div class="text-[11px] font-bold text-slate-500">${c.name}</div>
      <div class="font-mono-num text-base font-extrabold ${c.text}">${c.name === "Materiales" && p.matInfo.consumo ? "Consumo" : cop(c.val)}</div>
      <div class="text-[10px] font-semibold text-slate-400 truncate" title="${esc(c.sub)}">${esc(c.sub)}</div>
    </div>`
    )
    .join("");

  const total = p.totalNet || 1;
  document.getElementById("sim-proportion-bar").innerHTML = comps
    .map((c) => {
      const pct = (c.val / total) * 100;
      return pct > 0.2 ? `<div class="qx-bar-segment ${c.color}" style="width:${pct.toFixed(2)}%" title="${c.name}: ${pct.toFixed(1)}%"></div>` : "";
    })
    .join("");
  document.getElementById("sim-bar-legend").textContent = p.matInfo.consumo ? "4 comp. fijos + Mat. al consumo" : "5 componentes exactos · 100%";

  renderHonorariosTable(uvr, opts, p);
  renderEscenariosTable(uvr, opts);

  return p;
}

window.selectSimRegla = (regla) => {
  document.getElementById("sim-regla").value = regla;
  renderSimulator();
};

function renderHonorariosTable(uvr, opts, p) {
  const f = getFactor();
  const isQxRoom = opts.salaType === "QUIROFANO";

  // Multiplicador de honorarios según regla activa
  let mCir = 1, mAne = 1, mAyu = 1;
  if (opts.regla === "BILATERAL") { mCir = 1.75; mAne = 1.75; mAyu = 1.75; }
  else if (opts.regla === "IGUAL_VIA") { mCir = 0.60; mAne = 0.60; mAyu = 0.60; }
  else if (opts.regla === "DIF_VIA") { mCir = 0.75; mAne = 0.75; mAyu = 0.75; }
  else if (opts.regla === "DIF_ESP") { mCir = 1.00; mAne = 0.75; mAyu = 0.50; }

  const pctStr = (m) => `${Math.round(m * 100)}%`;

  document.getElementById("hon-table-subtitle").textContent =
    `Desglose por valor de UVR para ${uvr} UVR · ${formatPctLabel()} · Regla activa: ${opts.regla}`;

  const ayuAplicaAuto = isQxRoom && uvr >= 50;
  const ayuEspAplica = uvr >= 450 || opts.code === "815101";

  const rows = [
    {
      cod: "S41101",
      name: "Especialista Clínicas Quirúrgicas / Ginecoobstétricas",
      cond: "Art. 59 · Cirujano especialista principal",
      ratePleno: ISS_RULES.HONORARIOS.ESP,
      mult: mCir,
      active: opts.cirTipo === "ESP",
      total: opts.cirTipo === "ESP" ? p.cir.net : uvr * ISS_RULES.HONORARIOS.ESP * mCir * f
    },
    {
      cod: "S41401",
      name: "Médico u Odontólogo General",
      cond: "Art. 59 · Cuando el procedimiento lo realiza médico/odontólogo general",
      ratePleno: ISS_RULES.HONORARIOS.GEN,
      mult: mCir,
      active: opts.cirTipo === "GEN",
      total: opts.cirTipo === "GEN" ? p.cir.net : uvr * ISS_RULES.HONORARIOS.GEN * mCir * f
    },
    {
      cod: "S41201",
      name: "Especialista en Anestesiología",
      cond: "Art. 59 y 61 · Solo anestesia general o regional (local = $0,00)",
      ratePleno: ISS_RULES.HONORARIOS.ANE,
      mult: mAne,
      active: opts.aneTipo === "SI",
      total: opts.aneTipo === "SI" ? p.ane.net : 0
    },
    {
      cod: "S41301",
      name: "Médico Ayudante Quirúrgico",
      cond: "Art. 63 · Solo en quirófano y procedimientos ≥ 50 UVR",
      ratePleno: ISS_RULES.HONORARIOS.AYU,
      mult: mAyu,
      active: opts.ayuTipo === "AUTO" && ayuAplicaAuto && !ayuEspAplica,
      total: ayuAplicaAuto ? uvr * ISS_RULES.HONORARIOS.AYU * mAyu * f : 0,
      naLabel: !ayuAplicaAuto ? "No aplica (<50 UVR o fuera de quirófano)" : ""
    },
    {
      cod: "Art.63 Par.",
      name: "Ayudante Quirúrgico Especialista (Igual Especialidad)",
      cond: "Art. 63 Parágrafo · Procedimientos ≥ 450 UVR o código 815101",
      ratePleno: ISS_RULES.HONORARIOS.AYU_ESP,
      mult: mAyu,
      active: opts.ayuTipo === "ESP960" || (opts.ayuTipo === "AUTO" && ayuAplicaAuto && ayuEspAplica),
      total: (opts.ayuTipo === "ESP960" || ayuEspAplica) ? uvr * ISS_RULES.HONORARIOS.AYU_ESP * mAyu * f : 0,
      naLabel: !(opts.ayuTipo === "ESP960" || ayuEspAplica) ? "Aplica ≥450 UVR o 815101" : ""
    }
  ];

  const totalHonActivos = p.cir.net + p.ane.net + p.ayu.net;

  document.getElementById("qx-honorarios-tbody").innerHTML =
    rows
      .map((r) => {
        const rateActivo = r.ratePleno * f;
        const rowBg = r.active ? "bg-blue-50/60" : "hover:bg-slate-50/70";
        const badge = r.active
          ? `<span class="ms-1.5 px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-[#0F2C59] text-white">ACTIVO</span>`
          : "";
        const formula = r.naLabel
          ? `<span class="text-[11px] text-slate-400 italic">${r.naLabel}</span>`
          : `<span class="font-mono-num text-[11px] text-slate-600">${uvr} UVR × ${cop(rateActivo)} × ${pctStr(r.mult)}</span>`;

        return `
          <tr class="${rowBg} transition">
            <td class="px-4 py-2.5 font-mono-num font-bold text-[#0F2C59] whitespace-nowrap">${r.cod}</td>
            <td class="px-4 py-2.5 font-bold text-slate-800">${r.name}${badge}</td>
            <td class="px-4 py-2.5 text-[11px] text-slate-500">${r.cond}</td>
            <td class="px-3 py-2.5 text-right font-mono-num text-slate-600 whitespace-nowrap">${cop(r.ratePleno)}</td>
            <td class="px-3 py-2.5 text-right font-mono-num font-bold text-[#0F2C59] whitespace-nowrap">${cop(rateActivo)}</td>
            <td class="px-4 py-2.5 text-center whitespace-nowrap">${formula}</td>
            <td class="px-4 py-2.5 text-right font-mono-num font-extrabold ${r.active ? "text-[#0F2C59]" : "text-slate-400"} whitespace-nowrap">${cop(r.total)}</td>
          </tr>`;
      })
      .join("") +
    `
      <tr class="bg-[#EBF1F7] border-t-2 border-[#0F2C59]/30">
        <td colspan="6" class="px-4 py-3 text-right font-extrabold uppercase text-[#0F2C59]">
          Subtotal Honorarios Profesionales Activos (Cirujano + Anestesia + Ayudantía):
        </td>
        <td class="px-4 py-3 text-right font-mono-num text-sm font-extrabold text-[#0F2C59] whitespace-nowrap">
          ${cop(totalHonActivos)}
        </td>
      </tr>`;
}

const ESCENARIOS_LIST = [
  { id: "UNICA", title: "Única / Principal", norm: "Base Acuerdo 256 (100%)", pHon: "100% / 100% / 100%", pSalQx: "100% / 100%", pSalOtro: "100% / 100%" },
  { id: "BILATERAL", title: "Bilateral (mismo acto)", norm: "Art. 64 · Art. 77 Par. 5 · Art. 85 Par. 5 (+75% adicional)", pHon: "175% / 175% / 175%", pSalQx: "175% / 175%", pSalOtro: "100% / 100%" },
  { id: "IGUAL_VIA", title: "Múltiple · Igual Vía (Adicional)", norm: "Art. 65 · Mismo especialista, igual vía de acceso", pHon: "60% / 60% / 60%", pSalQx: "50% / 50%", pSalOtro: "0% / 0%" },
  { id: "DIF_VIA", title: "Múltiple · Diferente Vía (Adicional)", norm: "Art. 66 · Mismo especialista, diferente vía de acceso", pHon: "75% / 75% / 75%", pSalQx: "50% / 50%", pSalOtro: "0% / 0%" },
  { id: "DIF_ESP", title: "Distinta Especialidad (Principal 2ª esp.)", norm: "Art. 67 (Par. 1 y 2) · Igual o diferente vía", pHon: "100% / 75% / 50%", pSalQx: "100% / 100%", pSalOtro: "0% / 0%" }
];

function renderEscenariosTable(uvr, opts) {
  const isQxRoom = opts.salaType === "QUIROFANO";
  document.getElementById("esc-table-subtitle").textContent =
    `Comparativa para ${uvr} UVR · Sala: ${opts.salaType} · ${formatPctLabel()} · Haz clic en una fila para aplicar ese escenario`;

  document.getElementById("qx-escenarios-tbody").innerHTML = ESCENARIOS_LIST.map((e) => {
    const res = liquidateUvr(uvr, { ...opts, regla: e.id });
    const isSel = opts.regla === e.id;
    const rowCls = isSel
      ? "bg-amber-50/90 ring-1 ring-inset ring-amber-400/70"
      : "hover:bg-blue-50/40";
    const selTag = isSel
      ? `<span class="ms-1.5 px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-[#9E2A2B] text-white">SELECCIONADO</span>`
      : "";
    return `
      <tr class="${rowCls} cursor-pointer transition" onclick="selectSimRegla('${e.id}')">
        <td class="px-4 py-3">
          <div class="font-bold text-[#0F2C59]">${e.title}${selTag}</div>
          <div class="text-[10px] text-slate-500">${e.norm}</div>
        </td>
        <td class="px-3 py-3 text-center font-mono-num text-[11px] font-bold text-[#0F2C59] whitespace-nowrap">${e.pHon}</td>
        <td class="px-3 py-3 text-center font-mono-num text-[11px] font-bold text-[#2B6777] whitespace-nowrap">${isQxRoom ? e.pSalQx : e.pSalOtro}</td>
        <td class="px-3 py-3 text-right font-mono-num font-semibold text-slate-800 whitespace-nowrap">${cop(res.cir.net)}</td>
        <td class="px-3 py-3 text-right font-mono-num font-semibold text-slate-800 whitespace-nowrap">${cop(res.ane.net)}</td>
        <td class="px-3 py-3 text-right font-mono-num font-semibold text-slate-800 whitespace-nowrap">${cop(res.ayu.net)}</td>
        <td class="px-3 py-3 text-right font-mono-num font-semibold text-[#9E2A2B] whitespace-nowrap">${cop(res.sal.net)}</td>
        <td class="px-3 py-3 text-right font-mono-num font-semibold text-amber-800 whitespace-nowrap">${res.matInfo.consumo ? "Al consumo" : cop(res.mat.net)}</td>
        <td class="px-4 py-3 text-right font-mono-num text-sm font-extrabold text-[#0F2C59] whitespace-nowrap">${cop(res.totalNet)}</td>
      </tr>`;
  }).join("");
}

function renderQxMatrix() {
  const f = getFactor();
  const tbody = document.getElementById("qx-matrix-tbody");
  tbody.innerHTML = ISS_RULES.SALA_QUIROFANO.map((r) => {
    const sampleUvr = r.perUvr ? 500 : r.max;
    const esp = ISS_RULES.SALA_ESPECIAL.find((x) => x.min === r.min);
    const endo = ISS_RULES.SALA_ENDOSCOPIA.find((x) => x.min === r.min);
    const bas = ISS_RULES.SALA_BASICA.find((x) => x.min === r.min);
    const mat = ISS_RULES.MATERIALES_QX.find((x) => x.min === r.min);
    const refTotal = liquidateUvr(sampleUvr, { salaType: "QUIROFANO" }).totalNet;

    return `
      <tr class="hover:bg-blue-50/40 cursor-pointer" onclick="selectSimUvr(${sampleUvr})">
        <td class="px-3 py-2.5 font-bold text-[#0F2C59]">${r.label}</td>
        <td class="px-3 py-2.5 text-center font-mono-num text-slate-500">${r.cod}</td>
        <td class="px-3 py-2.5 text-right font-mono-num font-bold text-[#0F2C59]">${r.perUvr ? `${cop(1410 * f)} / UVR` : cop(r.val * f)}</td>
        <td class="px-3 py-2.5 text-right font-mono-num text-slate-700">${esp ? cop(esp.val * f) : "—"}</td>
        <td class="px-3 py-2.5 text-right font-mono-num text-slate-700">${endo ? cop(endo.val * f) : "—"}</td>
        <td class="px-3 py-2.5 text-right font-mono-num text-slate-700">${bas ? cop(bas.val * f) : "—"}</td>
        <td class="px-3 py-2.5 text-right font-mono-num ${mat ? "text-amber-800 font-semibold" : "text-rose-700 font-bold"}">${mat ? cop(mat.val * f) : "Al consumo"}</td>
        <td class="px-4 py-2.5 text-right font-mono-num font-extrabold text-[#9E2A2B]">${r.perUvr ? `${cop(refTotal)} (500 UVR)` : cop(refTotal)}</td>
      </tr>`;
  }).join("");
}

// --------------------------------------------------------------------------
// 10. LIQUIDADOR DRAWER + FICHA DETALLADA + SPOTLIGHT (CTRL+K)
// --------------------------------------------------------------------------
window.openInSimulator = (code, id, source) => {
  const item = source === "hom" ? HOM_DATA[id] : MANUAL_DATA[id];
  if (!item) return;
  document.getElementById("sim-code").value = code;
  document.getElementById("sim-desc").value = source === "hom" ? item.descCups : item.desc;
  document.getElementById("sim-uvr").value = item.val;
  document.getElementById("sim-sala").value = STATE.globalSala;
  switchView("quirurgico");
};

function addCartEntry(entry) {
  const existing = STATE.cart.find((c) => c.key === entry.key);
  if (existing) {
    existing.qty += 1;
  } else {
    STATE.cart.push({ ...entry, qty: 1 });
  }
  renderCart();
  showToast(`Agregado ${entry.code} al Liquidador`);
}

window.addToCartFromHom = (id) => {
  const d = HOM_DATA[id];
  if (!d || d.tipo === "SIN_TARIFA") return;
  addCartEntry({
    key: `H-${d.cups}-${d.iss}-${STATE.globalSala}`,
    code: d.cups,
    iss: d.iss,
    desc: d.descCups,
    tipo: d.tipo,
    val: d.val,
    salaType: STATE.globalSala,
    regla: "UNICA"
  });
};

window.addToCartFromManual = (id) => {
  const d = MANUAL_DATA[id];
  if (!d) return;
  addCartEntry({
    key: `M-${d.cod}-${STATE.globalSala}`,
    code: d.cod,
    iss: d.cod,
    desc: d.desc,
    tipo: d.tipo,
    val: d.val,
    salaType: STATE.globalSala,
    regla: "UNICA"
  });
};

window.updateCartQty = (idx, delta) => {
  if (!STATE.cart[idx]) return;
  STATE.cart[idx].qty += delta;
  if (STATE.cart[idx].qty <= 0) STATE.cart.splice(idx, 1);
  renderCart();
};

function renderCart() {
  const totalCount = STATE.cart.reduce((acc, c) => acc + c.qty, 0);
  document.getElementById("drawer-count-badge").textContent = totalCount;
  document.getElementById("drawer-subtitle").textContent = `Acuerdo 256 · ${formatPctLabel()}`;

  const listEl = document.getElementById("drawer-items-list");
  if (!STATE.cart.length) {
    listEl.innerHTML = `<div class="text-center py-10 text-xs text-slate-400">Aún no hay procedimientos en el liquidador.<br/>Pulsa <strong>+</strong> en cualquier fila para agregar.</div>`;
    document.getElementById("drawer-total-uvr").textContent = "0 UVR";
    document.getElementById("drawer-total-cop").textContent = "$0";
    return;
  }

  let totalUvr = 0;
  let totalCop = 0;

  listEl.innerHTML = STATE.cart
    .map((c, idx) => {
      let unitCop = 0;
      let subLabel = "";
      if (c.tipo === "UVR") {
        const p = liquidateUvr(c.val, c.simOpts ? { ...c.simOpts, pctDelta: STATE.pctDelta } : { salaType: c.salaType, regla: c.regla, code: c.code });
        unitCop = p.totalNet;
        totalUvr += c.val * c.qty;
        subLabel = `${c.val} UVR · ${c.salaType || STATE.globalSala}`;
      } else {
        unitCop = c.val * getFactor();
        subLabel = `Tarifa Plena (${cop(c.val)})`;
      }
      const lineCop = unitCop * c.qty;
      totalCop += lineCop;

      return `
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="font-mono-num text-xs font-extrabold text-[#0F2C59]">${esc(c.code)} ${c.iss && c.iss !== c.code ? `<span class="text-slate-400">→ ISS ${esc(c.iss)}</span>` : ""}</div>
              <div class="text-xs font-semibold text-slate-700 leading-snug line-clamp-2">${esc(c.desc)}</div>
              <div class="text-[10px] font-bold text-slate-500 mt-0.5">${esc(subLabel)}</div>
            </div>
            <div class="font-mono-num text-xs font-extrabold text-[#0F2C59] shrink-0">${cop(lineCop)}</div>
          </div>
          <div class="flex items-center justify-between pt-1 border-t border-slate-200/80">
            <span class="text-[10px] font-mono-num text-slate-500">Unit: ${cop(unitCop)}</span>
            <div class="inline-flex items-center gap-1.5">
              <button onclick="updateCartQty(${idx}, -1)" class="w-6 h-6 rounded-md bg-white border border-slate-300 text-xs font-bold hover:bg-slate-100">−</button>
              <span class="font-mono-num text-xs font-bold w-5 text-center">${c.qty}</span>
              <button onclick="updateCartQty(${idx}, 1)" class="w-6 h-6 rounded-md bg-white border border-slate-300 text-xs font-bold hover:bg-slate-100">+</button>
            </div>
          </div>
        </div>`;
    })
    .join("");

  document.getElementById("drawer-total-uvr").textContent = `${numFmt(totalUvr)} UVR`;
  document.getElementById("drawer-total-cop").textContent = cop(totalCop);
}

window.openDetailModal = (source, id) => {
  const modal = document.getElementById("detail-modal");
  const body = document.getElementById("detail-modal-body");
  const title = document.getElementById("detail-modal-title");

  if (source === "hom") {
    const d = HOM_DATA[id];
    if (!d) return;
    title.textContent = `Ficha Homologación CUPS ${d.cups}`;
    const uvrBlock =
      d.tipo === "UVR"
        ? (() => {
            const p = liquidateUvr(d.val, { code: d.cups });
            return `
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500">Cirujano</div><div class="font-mono-num font-bold text-[#0F2C59]">${cop(p.cir.net)}</div></div>
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500">Anestesia</div><div class="font-mono-num font-bold text-[#2B6777]">${cop(p.ane.net)}</div></div>
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500">Ayudantía</div><div class="font-mono-num font-bold">${cop(p.ayu.net)}</div></div>
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500">Derechos Sala (${p.salaInfo.cod})</div><div class="font-mono-num font-bold text-[#9E2A2B]">${cop(p.sal.net)}</div></div>
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] text-slate-500">Materiales (${p.matInfo.cod})</div><div class="font-mono-num font-bold text-amber-800">${p.matInfo.consumo ? "Al consumo" : cop(p.mat.net)}</div></div>
                <div class="p-2.5 rounded-xl bg-[#0F2C59] text-white"><div class="text-[11px] text-amber-300">Total Liquidado</div><div class="font-mono-num font-extrabold text-base">${cop(p.totalNet)}</div></div>
              </div>`;
          })()
        : d.tipo === "FIJO"
        ? `<div class="p-3 rounded-xl bg-[#0F2C59] text-white flex justify-between items-center"><span class="text-xs font-bold">Tarifa (${formatPctLabel()})</span><span class="font-mono-num text-xl font-extrabold">${cop(d.val * getFactor())}</span></div>`
        : `<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">Código CUPS 2026 sin homologación directa en ISS 2001 (requiere tarifa institucional).</div>`;

    body.innerHTML = `
      <div class="space-y-2">
        <div class="flex flex-wrap gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-900">CUPS ${esc(d.cups)}</span>
          ${d.iss ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">ISS ${esc(d.iss)} · Ref. ${esc(d.ref || "—")}</span>` : ""}
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">${esc(d.traz)}</span>
          ${d.cob ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900">${esc(d.cob)}</span>` : ""}
        </div>
        <div class="font-bold text-slate-900">${esc(d.descCups)}</div>
        ${d.descIss ? `<div class="text-xs text-slate-600"><strong>Descripción ISS 2001:</strong> ${esc(d.descIss)}</div>` : ""}
        <div class="text-xs text-slate-500">Especialidad: <strong>${esc(d.sec)}</strong> · Archivo RIPS: <strong>${esc(d.rips || "—")}</strong></div>
      </div>
      ${uvrBlock}
    `;
  } else {
    const d = MANUAL_DATA[id];
    if (!d) return;
    title.textContent = `Manual ISS 2001 — Código ${d.cod}`;
    const liq = liquidateItem(d.tipo, d.val, d.cod);
    body.innerHTML = `
      <div class="space-y-2">
        <div class="flex flex-wrap gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-900">Código ISS ${esc(d.cod)}</span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">Ref. ${esc(d.ref || "—")}</span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">Capítulo ${d.cap} · Artículo ${d.art}</span>
        </div>
        <div class="font-bold text-slate-900">${esc(d.desc)}</div>
        <div class="text-xs text-slate-500">Sección: <strong>${esc(d.sec)}</strong> · Unidad: <strong>${d.tipo === "UVR" ? `${d.val} UVR` : `Tarifa Plena ${cop(d.val)}`}</strong></div>
      </div>
      <div class="p-3 rounded-xl bg-[#0F2C59] text-white flex justify-between items-center">
        <span class="text-xs font-bold">Total Liquidado (${formatPctLabel()} · ${STATE.globalSala})</span>
        <span class="font-mono-num text-xl font-extrabold">${cop(liq)}</span>
      </div>
    `;
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function openSpotlight() {
  const modal = document.getElementById("spotlight-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  const inp = document.getElementById("spotlight-input");
  inp.value = "";
  renderSpotlightResults("");
  setTimeout(() => inp.focus(), 50);
}

function closeSpotlight() {
  const modal = document.getElementById("spotlight-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function renderSpotlightResults(query) {
  const q = normText(query.trim());
  const box = document.getElementById("spotlight-results");
  const homMatches = (q ? HOM_DATA.filter((d) => d._search.includes(q)) : HOM_DATA.slice(0, 12)).slice(0, 20);

  if (!homMatches.length) {
    box.innerHTML = `<div class="py-8 text-center text-xs text-slate-500">Sin coincidencias para "${esc(query)}".</div>`;
    return;
  }

  box.innerHTML = homMatches
    .map((d) => {
      const hasTar = d.tipo !== "SIN_TARIFA";
      const valTxt = d.tipo === "UVR" ? `${d.val} UVR` : d.tipo === "FIJO" ? cop(d.val) : "Sin tarifa";
      const liqTxt = hasTar ? cop(liquidateItem(d.tipo, d.val, d.cups)) : "—";
      return `
        <div class="py-2.5 px-2 flex items-center justify-between gap-3 hover:bg-slate-50 cursor-pointer rounded-lg"
             onclick="closeSpotlight(); openDetailModal('hom', ${d.id})">
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="font-mono-num text-xs font-extrabold text-[#0F2C59]">${esc(d.cups)}</span>
              ${d.iss ? `<span class="font-mono-num text-[11px] font-bold text-amber-800">→ ISS ${esc(d.iss)}</span>` : ""}
              <span class="text-[10px] font-bold text-slate-400">${esc(d.sec)}</span>
            </div>
            <div class="text-xs text-slate-700 truncate">${esc(d.descCups)}</div>
          </div>
          <div class="text-right shrink-0">
            <div class="font-mono-num text-[11px] font-bold text-slate-500">${valTxt}</div>
            <div class="font-mono-num text-xs font-extrabold text-[#0F2C59]">${liqTxt}</div>
          </div>
        </div>`;
    })
    .join("");
}

// --------------------------------------------------------------------------
// 11. EXPORTACIÓN INSTITUCIONAL EXCEL (.XLSX) CON EXCELJS
// --------------------------------------------------------------------------
async function exportXlsx(filename, sheetTitle, headers, rows) {
  if (typeof ExcelJS === "undefined") {
    showToast("ExcelJS no cargó. Verifica conexión.");
    return;
  }
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet(sheetTitle.slice(0, 31), { views: [{ state: "frozen", ySplit: 2 }] });

  ws.mergeCells(1, 1, 1, headers.length);
  const titleCell = ws.getCell(1, 1);
  titleCell.value = `${sheetTitle} · MANUAL ISS 2001 (ACUERDO 256) · ${formatPctLabel().toUpperCase()}`;
  titleCell.font = { name: "Calibri", size: 12, bold: true, color: { argb: "FFFFFFFF" } };
  titleCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F2C59" } };
  titleCell.alignment = { vertical: "middle", horizontal: "left" };
  ws.getRow(1).height = 24;

  const hRow = ws.addRow(headers);
  hRow.eachCell((cell) => {
    cell.font = { name: "Calibri", size: 10, bold: true, color: { argb: "FF0F2C59" } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEBF1F7" } };
    cell.border = { bottom: { style: "thin", color: { argb: "FFCBD5E1" } } };
  });
  ws.autoFilter = { from: { row: 2, column: 1 }, to: { row: 2, column: headers.length } };

  rows.forEach((r) => {
    const row = ws.addRow(r);
    row.eachCell((cell) => {
      if (typeof cell.value === "number" && !Number.isInteger(cell.value)) {
        cell.numFmt = "#,##0.00";
      }
    });
  });
  ws.columns.forEach((col, i) => {
    col.width = i === 1 || i === 3 || i === 4 ? 38 : 16;
  });

  const buf = await wb.xlsx.writeBuffer();
  const blob = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  showToast(`Descargado ${filename}`);
}

// --------------------------------------------------------------------------
// 12. INICIALIZACIÓN Y EVENT LISTENERS
// --------------------------------------------------------------------------
function refreshAll() {
  renderDashboard();
  renderHomologador(false);
  renderManualIss(false);
  renderSimulator();
  renderQxMatrix();
  renderCart();
  if (STATE.view === "tablero") renderCharts();
}

document.addEventListener("DOMContentLoaded", () => {
  populateHomFilters();
  populateManualIssFilters();
  refreshAll();

  // Dock Navigation
  document.querySelectorAll(".dock-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Global ISS + % & Sala (siempre inicia en 0% = ISS Pleno)
  document.getElementById("factor-input").value = 0;
  document.getElementById("factor-input").addEventListener("input", (e) => {
    const parsed = parseFloat(e.target.value);
    STATE.pctDelta = isNaN(parsed) ? 0 : Math.max(-99, parsed);
    refreshAll();
  });
  document.getElementById("btn-reset-factor").addEventListener("click", () => {
    STATE.pctDelta = 0;
    document.getElementById("factor-input").value = 0;
    refreshAll();
    showToast("Restaurado a ISS Pleno (+0%)");
  });
  document.getElementById("global-sala-select").addEventListener("change", (e) => {
    STATE.globalSala = e.target.value;
    document.getElementById("sim-sala").value = STATE.globalSala;
    refreshAll();
  });

  // Dashboard filters + Quick lookup
  ["dash-filter-tipo", "dash-filter-cob", "dash-filter-rips", "dash-filter-traz"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderDashboard);
  });
  document.getElementById("btn-clear-dash-filters").addEventListener("click", () => {
    document.getElementById("dash-filter-tipo").value = "HOMOLOGADOS";
    document.getElementById("dash-filter-cob").value = "TODOS";
    document.getElementById("dash-filter-rips").value = "TODOS";
    document.getElementById("dash-filter-traz").value = "TODOS";
    renderDashboard();
  });
  document.getElementById("quick-cups-input").addEventListener("input", renderQuickLookup);
  document.getElementById("btn-quick-add-cart").addEventListener("click", () => {
    if (currentQuickItem && currentQuickItem.tipo !== "SIN_TARIFA") {
      addToCartFromHom(currentQuickItem.id);
    } else {
      showToast("Este código no tiene tarifa ISS homologada");
    }
  });

  // Homologador filters & pagination & sorting
  document.getElementById("hom-search").addEventListener("input", () => renderHomologador(true));
  ["hom-filter-tipo", "hom-filter-esp", "hom-filter-rips", "hom-filter-cob", "hom-filter-traz"].forEach((id) => {
    document.getElementById(id).addEventListener("change", () => renderHomologador(true));
  });
  document.getElementById("hom-page-size").addEventListener("change", (e) => {
    STATE.homPageSize = parseInt(e.target.value, 10) || 50;
    renderHomologador(true);
  });
  document.getElementById("hom-prev-btn").addEventListener("click", () => {
    if (STATE.homPage > 1) { STATE.homPage--; renderHomologador(false); }
  });
  document.getElementById("hom-next-btn").addEventListener("click", () => {
    const tp = Math.max(1, Math.ceil(STATE.homFiltered.length / STATE.homPageSize));
    if (STATE.homPage < tp) { STATE.homPage++; renderHomologador(false); }
  });
  document.querySelectorAll("#view-homologador .sortable-th").forEach((th) => {
    th.addEventListener("click", () => {
      const col = th.dataset.sort;
      if (STATE.homSort.col === col) STATE.homSort.dir *= -1;
      else STATE.homSort = { col, dir: 1 };
      renderHomologador(true);
    });
  });

  // Manual ISS Solo filters & pagination & sorting
  document.getElementById("miss-search").addEventListener("input", () => renderManualIss(true));
  ["miss-filter-cap", "miss-filter-sec", "miss-filter-tipo"].forEach((id) => {
    document.getElementById(id).addEventListener("change", () => renderManualIss(true));
  });
  document.getElementById("miss-page-size").addEventListener("change", (e) => {
    STATE.missPageSize = parseInt(e.target.value, 10) || 50;
    renderManualIss(true);
  });
  document.getElementById("miss-prev-btn").addEventListener("click", () => {
    if (STATE.missPage > 1) { STATE.missPage--; renderManualIss(false); }
  });
  document.getElementById("miss-next-btn").addEventListener("click", () => {
    const tp = Math.max(1, Math.ceil(STATE.missFiltered.length / STATE.missPageSize));
    if (STATE.missPage < tp) { STATE.missPage++; renderManualIss(false); }
  });
  document.querySelectorAll(".miss-sortable-th").forEach((th) => {
    th.addEventListener("click", () => {
      const col = th.dataset.msort;
      if (STATE.missSort.col === col) STATE.missSort.dir *= -1;
      else STATE.missSort = { col, dir: 1 };
      renderManualIss(true);
    });
  });

  // Simulador Quirúrgico
  ["sim-code", "sim-desc", "sim-uvr", "sim-sala", "sim-regla", "sim-cirujano-tipo", "sim-anestesia-tipo", "sim-ayudantia-tipo", "sim-sala-desc", "sim-opt-mat"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderSimulator);
    document.getElementById(id).addEventListener("change", renderSimulator);
  });
  document.getElementById("btn-add-qx-drawer").addEventListener("click", () => {
    const uvr = Math.max(1, parseFloat(document.getElementById("sim-uvr").value) || 1);
    const opts = getSimulatorOpts();
    addCartEntry({
      key: `SIM-${opts.code}-${uvr}-${opts.salaType}-${opts.regla}-${Date.now()}`,
      code: opts.code || `${uvr} UVR`,
      iss: opts.code || "",
      desc: document.getElementById("sim-desc").value.trim() || `Procedimiento ${uvr} UVR`,
      tipo: "UVR",
      val: uvr,
      salaType: opts.salaType,
      regla: opts.regla,
      simOpts: opts
    });
  });

  // Cart & Exports
  document.getElementById("btn-drawer-clear").addEventListener("click", () => {
    STATE.cart = [];
    renderCart();
    showToast("Liquidador vaciado");
  });

  document.getElementById("btn-drawer-export").addEventListener("click", () => {
    if (!STATE.cart.length) return showToast("El liquidador está vacío");
    const rows = STATE.cart.map((c) => {
      if (c.tipo === "UVR") {
        const p = liquidateUvr(c.val, c.simOpts ? { ...c.simOpts, pctDelta: STATE.pctDelta } : { salaType: c.salaType, regla: c.regla, code: c.code });
        return [c.code, c.iss, c.desc, "UVR", c.val, c.qty, exact2(p.cir.net * c.qty), exact2(p.ane.net * c.qty), exact2(p.ayu.net * c.qty), exact2(p.sal.net * c.qty), exact2(p.mat.net * c.qty), exact2(p.totalNet * c.qty)];
      }
      const tot = exact2(c.val * getFactor() * c.qty);
      return [c.code, c.iss, c.desc, "PESOS", c.val, c.qty, 0, 0, 0, 0, 0, tot];
    });
    exportXlsx(
      `Liquidacion_ISS2001_${formatPctFileTag()}.xlsx`,
      "Liquidación ISS 2001",
      ["Código", "ISS 2001", "Descripción", "Unidad", "Base", "Cant.", "Cirujano", "Anestesia", "Ayudantía", "Sala", "Materiales", "Total COP"],
      rows
    );
  });

  const exportHomHandler = () => {
    const rows = STATE.homFiltered.map((d) => [
      d.cups, d.descCups, d.ref, d.iss, d.descIss || d.descCups, d.sec, d.traz, d.cob, d.rips, d.tipo, d.val,
      d.tipo === "SIN_TARIFA" ? 0 : exact2(liquidateItem(d.tipo, d.val, d.cups))
    ]);
    exportXlsx(
      `Homologador_CUPS2026_${formatPctFileTag()}.xlsx`,
      "Homologador CUPS a ISS 2001",
      ["CUPS 2026", "Descripción CUPS", "Ref. ISS", "Código ISS", "Descripción ISS", "Especialidad", "Trazabilidad", "Cobertura", "RIPS", "Tipo", "Base", "Liquidado COP"],
      rows
    );
  };
  document.getElementById("btn-export-hom-xlsx").addEventListener("click", exportHomHandler);
  document.getElementById("btn-export-filtered-dash").addEventListener("click", exportHomHandler);

  document.getElementById("btn-export-miss-xlsx").addEventListener("click", () => {
    const rows = STATE.missFiltered.map((d) => [
      d.ref, d.cod, `Cap. ${d.cap}`, `Art. ${d.art}`, d.sec, d.desc, d.tipo, d.val, exact2(liquidateItem(d.tipo, d.val, d.cod))
    ]);
    exportXlsx(
      `Manual_ISS2001_Puro_${formatPctFileTag()}.xlsx`,
      "Manual ISS 2001 Puro",
      ["Ref. ISS", "Código ISS", "Capítulo", "Artículo", "Sección", "Descripción Oficial", "Unidad", "Base", "Liquidado COP"],
      rows
    );
  });

  document.getElementById("btn-export-qx-xlsx").addEventListener("click", () => {
    const f = getFactor();
    const rows = ISS_RULES.SALA_QUIROFANO.map((r) => {
      const esp = ISS_RULES.SALA_ESPECIAL.find((x) => x.min === r.min);
      const endo = ISS_RULES.SALA_ENDOSCOPIA.find((x) => x.min === r.min);
      const bas = ISS_RULES.SALA_BASICA.find((x) => x.min === r.min);
      const mat = ISS_RULES.MATERIALES_QX.find((x) => x.min === r.min);
      return [
        r.label, r.cod, r.perUvr ? exact2(1410 * f) : exact2(r.val * f),
        esp ? exact2(esp.val * f) : 0, endo ? exact2(endo.val * f) : 0,
        bas ? exact2(bas.val * f) : 0, mat ? exact2(mat.val * f) : "Al consumo"
      ];
    });
    exportXlsx(
      `Matriz_Salas_Materiales_${formatPctFileTag()}.xlsx`,
      "Matriz UVR Acuerdo 256",
      ["Tramo UVR", "Código Quirófano", "Quirófano (Art.77)", "Sala Especial (Art.79)", "Endoscopia (Art.80)", "Sala Básica (Art.81)", "Materiales (Art.85)"],
      rows
    );
  });

  document.getElementById("btn-export-esc-xlsx").addEventListener("click", () => {
    const uvr = Math.max(1, parseFloat(document.getElementById("sim-uvr").value) || 1);
    const opts = getSimulatorOpts();
    const isQxRoom = opts.salaType === "QUIROFANO";
    const rows = ESCENARIOS_LIST.map((e) => {
      const res = liquidateUvr(uvr, { ...opts, regla: e.id });
      return [
        e.title,
        e.norm,
        e.pHon,
        isQxRoom ? e.pSalQx : e.pSalOtro,
        exact2(res.cir.net),
        exact2(res.ane.net),
        exact2(res.ayu.net),
        exact2(res.sal.net),
        res.matInfo.consumo ? "Al consumo" : exact2(res.mat.net),
        exact2(res.totalNet)
      ];
    });
    exportXlsx(
      `Escenarios_Quirurgicos_${uvr}UVR_${formatPctFileTag()}.xlsx`,
      `Escenarios ${uvr} UVR (${opts.salaType})`,
      ["Escenario", "Norma Acuerdo 256", "% Cir/Ane/Ayu", "% Sala/Mat", "Cirujano", "Anestesia", "Ayudantía", "Derechos Sala", "Materiales", "Total Liquidado COP"],
      rows
    );
  });

  // Modals & Keyboard Shortcuts
  document.getElementById("btn-open-spotlight").addEventListener("click", openSpotlight);
  document.getElementById("btn-close-spotlight").addEventListener("click", closeSpotlight);
  document.getElementById("spotlight-input").addEventListener("input", (e) => renderSpotlightResults(e.target.value));
  document.getElementById("btn-close-detail").addEventListener("click", closeDetailModal);

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSpotlight();
    } else if (e.key === "Escape") {
      closeSpotlight();
      closeDetailModal();
    } else if (e.altKey && e.key >= "1" && e.key <= "5") {
      e.preventDefault();
      switchView(VIEW_ORDER[parseInt(e.key, 10) - 1]);
    }
  });
});
