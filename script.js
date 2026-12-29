/* ═══════════════════════════════════════════════
   DATOS — TODOS LOS MÉTODOS DE PAGO
═══════════════════════════════════════════════ */
const datos = [

  // BASE
  {
    metodo: "Efectivo",
    categoria: "base",
    pagaComision: "ninguno",
    fija: "$0",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "ARS",
    color: "#a1a1aa"
  },
  {
    metodo: "Transferencia bancaria",
    categoria: "base",
    pagaComision: "ninguno",
    fija: "$0",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "ARS",
    color: "#a1a1aa",
    info: "Transferencias a cuentas de terceros: en Argentina rige el impuesto a los créditos y débitos (Ley 25.413, 0,6% para personas jurídicas). No aplica a cuentas propias o del mismo CUIT."
  },

  // ARGENTINA FINTECH
  {
    metodo: "Mercado Pago",
    categoria: "argentina",
    pagaComision: "recibe",
    fija: "$0",
    variable: "6.4%",
    variableNum: 6.4,
    minimo: "$100",
    demora: "Inmediato / 14 días",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "ARS",
    color: "#009EE3",
    info: "Tarifas de Mercado Pago para cobrar online o con link, sin sumar IVA: 6,39% con acreditación inmediata, 4,29% a 10 días y 3,39% a 18 días. Con QR, el dinero en cuenta paga 0,80% y la tarjeta de débito 1,35%. Las tarjetas de crédito pagan 6,99% si el cobro es inmediato. A todas se les suma IVA. Retirar a un CBU de terceros puede pagar el impuesto de la Ley 25.413."
  },
  {
    metodo: "Mercado Crédito",
    categoria: "argentina",
    pagaComision: "recibe",
    fija: "$0",
    variable: "1.35%",
    variableNum: 1.35,
    minimo: "$100",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "ARS",
    color: "#009EE3",
    info: "Cobrar con cuotas sin tarjeta de Mercado Crédito cuesta 1,35% + IVA y el dinero se acredita en el momento. Antes figuraba 8% por una estimación incorrecta. Verificar la tasa vigente de la cuenta."
  },
  {
    metodo: "Ualá",
    categoria: "argentina",
    pagaComision: "recibe",
    fija: "$0",
    variable: "4.9%",
    variableNum: 4.9,
    minimo: "$100",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "ARS",
    color: "#7C3AED",
    info: "Ualá Bis: el link de pago cobra 4,9% + IVA con tarjetas de crédito, débito y prepagas. En terminal es 4,9% con crédito y prepaga y 2,9% con débito. Acreditación inmediata. Ualá también tiene cobro con QR, pero no se pudo confirmar su tarifa actual."
  },
  {
    metodo: "Naranja X",
    categoria: "argentina",
    pagaComision: "recibe",
    fija: "$0",
    variable: "4.5%",
    variableNum: 4.5,
    minimo: "$100",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "ARS",
    color: "#FF4500",
    info: "Cobro con QR de Naranja X, con acreditación inmediata y sin IVA: dinero en cuenta 0,8%, tarjeta de débito 1,2% y tarjeta de crédito 4,5%. A todas se les suma IVA. El QR Pix para turistas de Brasil no tiene comisión. Las tarifas pueden cambiar sin previo aviso."
  },
  {
    metodo: "Personal Pay",
    categoria: "argentina",
    pagaComision: "recibe",
    fija: "$0",
    variable: "5%",
    variableNum: 5,
    minimo: "$100",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "ARS",
    color: "#00C2E0"
  },
  {
    metodo: "Prex",
    categoria: "argentina",
    pagaComision: "recibe",
    fija: "$0",
    variable: "2%",
    variableNum: 2,
    minimo: "$100",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "ARS",
    color: "#22d3ee",
    info: "Retirar de Payoneer a Prex cuesta 2% por operación, sin importar la moneda desde la que retirás, y se acredita al instante en pesos. Las transferencias entre cuentas Prex son gratis. El 2% es solo una parte del costo total, porque Payoneer cobra aparte."
  },
  {
    metodo: "Pago Móvil",
    categoria: "latinoamerica",
    pagaComision: "envia",
    fija: "$0",
    variable: "0.3%",
    variableNum: 0.3,
    minimo: "$1",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "VES",
    color: "#cf4647",
    info: "Tarifario del BCV (Gaceta Oficial, septiembre 2026): hasta 0,30% del monto con mínimo de Bs. 14 por operación persona a persona; para comercios hasta 1,5%. En montos chicos el mínimo pesa más. Quién paga depende del banco: se asumió que paga quien envía; confirmar."
  },
  {
    metodo: "Nequi",
    categoria: "latinoamerica",
    pagaComision: "ninguno",
    fija: "$0",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "COP",
    color: "#8B5CF6",
    info: "Según Nequi, las transferencias de Nequi a Nequi, a Bancolombia y a otros bancos son gratis. Desde el 6/10/2025 las transferencias entre bancos pasan por Bre-B (reemplazó a Transfiya). Desde un banco hacia Nequi puede haber costo según el plan de la cuenta de origen."
  },

  // LATINOAMÉRICA
  {
    metodo: "Bre-B",
    categoria: "latinoamerica",
    pagaComision: "ninguno",
    fija: "$0",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "COP",
    color: "#FFCC00",
    info: "Enviar y recibir es gratis para las personas. Límite por transferencia en 2026: COP 12.110.000 (1.000 UVB); cada banco puede fijar uno menor. Recibir con QR es gratis para personas; los comercios negocian su comisión. Está previsto que se cobre una tarifa desde el cuarto año del sistema.",
    nota: "Sin costo salvo excepciones puntuales"
  },
  {
    metodo: "Yape",
    categoria: "latinoamerica",
    pagaComision: "recibe",
    fija: "$0",
    variable: "0% / 2.95%*",
    variableNum: 0,
    minimo: "$1",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "PEN",
    color: "#6D28D9",
    info: "Es gratis para personas. Límite para recibir: S/ 25.750 por mes (5 UIT); el límite diario de envío ronda S/ 500 a S/ 2.000 según la configuración. Los negocios que superan ese tope pueden usar Yape Empresa, que cobra 2,95% de las ventas del día.",
    nota: "Sin comisión entre personas. 2.95% si quien recibe es empresa",
    tasaAlt: { pct: 2.95, etiqueta: "Quien recibe es una empresa" }
  },
  {
    metodo: "Transf. Soles PER",
    categoria: "latinoamerica",
    pagaComision: "ninguno",
    fija: "$0",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "Hasta 48h",
    demoraNum: 2,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "PEN",
    color: "#DC2626",
    info: "Las transferencias inmediatas entre bancos peruanos son sin comisión hasta S/ 500 o US$ 140 en la mayoría de bancos, cajas y financieras. Por encima de ese monto o en transferencias diferidas, cada banco fija su comisión. Las diferidas pueden demorar hasta un día."
  },
  {
    metodo: "Transf. Pesos CHI",
    categoria: "latinoamerica",
    pagaComision: "ninguno",
    fija: "$0",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "Hasta 48h",
    demoraNum: 2,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "CLP",
    color: "#2563EB",
    info: "En Chile la mayoría de las transferencias entre bancos son inmediatas y algunas pueden tardar hasta 24 horas hábiles. El costo depende del banco: BancoEstado eliminó el cobro de $300 en CuentaRUT, y Banco de Chile cobra $500 por transferencia a otros bancos en su cuenta corriente."
  },
  {
    metodo: "Pix",
    categoria: "latinoamerica",
    pagaComision: "ninguno",
    fija: "$0",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "BRL",
    color: "#00B9AE",
    info: "Gratis para personas físicas. Entre las 20h y las 6h rige un límite nocturno de R$ 1.000 por defecto (se puede cambiar). Si una cuenta de persona física se usa para actividad comercial, el banco puede cobrar tarifas; las cuentas de empresa pueden pagar."
  },

  // TARJETAS
  {
    metodo: "Débito",
    categoria: "tarjeta",
    pagaComision: "recibe",
    fija: "$0",
    variable: "2%",
    variableNum: 2,
    minimo: "$100",
    demora: "24-48h",
    demoraNum: 2,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "ARS",
    color: "#a855f7",
    info: "Como referencia, Mercado Pago cobra por tarjeta de débito 1,35% + IVA con acreditación inmediata, y 0,85% + IVA si se acredita en 2 días."
  },
  {
    metodo: "Crédito 1 cuota",
    categoria: "tarjeta",
    pagaComision: "recibe",
    fija: "$0",
    variable: "8%",
    variableNum: 8,
    minimo: "$100",
    demora: "30 días",
    demoraNum: 30,
    riesgo: "alto",
    riesgoNum: 3,
    moneda: "ARS",
    color: "#c084fc",
    info: "Como referencia, Mercado Pago cobra por tarjeta de crédito 6,99% + IVA con acreditación inmediata, 4,49% a 10 días, 3,39% a 18 días y 1,49% a 35 días. La tasa del dato actual no coincide con estas cifras; confirmar con tu cuenta."
  },

  // INTERNACIONAL
  {
    metodo: "PayPal",
    categoria: "internacional",
    pagaComision: "recibe",
    fija: "0.30 USD",
    variable: "5.4%",
    variableNum: 5.4,
    minimo: "$1",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "alto",
    riesgoNum: 3,
    moneda: "USD",
    color: "#0070E0",
    info: "Recordar que PayPal, al realizar reembolsos, no devuelve la comisión cobrada. Hay que tenerlo en cuenta para reajustar el monto. Comisión oficial para recibir pagos internacionales en Argentina: 5,40% + tarifa fija (USD 0,30). Además, convertir a pesos aplica un recargo en el tipo de cambio."
  },
  {
    metodo: "Wise",
    categoria: "internacional",
    pagaComision: "envia",
    fija: "$0",
    variable: "0.7%",
    variableNum: 0.7,
    minimo: "$1",
    demora: "24h",
    demoraNum: 1,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "USD/EUR",
    color: "#9EE86F",
    info: "La comisión de Wise se calcula como porcentaje del monto y varía según la moneda; para montos chicos hay una comisión mínima. Se usa el tipo de cambio real, sin recargo. Valor aproximado, confirmar en la calculadora de Wise.",
    nota: "La comisión la paga quien envía el dinero"
  },
  {
    metodo: "Payoneer",
    categoria: "internacional",
    pagaComision: "recibe",
    fija: "$0",
    variable: "1-4%",
    variableNum: 2.5,
    minimo: "$50",
    demora: "24-48h",
    demoraNum: 2,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "USD",
    color: "#ff4800",
    info: "Depende de cómo te pague el cliente: tarjeta de crédito hasta 3,99% + USD 0,49; débito ACH 1%; cuenta receptora en moneda local sin costo; en otra moneda 1% (mín. USD 1). Al retirar a un banco en moneda no local, entre 1% y 4%. Los marketplaces fijan sus propias tarifas."
  },
  {
    metodo: "Stripe",
    categoria: "internacional",
    pagaComision: "recibe",
    fija: "0.30 USD",
    variable: "3.6%",
    variableNum: 3.6,
    minimo: "$1",
    demora: "7 días",
    demoraNum: 7,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "USD",
    color: "#635BFF",
    info: "Tarifa de referencia en EE. UU.: 2,9% + USD 0,30 por tarjeta nacional (+1,5% tarjetas internacionales, +1% si hay conversión). La tarifa para Argentina no se pudo verificar; confirmar en el panel de Stripe."
  },
  {
    metodo: "Neteller",
    categoria: "internacional",
    pagaComision: "envia",
    fija: "$0",
    variable: "2.99%",
    variableNum: 2.99,
    minimo: "$1",
    demora: "48h",
    demoraNum: 2,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "USD",
    color: "#1a56db",
    info: "Enviar dinero a otro usuario Neteller cuesta 2,99% (mín. USD 0,50) y lo paga quien envía; recibir es gratis. Las transferencias internacionales y las conversiones de moneda pueden costar hasta 4,99%. Los niveles VIP o Neteller True pagan menos."
  },
  {
    metodo: "Skrill",
    categoria: "internacional",
    pagaComision: "envia",
    fija: "$0",
    variable: "2.99%",
    variableNum: 2.99,
    minimo: "$1",
    demora: "48h",
    demoraNum: 2,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "USD",
    color: "#8b2fc9",
    info: "Skrill a Skrill desde Argentina: 2,99% si es local (mín. EUR 0,50) y 6,98% si es internacional, a cargo de quien envía. Recibir es gratis. Si hay conversión de moneda se suma hasta 3,99%. Los usuarios True Skriller pagan menos."
  },
  {
    metodo: "Zelle",
    categoria: "internacional",
    pagaComision: "ninguno",
    fija: "$0",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "USD",
    color: "#6d28d9",
    info: "Solo funciona entre cuentas bancarias de EE. UU.: no admite transferencias internacionales. Zelle no cobra comisión, pero cada banco fija sus límites y puede cobrar cargos. La app independiente de Zelle dejó de funcionar el 1/4/2025; se usa desde el banco."
  },
  {
    metodo: "Zinli",
    categoria: "internacional",
    pagaComision: "ninguno",
    fija: "$0",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "24h",
    demoraNum: 1,
    riesgo: "bajo",
    riesgoNum: 1,
    moneda: "USD",
    color: "#7c3aed",
    info: "Según la ficha oficial en la App Store, enviar dinero entre usuarios Zinli y recibir dinero del exterior es gratis. Pueden aplicar costos al recargar, retirar o usar la tarjeta, y cuotas de mantenimiento anunciadas en 2024. No se pudo confirmar la tarifa completa."
  },
  {
    metodo: "Volet",
    categoria: "internacional",
    pagaComision: "recibe",
    fija: "$0",
    variable: "2.5%",
    variableNum: 2.5,
    minimo: "$1",
    demora: "48h",
    demoraNum: 2,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "USD/EUR",
    color: "#0891b2",
    info: "Las transferencias P2P entre cuentas personales de Volet son gratuitas e instantáneas, según su documentación. Los costos de depósito y retiro varían según el método. La comisión indicada es una estimación sin confirmar."
  },

  // CRIPTO
  {
    metodo: "USDT (TRC20)",
    categoria: "cripto",
    pagaComision: "envia",
    fija: "1 USDT",
    variable: "0%",
    variableNum: 0,
    minimo: "$10",
    demora: "5 min",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "USDT",
    color: "#26a17b",
    info: "No hay comisión porcentual. Retirar USDT por la red TRON desde Binance cuesta 1 USDT fijo por operación, con retiro mínimo de 10 USDT. Hay que elegir bien la red: si es la equivocada, los fondos pueden perderse.",
    nota: "La comisión de red la paga quien envía"
  },
  {
    metodo: "USDC",
    categoria: "cripto",
    pagaComision: "envia",
    fija: "0.30 USD",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "5 min",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "USDC",
    color: "#2775ca",
    info: "No hay comisión porcentual. Se paga la comisión de red al retirar, que depende de la red elegida: por BSC unos USD 0,29, por Arbitrum unos USD 0,50 y por TRC-20 unos USD 1. Por Ethereum (ERC-20) es mucho más cara. Elegir la red equivocada puede hacer perder los fondos.",
    nota: "La comisión de red la paga quien envía"
  },
  {
    metodo: "DAI",
    categoria: "cripto",
    pagaComision: "envia",
    fija: "$0",
    variable: "0.5%",
    variableNum: 0.5,
    minimo: "$1",
    demora: "5 min",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "DAI",
    color: "#f5ac37",
    nota: "La comisión de red la paga quien envía"
  },
  {
    metodo: "Bitcoin",
    categoria: "cripto",
    pagaComision: "envia",
    fija: "variable",
    variable: "0%",
    variableNum: 0,
    minimo: "$10",
    demora: "10-30 min",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "BTC",
    color: "#F7931A",
    info: "No hay comisión porcentual. Retirar BTC por la red Bitcoin desde Binance cuesta una comisión de red variable, del orden de 0,0002 BTC, y tarda entre 10 y 30 minutos. Por Lightning el costo es una fracción de centavo.",
    nota: "Comisión de minería variable según congestión de red"
  },
  {
    metodo: "Binance Pay",
    categoria: "cripto",
    pagaComision: "envia",
    fija: "0.50 USD",
    variable: "0%",
    variableNum: 0,
    minimo: "$1",
    demora: "Inmediato",
    demoraNum: 0,
    riesgo: "medio",
    riesgoNum: 2,
    moneda: "BNB/USDT",
    color: "#F3BA2F",
    info: "Las transferencias entre usuarios son internas y, en general, sin comisión. En regiones específicas aplica una comisión fija de USD 0,50 si el monto es menor a USD 100 y de USD 1 si es de USD 100 o más. Enviar a una billetera externa tiene comisiones de plataforma más la red."
  }
];

/* Valores numéricos derivados de los textos de la tabla */
datos.forEach(d => {
  const fija = String(d.fija).match(/[\d.]+/);
  d.fijaNum      = fija ? parseFloat(fija[0]) : 0;
  d.fijaVariable = !fija;
  d.minimoNum    = parseFloat(String(d.minimo).replace(/[^\d.]/g, "")) || 0;
});

/* ═══════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════ */
let filtroActivo  = "todos";
let filtroPaga    = "todos";
let busqueda      = "";
let sortField     = null;
let sortDir       = "asc";
let charts        = {};

/* ═══════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════ */
function getDatosFiltrados() {
  let resultado = [...datos];

  if (filtroActivo !== "todos") {
    resultado = resultado.filter(d => d.categoria === filtroActivo);
  }

  if (filtroPaga !== "todos") {
    resultado = resultado.filter(d => d.pagaComision === filtroPaga);
  }

  if (busqueda.trim()) {
    const q = busqueda.toLowerCase();
    resultado = resultado.filter(d =>
      d.metodo.toLowerCase().includes(q) ||
      d.categoria.toLowerCase().includes(q) ||
      d.moneda.toLowerCase().includes(q)
    );
  }

  if (sortField) {
    resultado.sort((a, b) => {
      let va = a[sortField];
      let vb = b[sortField];
      if (typeof va === "string") va = va.toLowerCase();
      if (typeof vb === "string") vb = vb.toLowerCase();
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ?  1 : -1;
      return 0;
    });
  }

  return resultado;
}

function getVariableColor(num) {
  if (num === 0) return "num-low";
  if (num <= 3)  return "num-low";
  if (num <= 7)  return "num-mid";
  return "num-high";
}

function getCatLabel(cat) {
  const map = {
    argentina:     { label: "🇦🇷 Argentina",     cls: "cat-argentina" },
    latinoamerica: { label: "🌎 Latinoamérica",  cls: "cat-latam" },
    internacional: { label: "🌍 Internacional",  cls: "cat-internacional" },
    cripto:        { label: "₿ Cripto",          cls: "cat-cripto" },
    tarjeta:       { label: "💳 Tarjeta",        cls: "cat-tarjeta" },
    base:          { label: "🏦 Base",            cls: "cat-base" },
  };
  return map[cat] || { label: cat, cls: "cat-base" };
}

function getPagaLabel(paga) {
  const map = {
    recibe:     { label: "Quien recibe",  cls: "paga-recibe",     icon: "⬇️" },
    envia:      { label: "Quien envía",   cls: "paga-envia",      icon: "⬆️" },
    compartido: { label: "Compartido",    cls: "paga-compartido", icon: "↔️" },
    ninguno:    { label: "Sin costo",     cls: "paga-ninguno",    icon: "✓"  },
  };
  return map[paga] || { label: paga, cls: "paga-ninguno", icon: "" };
}

/* ═══════════════════════════════════════════════
   KPI CARDS
═══════════════════════════════════════════════ */
function actualizarKPIs(filtrados) {
  document.getElementById("total-metodos").textContent = filtrados.length;

  const porCom = [...filtrados].sort((a, b) => a.variableNum - b.variableNum);
  const menorCom = porCom[0];
  if (menorCom) {
    document.getElementById("val-menor").textContent = menorCom.variable;
    document.getElementById("sub-menor").textContent = menorCom.metodo;
    document.getElementById("metodo-economico").textContent = menorCom.metodo;
  }

  const porDemora = [...filtrados].sort((a, b) => a.demoraNum - b.demoraNum);
  const masRapido = porDemora[0];
  if (masRapido) {
    document.getElementById("val-rapido").textContent = masRapido.demora;
    document.getElementById("sub-rapido").textContent = masRapido.metodo;
    document.getElementById("metodo-rapido").textContent = masRapido.metodo;
  }

  const bajos = filtrados.filter(d => d.riesgo === "bajo");
  document.getElementById("val-riesgo").textContent = "Riesgo bajo";
  document.getElementById("sub-riesgo").textContent =
    bajos.length + " método" + (bajos.length !== 1 ? "s" : "") + " seguros";

  const conCom = filtrados.filter(d => d.variableNum > 0);
  const promedio = conCom.length
    ? (conCom.reduce((s, d) => s + d.variableNum, 0) / conCom.length).toFixed(2)
    : "0";
  document.getElementById("val-promedio").textContent = promedio + "%";
}

/* ═══════════════════════════════════════════════
   TABLA
═══════════════════════════════════════════════ */
function renderTabla() {
  const tbody    = document.getElementById("tabla-body");
  const filtrados = getDatosFiltrados();

  actualizarKPIs(filtrados);
  document.getElementById("row-count").textContent =
    filtrados.length + " método" + (filtrados.length !== 1 ? "s" : "");

  if (filtrados.length === 0) {
    tbody.innerHTML = `
      <tr><td colspan="10">
        <div class="no-results">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <p>No se encontraron resultados</p>
        </div>
      </td></tr>`;
    return;
  }

  tbody.innerHTML = filtrados.map((d, i) => {
    const cat  = getCatLabel(d.categoria);
    const paga = getPagaLabel(d.pagaComision);
    const numCls = getVariableColor(d.variableNum);
    const delay  = Math.min(i * 0.03, 0.5);
    const infoHtml = d.info
      ? `<span class="info-btn" tabindex="0" role="button" aria-label="Información importante" data-info="${escAttr(d.info)}">!</span>`
      : `<span class="info-empty">—</span>`;
    return `
      <tr style="animation-delay:${delay}s;--mc:${d.color}">
        <td>
          <div class="method-cell">
            <span class="method-name">${d.metodo}</span>
          </div>
        </td>
        <td><span class="cat-badge ${cat.cls}">${cat.label}</span></td>
        <td class="num-cell ${d.fija === "$0" ? "num-low" : "num-mid"}">${d.fija}</td>
        <td class="num-cell ${numCls}">${d.variable}</td>
        <td style="color:var(--text-secondary);font-size:13px">${d.minimo}</td>
        <td style="color:var(--text-secondary);font-size:13px">${d.demora}</td>
        <td>
          <span class="risk-badge risk-${d.riesgo}">
            <span class="risk-dot"></span>${d.riesgo}
          </span>
        </td>
        <td>
          <span class="paga-badge ${paga.cls}">
            <span class="paga-icon">${paga.icon}</span>${paga.label}
          </span>
        </td>
        <td><span class="currency-tag">${d.moneda}</span></td>
        <td class="info-cell">${infoHtml}</td>
      </tr>`;
  }).join("");

  actualizarGraficos(filtrados);
}

/* ═══════════════════════════════════════════════
   INFO IMPORTANTE (tooltip al pasar el cursor)
═══════════════════════════════════════════════ */
function escAttr(t) {
  return String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

(function initInfoTooltip() {
  const tip = document.createElement("div");
  tip.className = "info-popover";
  tip.setAttribute("role", "tooltip");
  document.body.appendChild(tip);

  function mostrar(el) {
    tip.textContent = el.dataset.info;
    tip.classList.add("visible");
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let left = Math.min(Math.max(8, r.right - w), window.innerWidth - w - 8);
    let top = r.top - h - 10;
    if (top < 8) top = r.bottom + 10;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }
  function ocultar() { tip.classList.remove("visible"); }

  document.addEventListener("mouseover", e => { const b = e.target.closest(".info-btn"); if (b) mostrar(b); });
  document.addEventListener("mouseout",  e => { if (e.target.closest(".info-btn")) ocultar(); });
  document.addEventListener("focusin",   e => { const b = e.target.closest(".info-btn"); if (b) mostrar(b); });
  document.addEventListener("focusout",  ocultar);
  window.addEventListener("scroll", ocultar, true);
})();

/* ═══════════════════════════════════════════════
   ORDENAMIENTO
═══════════════════════════════════════════════ */
document.querySelectorAll("thead th[data-sort]").forEach(th => {
  th.addEventListener("click", () => {
    const field = th.dataset.sort;
    sortDir = sortField === field && sortDir === "asc" ? "desc" : "asc";
    sortField = field;
    document.querySelectorAll("thead th").forEach(t => t.classList.remove("sort-asc","sort-desc"));
    th.classList.add(sortDir === "asc" ? "sort-asc" : "sort-desc");
    const icon = th.querySelector(".sort-icon");
    if (icon) icon.textContent = sortDir === "asc" ? "↑" : "↓";
    renderTabla();
  });
});

/* ═══════════════════════════════════════════════
   FILTRO CATEGORÍA
═══════════════════════════════════════════════ */
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filtroActivo = btn.dataset.filter;
    renderTabla();
  });
});

/* ═══════════════════════════════════════════════
   FILTRO QUIÉN PAGA
═══════════════════════════════════════════════ */
document.querySelectorAll(".absorbe-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".absorbe-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filtroPaga = btn.dataset.absorbe;
    renderTabla();
  });
});

/* ═══════════════════════════════════════════════
   BÚSQUEDA
═══════════════════════════════════════════════ */
document.getElementById("search-input").addEventListener("input", e => {
  busqueda = e.target.value;
  renderTabla();
});

/* ═══════════════════════════════════════════════
   CHART.JS CONFIG GLOBAL
═══════════════════════════════════════════════ */
Chart.defaults.color = "#71717a";
Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
Chart.defaults.font.size = 12;

/* ═══════════════════════════════════════════════
   GRÁFICOS
═══════════════════════════════════════════════ */
function actualizarGraficos(filtrados) {

  // ── 1. BARRAS: comisión variable ──────────────
  if (charts.barras) charts.barras.destroy();
  charts.barras = new Chart(document.getElementById("grafico-barras"), {
    type: "bar",
    data: {
      labels: filtrados.map(d => d.metodo),
      datasets: [{
        label: "Comisión variable (%)",
        data: filtrados.map(d => d.variableNum),
        backgroundColor: filtrados.map(d => d.color + "80"),
        borderColor:     filtrados.map(d => d.color),
        borderWidth: 1.5,
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "rgba(18,18,22,0.95)",
          borderColor: "rgba(255,255,255,0.1)",
          borderWidth: 1,
          padding: 12,
          callbacks: { label: ctx => ` Comisión: ${ctx.parsed.y}%` }
        }
      },
      scales: {
        x: { grid: { display: false }, border: { display: false },
             ticks: { maxRotation: 45, font: { size: 10 }, color: "#52525b" } },
        y: { grid: { color: "rgba(255,255,255,0.04)" }, border: { display: false },
             ticks: { callback: v => v + "%", font: { size: 11 }, color: "#52525b" } }
      },
      animation: { duration: 600, easing: "easeOutQuart" }
    }
  });

  // ── 2. DONUT: por categoría ───────────────────
  const catCount = {};
  filtrados.forEach(d => { catCount[d.categoria] = (catCount[d.categoria] || 0) + 1; });
  const catColors = {
    argentina:"#009EE3", latinoamerica:"#10b981",
    internacional:"#635BFF", cripto:"#F3BA2F",
    tarjeta:"#a855f7", base:"#71717a"
  };
  const donutColors = Object.keys(catCount).map(k => catColors[k] || "#71717a");

  if (charts.donut) charts.donut.destroy();
  charts.donut = new Chart(document.getElementById("grafico-donut"), {
    type: "doughnut",
    data: {
      labels: Object.keys(catCount).map(k => getCatLabel(k).label),
      datasets: [{
        data: Object.values(catCount),
        backgroundColor: donutColors.map(c => c + "99"),
        borderColor: donutColors,
        borderWidth: 2,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "68%",
      plugins: {
        legend: { position: "bottom",
          labels: { padding: 14, usePointStyle: true, pointStyleWidth: 8,
                    font: { size: 11 }, color: "#a1a1aa" } },
        tooltip: {
          backgroundColor: "rgba(18,18,22,0.95)",
          borderColor: "rgba(255,255,255,0.1)",
          borderWidth: 1, padding: 12,
          callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed} métodos` }
        }
      },
      animation: { duration: 700, easing: "easeOutQuart" }
    }
  });

  // ── 3. BARRAS: quién paga la comisión ─────────
  const pagaCount = { recibe: 0, envia: 0, compartido: 0, ninguno: 0 };
  filtrados.forEach(d => {
    if (pagaCount[d.pagaComision] !== undefined) pagaCount[d.pagaComision]++;
  });

  if (charts.comparativa) charts.comparativa.destroy();
  charts.comparativa = new Chart(document.getElementById("grafico-comparativa"), {
    type: "bar",
    data: {
      labels: ["Quien recibe", "Quien envía", "Compartido", "Sin costo"],
      datasets: [{
        label: "Cantidad de métodos",
        data: [pagaCount.recibe, pagaCount.envia, pagaCount.compartido, pagaCount.ninguno],
        backgroundColor: ["#635BFF80","#f9731680","#F3BA2F80","#22c55e80"],
        borderColor:     ["#635BFF",  "#f97316",  "#F3BA2F",  "#22c55e"],
        borderWidth: 1.5,
        borderRadius: 8,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "rgba(18,18,22,0.95)",
          borderColor: "rgba(255,255,255,0.1)",
          borderWidth: 1, padding: 12,
          callbacks: { label: ctx => ` ${ctx.parsed.y} métodos` }
        }
      },
      scales: {
        x: { grid: { display: false }, border: { display: false },
             ticks: { font: { size: 12 }, color: "#a1a1aa" } },
        y: { grid: { color: "rgba(255,255,255,0.04)" }, border: { display: false },
             ticks: { stepSize: 1, callback: v => Math.round(v),
                      font: { size: 11 }, color: "#52525b" } }
      },
      animation: { duration: 700, easing: "easeOutQuart" }
    }
  });
}

/* ═══════════════════════════════════════════════
   SIMULADOR DE COMISIONES
═══════════════════════════════════════════════ */

// <calc>
// Fracción de la comisión que absorbe cada parte según "quién paga".
const REPARTO = {
  recibe:     { emisor: 0,   receptor: 1   },
  envia:      { emisor: 1,   receptor: 0   },
  compartido: { emisor: 0.5, receptor: 0.5 },
  ninguno:    { emisor: 0,   receptor: 0   },
};

// modo "recibe": `monto` es lo que debe llegar al receptor → calcula cuánto paga el emisor.
// modo "paga":   `monto` es lo que sale de la cuenta del emisor → calcula cuánto recibe el receptor.
function calcularEnvio(d, modo, monto, usarTasaAlt) {
  const sinCosto = d.pagaComision === "ninguno";
  const reparto  = REPARTO[d.pagaComision] || REPARTO.ninguno;
  const tasaPct  = sinCosto ? 0 : (usarTasaAlt && d.tasaAlt ? d.tasaAlt.pct : d.variableNum);
  const tasa     = tasaPct / 100;
  const fija     = sinCosto ? 0 : d.fijaNum;
  const ke = reparto.emisor;
  const kr = reparto.receptor;

  // base = monto nominal sobre el que se calcula la comisión
  //   comisión   = base·tasa + fija
  //   desembolsa = base + ke·comisión     (lo que paga el emisor)
  //   recibe     = base − kr·comisión     (lo que llega al receptor)
  const base = modo === "paga"
    ? (monto - ke * fija) / (1 + ke * tasa)
    : (monto + kr * fija) / (1 - kr * tasa);

  if (!(base > 0)) {
    return { error: "El monto es menor que la comisión fija: no alcanza a cubrirla." };
  }

  const comisionVariable = base * tasa;
  const comision     = comisionVariable + fija;
  const pagaEmisor   = ke * comision;
  const pagaReceptor = kr * comision;
  const desembolsa   = base + pagaEmisor;
  const recibe       = base - pagaReceptor;

  if (!(recibe > 0)) {
    return { error: "La comisión es mayor o igual al monto: no llegaría nada al receptor." };
  }

  return { base, tasaPct, fija, comisionVariable, comision, pagaEmisor, pagaReceptor, desembolsa, recibe };
}
// </calc>

const fmtMonto = n => n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function renderSimulador() {
  const d     = datos[Number(document.getElementById("sim-metodo").value)];
  const modo  = document.querySelector(".sim-mode.active").dataset.modo;
  const monto = parseFloat(document.getElementById("sim-monto").value);
  const alt   = document.getElementById("sim-alt");
  const out   = document.getElementById("sim-resultado");

  document.getElementById("sim-moneda").textContent = d.moneda;
  const simSec = document.getElementById("simulador");
  simSec.style.setProperty("--mc", d.color);
  document.getElementById("sim-chip-name").textContent = d.metodo;
  document.getElementById("sim-monto-label").textContent =
    modo === "recibe" ? "Monto que quiero recibir" : "Monto total que voy a pagar";

  document.getElementById("sim-alt-wrap").hidden = !d.tasaAlt;
  if (d.tasaAlt) {
    document.getElementById("sim-alt-text").textContent = `${d.tasaAlt.etiqueta} (${d.tasaAlt.pct}%)`;
  } else {
    alt.checked = false;
  }

  if (!(monto > 0)) {
    out.innerHTML = `<div class="sim-empty">Ingresá un monto mayor a 0 para ver el detalle de comisiones.</div>`;
    return;
  }

  const r = calcularEnvio(d, modo, monto, alt.checked);
  if (r.error) {
    out.innerHTML = `<div class="sim-error">${r.error}</div>`;
    return;
  }

  const m     = n => `${fmtMonto(n)} <small>${d.moneda}</small>`;
  const paga  = getPagaLabel(d.pagaComision);
  const costo = Number((r.comision / r.desembolsa * 100).toFixed(2));
  const tasa  = Number(r.tasaPct.toFixed(2));

  const frases = {
    recibe:     `En ${d.metodo} la comisión la paga quien recibe: se descuenta del monto que llega.`,
    envia:      `En ${d.metodo} la comisión la paga quien envía: se suma a lo que sale de su cuenta.`,
    compartido: `En ${d.metodo} la comisión se reparte en partes iguales entre quien envía y quien recibe.`,
    ninguno:    `${d.metodo} no cobra comisión: el receptor recibe exactamente lo que paga el emisor.`,
  };

  const fila = (label, valor, cls = "") =>
    `<div class="sim-row ${cls}"><span>${label}</span><span>${valor}</span></div>`;

  const avisos = [];
  if (r.base < d.minimoNum) {
    avisos.push(`El monto base (${fmtMonto(r.base)} ${d.moneda}) está por debajo del mínimo del método (${d.minimo}).`);
  }
  if (d.fijaVariable) {
    avisos.push("La comisión fija de este método es variable (depende de la red) y no está incluida en el cálculo.");
  }
  if (/\d-\d/.test(d.variable)) {
    avisos.push(`La comisión es un rango (${d.variable}); el cálculo usa ${d.variableNum}% como estimación.`);
  }

  out.innerHTML = `
    <div class="sim-hero">
      <div class="sim-big ${modo === "recibe" ? "sim-big-main" : ""}">
        <span class="sim-big-label">El emisor paga</span>
        <span class="sim-big-value">${m(r.desembolsa)}</span>
        <span class="sim-big-sub">${r.pagaEmisor > 0 ? "incluye " + fmtMonto(r.pagaEmisor) + " de comisión" : "sin recargo por comisión"}</span>
      </div>
      <div class="sim-arrow" aria-hidden="true">→</div>
      <div class="sim-big ${modo === "paga" ? "sim-big-main" : ""}">
        <span class="sim-big-label">El receptor recibe</span>
        <span class="sim-big-value">${m(r.recibe)}</span>
        <span class="sim-big-sub">${r.pagaReceptor > 0 ? "tras descontar " + fmtMonto(r.pagaReceptor) + " de comisión" : "sin descuento por comisión"}</span>
      </div>
    </div>

    <div class="sim-detail">
      <div class="sim-detail-head">
        <span class="sim-label">Detalle de comisiones</span>
        <span class="paga-badge ${paga.cls}"><span class="paga-icon">${paga.icon}</span>Paga: ${paga.label}</span>
      </div>
      ${fila("Monto base", m(r.base))}
      ${fila(`Comisión variable (${tasa}%)`, m(r.comisionVariable))}
      ${fila("Comisión fija", d.fijaVariable ? "variable" : m(r.fija))}
      ${fila("Comisión total", m(r.comision), "sim-total")}
      ${fila("La paga el emisor (se suma a su pago)", m(r.pagaEmisor))}
      ${fila("La paga el receptor (se descuenta de lo que llega)", m(r.pagaReceptor))}
      ${fila("Comisión sobre lo que paga el emisor", costo + "%")}
      ${fila("Acreditación", d.demora)}
    </div>

    <div class="sim-note">${frases[d.pagaComision] || ""}${d.nota ? " " + d.nota + "." : ""}</div>
    ${avisos.map(a => `<div class="sim-warn">${a}</div>`).join("")}
  `;
}

/* ═══════════════════════════════════════════════
   SELECTOR DE MÉTODO (desplegable oscuro con ícono y color)
═══════════════════════════════════════════════ */
const ICONOS = { "Efectivo":"$", "Transferencia bancaria":"⇄", "USDT (TRC20)":"₮", "USDC":"$", "DAI":"◈", "Bitcoin":"₿", "Binance Pay":"B", "Pix":"px", "Bre-B":"B", "Pago Móvil":"PM", "Transf. Soles PER":"S/", "Transf. Pesos CHI":"CL", "Mercado Pago":"MP", "Mercado Crédito":"MC", "Crédito 1 cuota":"C1", "Débito":"D" };

function iniciales(nombre) {
  if (ICONOS[nombre]) return ICONOS[nombre];
  const p = nombre.replace(/[()]/g, "").split(/\s+/).filter(Boolean);
  return (p.length > 1 ? p[0][0] + p[1][0] : p[0].slice(0, 2)).toUpperCase();
}

// Aclara el color de marca si es muy oscuro, para que se lea sobre fondo negro
function colorLegible(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  if (lum < 0.5) {
    const t = (0.5 - lum) * 1.1 + 0.15;
    r = Math.round(r + (255 - r) * t); g = Math.round(g + (255 - g) * t); b = Math.round(b + (255 - b) * t);
  }
  return `rgb(${r},${g},${b})`;
}

function metodoItemHtml(d) {
  return `<span class="mlogo" style="--c:${d.color}">${iniciales(d.metodo)}</span>` +
         `<span class="mname" style="color:${colorLegible(d.color)}">${d.metodo}</span>`;
}

function initSelectorMetodo(sel, onChange) {
  const btn  = document.getElementById("msel-btn");
  const list = document.getElementById("msel-list");
  const wrap = document.getElementById("msel");

  const grupos = {};
  datos.forEach((d, i) => { (grupos[d.categoria] = grupos[d.categoria] || []).push(i); });
  list.innerHTML = Object.keys(grupos).map(cat => `
    <li class="msel-group" role="presentation">${getCatLabel(cat).label}</li>
    ${grupos[cat].map(i => `<li class="msel-opt" role="option" data-i="${i}" tabindex="-1">${metodoItemHtml(datos[i])}</li>`).join("")}
  `).join("");

  function pintarBoton() {
    const d = datos[Number(sel.value)];
    btn.innerHTML = metodoItemHtml(d) + `<span class="msel-caret">▾</span>`;
    list.querySelectorAll(".msel-opt").forEach(o => o.setAttribute("aria-selected", o.dataset.i === sel.value));
  }
  function abrir() {
    list.hidden = false; btn.setAttribute("aria-expanded", "true");
    const cur = list.querySelector('.msel-opt[aria-selected="true"]');
    if (cur) { cur.focus(); cur.scrollIntoView({ block: "nearest" }); }
  }
  function cerrar(foco) {
    list.hidden = true; btn.setAttribute("aria-expanded", "false");
    if (foco) btn.focus();
  }
  function elegir(i) {
    sel.value = String(i);
    pintarBoton(); cerrar(true); onChange();
  }

  btn.addEventListener("click", () => (list.hidden ? abrir() : cerrar(false)));
  list.addEventListener("click", e => { const o = e.target.closest(".msel-opt"); if (o) elegir(o.dataset.i); });
  list.addEventListener("keydown", e => {
    const opts = [...list.querySelectorAll(".msel-opt")];
    const k = opts.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); (opts[k + 1] || opts[0]).focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); (opts[k - 1] || opts[opts.length - 1]).focus(); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (k >= 0) elegir(opts[k].dataset.i); }
    else if (e.key === "Escape") { e.preventDefault(); cerrar(true); }
    else if (e.key === "Tab") { cerrar(false); }
  });
  document.addEventListener("click", e => { if (!wrap.contains(e.target)) cerrar(false); });
  pintarBoton();
}

function initSimulador() {
  const sel   = document.getElementById("sim-metodo");
  const monto = document.getElementById("sim-monto");
  const alt   = document.getElementById("sim-alt");

  sel.innerHTML = datos.map((d, i) => `<option value="${i}">${d.metodo}</option>`).join("");

  const mp = datos.findIndex(d => d.metodo === "Mercado Pago");
  sel.value = String(mp >= 0 ? mp : 0);

  document.querySelectorAll(".sim-mode").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sim-mode").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderSimulador();
    });
  });

  initSelectorMetodo(sel, () => { alt.checked = false; renderSimulador(); });
  monto.addEventListener("input", renderSimulador);
  alt.addEventListener("change", renderSimulador);

  renderSimulador();
}

/* ═══════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => { renderTabla(); initSimulador(); });
