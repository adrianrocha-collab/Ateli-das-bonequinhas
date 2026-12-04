/* ============================================================
   Ateliê das Bonequinhas - Versão Princesa Disney 👑✨
   Desenho SVG original (funcional) + novas funcionalidades
   ============================================================ */

const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);

// Embaralhamento justo (Fisher-Yates)
function embaralhar(lista) {
  const v = lista.slice();
  for (let i = v.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [v[i], v[k]] = [v[k], v[i]];
  }
  return v;
}

/* ----------------------- Dados (nomes originais) ----------------------- */

const NOMES = [
  "Aurora", "Bia", "Cecília", "Duda", "Eloá", "Fênix",
  "Gabi", "Helena", "Isis", "Júlia", "Kiara", "Lara",
  "Mel", "Nina", "Olívia", "Pietra", "Quitéria", "Rafa",
  "Sofia", "Tati", "Ursula", "Vivi", "Wanda", "Xuxa",
  "Yasmin", "Zoe", "Alice", "Bruna", "Clara", "Dani",
  "Emília", "Flora"
];

const PELES = ["#ffe0c8", "#f6c9a5", "#e3a977", "#c68656", "#9a6140", "#fbd3d0"];

// Cores de cabelo (marcantes para crianças)
const CORES_CABELO = [
  { nome: "Preto", cor: "#2b2b2b" },
  { nome: "Castanho", cor: "#8b5a2b" },
  { nome: "Loiro", cor: "#f0d27a" },
  { nome: "Ruivo", cor: "#c04000" },
  { nome: "Rosa", cor: "#d94a9e" },
  { nome: "Roxo", cor: "#8a5bff" },
  { nome: "Azul", cor: "#3a9fd9" },
  { nome: "Verde", cor: "#4cc98a" }
];

// Tipos de cabelo
const TIPOS_CABELO = [
  { nome: "Liso", key: "liso", hs: 0 },
  { nome: "Ondulado", key: "ondulado", hs: 1 },
  { nome: "Cacheado", key: "cacheado", hs: 5 },
  { nome: "Crespo", key: "crespo", hs: 2 }
];

// Cores dos olhos
const CORES_OLHOS = [
  { nome: "Castanho", cor: "#8b5a2b" },
  { nome: "Verde", cor: "#4caf50" },
  { nome: "Azul", cor: "#2196f3" },
  { nome: "Preto", cor: "#222222" }
];

// Cada roupa ganha um atributo e perde outro, com quantidades diferentes
const ROUPAS = [
  { nome: "Vestido de Bailarina", key: "bailarina", out: 0, ganha: "beleza", ganhaQtd: 3, perde: "fofura", perdeQtd: 2 },
  { nome: "Vestido de Fada", key: "fada", out: 1, ganha: "fofura", ganhaQtd: 4, perde: "docura", perdeQtd: 1 },
  { nome: "Vestido de Gala", key: "gala", out: 8, ganha: "beleza", ganhaQtd: 5, perde: "dripe", perdeQtd: 3 },
  { nome: "Vestido de Campo", key: "campo", out: 3, ganha: "docura", ganhaQtd: 3, perde: "beleza", perdeQtd: 2 },
  { nome: "Vestido de Noite", key: "noite", out: 4, ganha: "dripe", ganhaQtd: 4, perde: "docura", perdeQtd: 2 },
  { nome: "Vestido de Inverno", key: "inverno", out: 9, ganha: "fofura", ganhaQtd: 3, perde: "dripe", perdeQtd: 1 }
];

const ACESSORIOS = ["Nenhum", "Coroa de Princesa", "Laço de Cetim", "Brinco de Pérola"];

// Paletas de vestido [cor principal, detalhe]
const PAL = [
  ["#ff6fa5", "#ffd1e3"],
  ["#7c5cff", "#d9d0ff"],
  ["#35b6a4", "#c8f2ea"],
  ["#ffb23f", "#fff0c9"],
  ["#4aa3ff", "#d4eaff"],
  ["#ef5350", "#ffd6d4"],
  ["#8bc34a", "#e6f5c9"],
  ["#ab47bc", "#f1d4f6"],
  ["#ff4fd8", "#ffe6f9"],
  ["#ff9800", "#ffe0b2"]
];

/* ----------------------- Perguntas (nível 3º/4º ano) ----------------------- */

// certa: resposta correta; erradas: as outras opções (a ordem é embaralhada na tela)
const PERGUNTAS = [
  { tema: "➗ Matemática", q: "Quanto é 7 × 8?", certa: "56", erradas: ["54", "48", "63"] },
  { tema: "➗ Matemática", q: "Quanto é 9 × 6?", certa: "54", erradas: ["56", "45", "63"] },
  { tema: "➗ Matemática", q: "Quanto é 72 ÷ 8?", certa: "9", erradas: ["8", "7", "6"] },
  { tema: "➗ Matemática", q: "Quanto é 145 + 278?", certa: "423", erradas: ["413", "323", "433"] },
  { tema: "➗ Matemática", q: "Quanto é 500 - 163?", certa: "337", erradas: ["347", "437", "363"] },
  { tema: "➗ Matemática", q: "A rainha tinha 24 joias e deu um quarto delas. Com quantas ficou?", certa: "18", erradas: ["6", "20", "12"] },
  { tema: "➗ Matemática", q: "O baile começa às 14h45 e dura 1h30. A que horas termina?", certa: "16h15", erradas: ["15h75", "16h00", "15h15"] },
  { tema: "➗ Matemática", q: "3 vestidos custam 45 moedas. Quanto custam 5 vestidos iguais?", certa: "75 moedas", erradas: ["60 moedas", "90 moedas", "55 moedas"] },
  { tema: "➗ Matemática", q: "Qual número completa a sequência: 3, 6, 12, 24, ...?", certa: "48", erradas: ["30", "36", "42"] },
  { tema: "➗ Matemática", q: "Quantos lados tem um hexágono?", certa: "6", erradas: ["5", "7", "8"] },
  { tema: "📚 Português", q: "Qual é o plural de 'pão'?", certa: "pães", erradas: ["pãos", "pões", "pãeses"] },
  { tema: "📚 Português", q: "Qual palavra está escrita corretamente?", certa: "exceção", erradas: ["excessão", "esceção", "eceção"] },
  { tema: "📚 Português", q: "Qual é o antônimo (o contrário) de 'generoso'?", certa: "egoísta", erradas: ["bondoso", "gentil", "alegre"] },
  { tema: "📚 Português", q: "Qual é um sinônimo de 'veloz'?", certa: "rápido", erradas: ["lento", "pesado", "calmo"] },
  { tema: "📚 Português", q: "Na frase 'A princesa dançou lindamente', qual palavra é o verbo?", certa: "dançou", erradas: ["princesa", "lindamente", "A"] },
  { tema: "📚 Português", q: "Quantas sílabas tem a palavra 'borboleta'?", certa: "4", erradas: ["3", "5", "2"] },
  { tema: "📚 Português", q: "Qual destas palavras é proparoxítona?", certa: "lâmpada", erradas: ["castelo", "café", "anel"] },
  { tema: "🔬 Ciências", q: "Qual é o planeta mais próximo do Sol?", certa: "Mercúrio", erradas: ["Vênus", "Terra", "Marte"] },
  { tema: "🔬 Ciências", q: "Qual gás as plantas absorvem para fazer fotossíntese?", certa: "Gás carbônico", erradas: ["Oxigênio", "Hélio", "Hidrogênio"] },
  { tema: "🔬 Ciências", q: "Qual destes animais é um mamífero?", certa: "Golfinho", erradas: ["Tubarão", "Pinguim", "Jacaré"] },
  { tema: "🔬 Ciências", q: "Como se chama a passagem da água líquida para vapor?", certa: "Evaporação", erradas: ["Condensação", "Solidificação", "Fusão"] },
  { tema: "🔬 Ciências", q: "Qual órgão bombeia o sangue pelo corpo?", certa: "Coração", erradas: ["Pulmão", "Fígado", "Estômago"] },
  { tema: "🔬 Ciências", q: "Quantas patas tem uma aranha?", certa: "8", erradas: ["6", "10", "4"] },
  { tema: "🌎 Geografia", q: "Qual é a capital do Brasil?", certa: "Brasília", erradas: ["Rio de Janeiro", "São Paulo", "Salvador"] },
  { tema: "🌎 Geografia", q: "Qual é o maior oceano do planeta?", certa: "Pacífico", erradas: ["Atlântico", "Índico", "Ártico"] },
  { tema: "🌎 Geografia", q: "Em qual região do Brasil fica a Bahia?", certa: "Nordeste", erradas: ["Norte", "Sudeste", "Sul"] },
  { tema: "🌎 Geografia", q: "Em que continente fica o Egito?", certa: "África", erradas: ["Ásia", "Europa", "América"] },
  { tema: "📜 História", q: "Em que ano o Brasil se tornou independente?", certa: "1822", erradas: ["1500", "1889", "1922"] },
  { tema: "📜 História", q: "Quem assinou a Lei Áurea, em 1888?", certa: "Princesa Isabel", erradas: ["Dom Pedro I", "Tiradentes", "Dom João VI"] },
  { tema: "🧩 Lógica", q: "Se hoje é quinta-feira, que dia será daqui a 10 dias?", certa: "Domingo", erradas: ["Sábado", "Segunda-feira", "Sexta-feira"] },
  { tema: "🧩 Lógica", q: "Ana é mais alta que Bia, e Bia é mais alta que Clara. Quem é a mais baixa?", certa: "Clara", erradas: ["Ana", "Bia", "Não dá para saber"] }
];

const PONTOS_PARA_GANHAR = 5;

/* ----------------------- Atributos e frases ----------------------- */

const ATRIBUTOS = [
  { key: "beleza", nome: "Beleza", emoji: "💄" },
  { key: "fofura", nome: "Fofura", emoji: "🧸" },
  { key: "docura", nome: "Doçura", emoji: "🍭" },
  { key: "dripe", nome: "Dripe", emoji: "😎" }
];

function infoAtributo(key) {
  return ATRIBUTOS.find((a) => a.key === key);
}

/* Gerador pseudoaleatório com semente: cada personagem sempre tem os mesmos valores */
function criarRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ----------------------- Moedas, níveis e desbloqueio ----------------------- */

const CHAVE_MOEDAS = "atelie-moedas";
const CHAVE_DESBLOQUEADOS = "atelie-desbloqueados";
const MOEDAS_QUIZ = 2;     // moedas por vencer o Modo Quiz
const MOEDAS_BELEZA = 3;   // moedas por vencer o Modo Beleza
const RODADAS_BELEZA = 3;

const NOMES_CUSTO_10 = [
  "Zoe", "Emília", "Dani", "Xuxa", "Yasmin", "Rafa", "Sofia",
  "Tati", "Nina", "Mel", "Lara", "Gabi", "Fênix", "Aurora",
  "Bia", "Helena", "Flora"
];
const NOMES_CUSTO_5 = [
  "Cecília", "Duda", "Isis", "Júlia", "Olívia",
  "Pietra", "Ursula", "Vivi", "Alice", "Bruna"
];
// Já liberadas (custo 0): Clara, Wanda, Quitéria, Eloá e Kiara

function custoDoPersonagem(nome) {
  if (NOMES_CUSTO_10.includes(nome)) return 10;
  if (NOMES_CUSTO_5.includes(nome)) return 5;
  return 0;
}

// Quanto mais caro o personagem, maiores os atributos (com variação entre elas)
const FAIXA_ATRIBUTOS = { 10: [8, 13], 5: [4, 8], 0: [2, 6] };

function atributosPorCusto(custo, i) {
  const rnd = criarRng(1000 + i * 97);
  const [min, max] = FAIXA_ATRIBUTOS[custo];
  const attrs = {};
  ATRIBUTOS.forEach((a) => (attrs[a.key] = min + Math.floor(rnd() * (max - min + 1))));

  // Cada personagem tem um ponto forte e um ponto fraco
  const iForte = Math.floor(rnd() * ATRIBUTOS.length);
  let iFraco = Math.floor(rnd() * ATRIBUTOS.length);
  if (iFraco === iForte) iFraco = (iForte + 1) % ATRIBUTOS.length;
  attrs[ATRIBUTOS[iForte].key] += 1 + Math.floor(rnd() * 3);
  attrs[ATRIBUTOS[iFraco].key] = Math.max(1, attrs[ATRIBUTOS[iFraco].key] - Math.floor(rnd() * 3));
  return attrs;
}

/* Atributos base + efeito da roupa escolhida */
function atributosEfetivos(p, roupaIdx = p.roupa) {
  const r = ROUPAS[roupaIdx];
  const v = { ...p.attrs };
  v[r.ganha] += r.ganhaQtd;
  v[r.perde] = Math.max(0, v[r.perde] - r.perdeQtd);
  return v;
}

function textoRoupa(r) {
  return `+${r.ganhaQtd} ${infoAtributo(r.ganha).nome}, -${r.perdeQtd} ${infoAtributo(r.perde).nome}`;
}

function htmlAtributos(p, mini, roupaIdx = p.roupa) {
  const v = atributosEfetivos(p, roupaIdx);
  return ATRIBUTOS.map((a) => {
    if (mini) {
      return `<span class="attr-mini" title="${a.nome}">${a.emoji} ${v[a.key]}</span>`;
    }
    const d = v[a.key] - p.attrs[a.key];
    const delta = d === 0 ? "" : ` <small class="attr-delta ${d > 0 ? "pos" : "neg"}">${d > 0 ? "+" : ""}${d}</small>`;
    return `<div class="attr-linha"><span class="attr-nome">${a.emoji} ${a.nome}</span><span class="attr-valor">${v[a.key]}${delta}</span></div>`;
  }).join("");
}

function carregarProgresso() {
  desbloqueados = new Set(personagens.filter((p) => p.custo === 0).map((p) => p.id));
  try {
    moedas = parseInt(localStorage.getItem(CHAVE_MOEDAS), 10) || 0;
    const salvos = JSON.parse(localStorage.getItem(CHAVE_DESBLOQUEADOS) || "[]");
    salvos.forEach((id) => {
      if (personagens[id]) desbloqueados.add(id);
    });
  } catch (e) {
    /* sem armazenamento: o progresso vale só enquanto a página estiver aberta */
  }
}

function salvarProgresso() {
  try {
    localStorage.setItem(CHAVE_MOEDAS, String(moedas));
    localStorage.setItem(CHAVE_DESBLOQUEADOS, JSON.stringify([...desbloqueados]));
  } catch (e) {
    /* ignora */
  }
}

function atualizarMoedas() {
  $("moedas-inicio").textContent = moedas;
  $("estrelas").textContent = `🪙 ${moedas}`;
}

function tentarDesbloquear(p) {
  if (moedas < p.custo) {
    toast(`Faltam ${p.custo - moedas} 🪙 para desbloquear ${p.nome}!`);
    return;
  }
  if (!confirm(`Desbloquear ${p.nome} por ${p.custo} moedas?`)) return;
  moedas -= p.custo;
  desbloqueados.add(p.id);
  salvarProgresso();
  atualizarMoedas();
  montarGridInicio();
  toast(`${p.nome} desbloqueada! 🎉`);
}


/* ----------------------- Estado ----------------------- */

let personagens = [];
let usuarioIndex = 0;
let etapa = "inicio";
let pontosUsuario = 0;
let pontosIA = [];
let perguntaAtual = 0;
let quizRespondendo = false;
let ordemPerguntas = [];
let competidorasIA = [];
let resultadoFinal = [];
let moedas = 0;
let desbloqueados = new Set();

/* ----------------------- Inicialização ----------------------- */

function criarPersonagens() {
  personagens = NOMES.map((nome, i) => {
    const tipo = TIPOS_CABELO[i % TIPOS_CABELO.length];
    // Roupa inicial sorteada (sempre a mesma para cada personagem)
    const roupaIdx = Math.floor(criarRng(500 + i * 31)() * ROUPAS.length);
    const roupa = ROUPAS[roupaIdx];
    const custo = custoDoPersonagem(nome);
    return {
      id: i,
      nome,
      skin: PELES[i % PELES.length],
      cabeloCor: CORES_CABELO[(i * 2) % CORES_CABELO.length].cor,
      cabeloTipo: tipo.key,
      cabeloHs: tipo.hs,
      olhosCor: CORES_OLHOS[i % CORES_OLHOS.length].cor,
      roupa: roupaIdx,
      roupaOut: roupa.out,
      custo,
      acessorio: i % ACESSORIOS.length,
      corVestido: i % PAL.length,
      attrs: atributosPorCusto(custo, i)
    };
  });
}

function criarCard(p) {
  const bloqueada = !desbloqueados.has(p.id);
  const falta = Math.max(0, p.custo - moedas);
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "card-princess" + (bloqueada ? " bloqueada" : "") + (bloqueada && !falta ? " disponivel" : "");
  btn.innerHTML =
    desenharPrincesa(p, 110) +
    `<span class="card-name-princess">${p.nome}</span>` +
    `<span class="attr-mini-row">${htmlAtributos(p, true)}</span>` +
    (bloqueada ? `<span class="cadeado">${falta ? `🔒 ${p.custo} 🪙` : `🔓 Liberar por ${p.custo} 🪙`}</span>` : "");
  btn.addEventListener("click", () => {
    if (bloqueada) {
      tentarDesbloquear(p);
      return;
    }
    usuarioIndex = p.id;
    irParaMontagem();
  });
  return btn;
}

// Liberadas em cima; bloqueadas embaixo, agrupadas por preço. Tudo em ordem alfabética.
function montarGridInicio() {
  const ordenadas = personagens.slice().sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  const liberadas = ordenadas.filter((p) => desbloqueados.has(p.id));
  const bloqueadas = ordenadas.filter((p) => !desbloqueados.has(p.id));

  $("grid-liberadas").replaceChildren(...liberadas.map(criarCard));
  $("contador").textContent = `${liberadas.length} de ${personagens.length}`;
  $("progresso").max = personagens.length;
  $("progresso").value = liberadas.length;

  const grupos = $("grupos-bloqueadas");
  grupos.innerHTML = "";
  [...new Set(bloqueadas.map((p) => p.custo))].sort((a, b) => a - b).forEach((custo) => {
    const lista = bloqueadas.filter((p) => p.custo === custo);
    const titulo = document.createElement("h3");
    titulo.className = "grupo-titulo";
    titulo.textContent = `${custo >= 10 ? "💎 Raras" : "🌟 Especiais"} · ${custo} 🪙 (${lista.length})`;
    const grid = document.createElement("div");
    grid.className = "princess-grid";
    grid.append(...lista.map(criarCard));
    grupos.append(titulo, grid);
  });
  $("secao-bloqueadas").hidden = bloqueadas.length === 0;
}

function irParaMontagem() {
  etapa = "montagem";
  trocarTela("tela-montagem");
  carregarMontagem();
}

function carregarMontagem() {
  const p = personagens[usuarioIndex];
  $("nome-boneca").textContent = p.nome;
  atualizarMoedas();
  $("sel-roupa").textContent = `Roupa: ${ROUPAS[p.roupa].nome} (${textoRoupa(ROUPAS[p.roupa])})`;
  $("sel-tipo").textContent = `Cabelo: ${TIPOS_CABELO.find((t) => t.key === p.cabeloTipo).nome}`;

  desenharPreview();
  $("atributos").innerHTML = htmlAtributos(p, false);

  // Roupas
  const opsRoupa = $("ops-roupa");
  opsRoupa.innerHTML = "";
  ROUPAS.forEach((r, i) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = r.nome;
    chip.title = textoRoupa(r);
    chip.setAttribute("aria-pressed", String(i === p.roupa));
    chip.addEventListener("click", () => {
      p.roupa = i;
      p.roupaOut = r.out;
      $("sel-roupa").textContent = `Roupa: ${r.nome} (${textoRoupa(r)})`;
      $("atributos").innerHTML = htmlAtributos(p, false);
      desenharPreview();
      opsRoupa.querySelectorAll(".chip").forEach((c, k) => c.setAttribute("aria-pressed", String(k === i)));
    });
    opsRoupa.appendChild(chip);
  });
  opsRoupa.querySelectorAll(".chip").forEach((c, k) => c.setAttribute("aria-pressed", String(k === p.roupa)));

  // Cor do cabelo
  const opsCabelo = $("ops-cabelo");
  opsCabelo.innerHTML = "";
  CORES_CABELO.forEach((c, i) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.style.backgroundColor = c.cor;
    chip.setAttribute("aria-label", `Cor ${c.nome}`);
    chip.setAttribute("aria-pressed", String(c.cor === p.cabeloCor));
    chip.addEventListener("click", () => {
      p.cabeloCor = c.cor;
      desenharPreview();
      opsCabelo.querySelectorAll(".chip").forEach((ch, k) => ch.setAttribute("aria-pressed", String(k === i)));
    });
    opsCabelo.appendChild(chip);
  });

  // Tipo do cabelo
  const opsTipo = $("ops-tipo");
  opsTipo.innerHTML = "";
  TIPOS_CABELO.forEach((t, i) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = t.nome;
    chip.setAttribute("aria-pressed", String(t.key === p.cabeloTipo));
    chip.addEventListener("click", () => {
      p.cabeloTipo = t.key;
      p.cabeloHs = t.hs;
      $("sel-tipo").textContent = `Cabelo: ${t.nome}`;
      desenharPreview();
      opsTipo.querySelectorAll(".chip").forEach((c, k) => c.setAttribute("aria-pressed", String(k === i)));
    });
    opsTipo.appendChild(chip);
  });

  // Cor dos olhos
  const opsOlhos = $("ops-olhos");
  opsOlhos.innerHTML = "";
  CORES_OLHOS.forEach((o, i) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.style.backgroundColor = o.cor;
    chip.setAttribute("aria-label", `Olhos ${o.nome}`);
    chip.setAttribute("aria-pressed", String(o.cor === p.olhosCor));
    chip.addEventListener("click", () => {
      p.olhosCor = o.cor;
      desenharPreview();
      opsOlhos.querySelectorAll(".chip").forEach((ch, k) => ch.setAttribute("aria-pressed", String(k === i)));
    });
    opsOlhos.appendChild(chip);
  });

  $("btn-modo-quiz").onclick = iniciarDesfile;
  $("btn-modo-beleza").onclick = iniciarBeleza;
}

/* ----------------------- Preview ----------------------- */

function desenharPreview() {
  $("preview-frame").innerHTML = desenharPrincesa(personagens[usuarioIndex], 300);
  $("doll-name-badge").textContent = personagens[usuarioIndex].nome;
}

/* ----------------------- Desenho SVG (original, funcional) ----------------------- */

function desenharPrincesa(p, tamanho = 120) {
  const skin = p.skin;
  const hair = p.cabeloCor;
  const eye = p.olhosCor;
  const [outColor, detail] = PAL[p.corVestido % PAL.length];

  let hairstyle = "";
  switch (p.cabeloHs) {
    case 0: // Liso / Longo
      hairstyle = `<path d="M24 52 Q10 90 27 125 L93 125 Q110 90 96 52Z" fill="${hair}"/>`;
      break;
    case 1: // Ondulado / Maria-chiquinha
      hairstyle = `<circle cx="23" cy="77" r="17" fill="${hair}"/><circle cx="97" cy="77" r="17" fill="${hair}"/>`;
      break;
    case 2: // Crespo / Afro volumoso
      hairstyle = `
        <g fill="${hair}">
          <circle cx="28" cy="56" r="15"/><circle cx="44" cy="48" r="15"/><circle cx="60" cy="48" r="15"/>
          <circle cx="76" cy="56" r="15"/><circle cx="34" cy="68" r="14"/><circle cx="50" cy="66" r="14"/>
          <circle cx="66" cy="68" r="14"/><circle cx="24" cy="42" r="13"/><circle cx="90" cy="42" r="13"/>
          <circle cx="40" cy="34" r="12"/><circle cx="80" cy="34" r="12"/>
        </g>
        <path d="M30 42 Q50 14 70 42 Z" fill="${hair}"/>
      `;
      break;
    case 5: // Cacheado / Cachos simétricos dos dois lados (estilo princesa Disney)
      hairstyle = `
        <g fill="${hair}">
          <!-- Lado esquerdo -->
          <circle cx="22" cy="52" r="13"/><circle cx="35" cy="44" r="13"/><circle cx="44" cy="40" r="13"/>
          <circle cx="28" cy="68" r="12"/><circle cx="38" cy="78" r="12"/><circle cx="22" cy="82" r="12"/>
          <circle cx="16" cy="64" r="12"/><circle cx="30" cy="34" r="10"/><circle cx="20" cy="44" r="10"/>
          <!-- Lado direito (espelho do esquerdo) -->
          <circle cx="98" cy="52" r="13"/><circle cx="85" cy="44" r="13"/><circle cx="76" cy="40" r="13"/>
          <circle cx="92" cy="68" r="12"/><circle cx="82" cy="78" r="12"/><circle cx="98" cy="82" r="12"/>
          <circle cx="104" cy="64" r="12"/><circle cx="90" cy="34" r="10"/><circle cx="100" cy="44" r="10"/>
          <!-- Topo central -->
          <circle cx="48" cy="30" r="11"/><circle cx="60" cy="38" r="11"/><circle cx="36" cy="38" r="11"/>
          <!-- Inferior central -->
          <circle cx="48" cy="92" r="9"/><circle cx="38" cy="96" r="9"/><circle cx="58" cy="96" r="9"/>
          <!-- Volume central -->
          <circle cx="48" cy="58" r="13"/>
        </g>
      `;
      break;
    default:
      hairstyle = `<path d="M24 52 Q10 90 27 125 L93 125 Q110 90 96 52Z" fill="${hair}"/>`;
  }

  let outfit = "";
  switch (p.roupaOut) {
    case 0:
      outfit = `<path d="M44 94 H76 L94 137 H26Z" fill="${outColor}"/><path d="M44 105 H76" stroke="${detail}" stroke-width="6"/>`;
      break;
    case 1:
      outfit = `<rect x="42" y="94" width="36" height="20" rx="5" fill="${detail}"/><path d="M42 113 H78 L88 135 H32Z" fill="${outColor}"/>`;
      break;
    case 2:
      outfit = `<path d="M43 94 H77 L81 135 H39Z" fill="${outColor}"/><path d="M46 95 V115 M74 95 V115" stroke="${detail}" stroke-width="5"/><path d="M39 116 H81" stroke="${detail}" stroke-width="3"/>`;
      break;
    case 3:
      outfit = `<rect x="40" y="93" width="40" height="42" rx="10" fill="${outColor}"/><path d="M48 116 H72" stroke="${detail}" stroke-width="5"/><path d="M32 100 H42 M78 100 H88" stroke="${outColor}" stroke-width="9" stroke-linecap="round"/>`;
      break;
    case 4:
      outfit = `<path d="M46 94 H74 L106 138 H14Z" fill="${outColor}"/><path d="M46 94 H74 L70 109 H50Z" fill="${detail}"/><circle cx="60" cy="119" r="4" fill="${detail}"/>`;
      break;
    case 5:
      outfit = `<rect x="43" y="94" width="34" height="22" rx="5" fill="#fff"/><path d="M48 94 L60 108 L72 94Z" fill="${detail}"/><path d="M42 115 H78 L88 135 H32Z" fill="${outColor}"/><path d="M42 117 H78" stroke="${detail}" stroke-width="3"/>`;
      break;
    case 6:
      outfit = `<rect x="40" y="92" width="40" height="43" rx="10" fill="${detail}"/><path d="M32 100 H43 M77 100 H88" stroke="${detail}" stroke-width="8" stroke-linecap="round"/><path d="M53 104 L60 112 L67 104" fill="none" stroke="${outColor}" stroke-width="3"/>`;
      break;
    case 7:
      outfit = `<path d="M42 94 H78 L85 136 H35Z" fill="${outColor}"/><path d="M42 109 H78" stroke="${detail}" stroke-width="7"/><path d="M56 94 L60 108 L64 94" fill="#fff"/>`;
      break;
    case 8: // Vestido de Gala: saia ampla, cinto dourado e brilhos
      outfit = `<path d="M46 94 H74 L114 138 H6Z" fill="${outColor}"/><path d="M46 94 H74 L72 108 H48Z" fill="${detail}"/><path d="M48 108 H72" stroke="#ffcc42" stroke-width="5"/><path d="M20 130 Q60 142 100 130" stroke="${detail}" stroke-width="4" fill="none"/><circle cx="34" cy="122" r="2.5" fill="#ffcc42"/><circle cx="86" cy="122" r="2.5" fill="#ffcc42"/><circle cx="60" cy="126" r="3" fill="#ffcc42"/>`;
      break;
    case 9: // Vestido de Inverno: casaco com gola e barra de pelo
      outfit = `<rect x="38" y="92" width="44" height="46" rx="8" fill="${outColor}"/><path d="M60 94 V138" stroke="${detail}" stroke-width="3"/><circle cx="54" cy="108" r="2.5" fill="${detail}"/><circle cx="54" cy="120" r="2.5" fill="${detail}"/><rect x="38" y="90" width="44" height="9" rx="4.5" fill="#fff"/><rect x="36" y="132" width="48" height="8" rx="4" fill="#fff"/><path d="M30 100 H40 M80 100 H90" stroke="${outColor}" stroke-width="9" stroke-linecap="round"/>`;
      break;
    default:
      outfit = `<path d="M44 94 H76 L94 137 H26Z" fill="${outColor}"/>`;
  }

  let accessory = "";
  switch (p.acessorio) {
    case 1:
      accessory = `<path d="M77 28 L59 15 L60 35Z M77 28 L96 15 L94 35Z" fill="${detail}" stroke="${outColor}" stroke-width="2"/><circle cx="77" cy="28" r="4" fill="${outColor}"/>`;
      break;
    case 2:
      accessory = `<path d="M39 27 L43 10 L52 20 L60 7 L68 20 L77 10 L81 27Z" fill="#ffcc42" stroke="#e09a00" stroke-width="2"/>`;
      break;
    case 3:
      accessory = `<path d="M28 40 L30 7 L53 29Z M92 40 L90 7 L67 29Z" fill="${hair}" stroke="${hair}" stroke-width="3"/><path d="M33 28 L34 15 L45 25Z M87 28 L86 15 L75 25Z" fill="#ffb7cf"/>`;
      break;
    case 4:
      accessory = `<circle cx="46" cy="64" r="12" fill="none" stroke="#3b2a4a" stroke-width="3"/><circle cx="74" cy="64" r="12" fill="none" stroke="#3b2a4a" stroke-width="3"/><path d="M58 64 H62" stroke="#3b2a4a" stroke-width="3"/>`;
      break;
  }

  const face = `
    <ellipse cx="46" cy="64" rx="6" ry="8" fill="${eye}"/>
    <ellipse cx="74" cy="64" rx="6" ry="8" fill="${eye}"/>
    <circle cx="46" cy="64" r="3" fill="#111"/>
    <circle cx="74" cy="64" r="3" fill="#111"/>
    <circle cx="48" cy="61" r="2" fill="#fff"/>
    <circle cx="76" cy="61" r="2" fill="#fff"/>
    <circle cx="36" cy="76" r="5" fill="#ff8fb0" opacity=".6"/>
    <circle cx="84" cy="76" r="5" fill="#ff8fb0" opacity=".6"/>
    <path d="M55 78 Q60 83 65 78" stroke="#b5475f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  `;

  return `
    <svg viewBox="0 0 120 156" role="img" aria-label="${p.nome}" style="width:${tamanho}px;height:auto;">
      ${hairstyle}
      <rect x="46" y="124" width="10" height="22" rx="4" fill="${skin}"/>
      <rect x="64" y="124" width="10" height="22" rx="4" fill="${skin}"/>
      <ellipse cx="50" cy="148" rx="9" ry="5" fill="#5a3b66"/>
      <ellipse cx="70" cy="148" rx="9" ry="5" fill="#5a3b66"/>
      <rect x="34" y="96" width="9" height="24" rx="4.5" fill="${skin}"/>
      <rect x="77" y="96" width="9" height="24" rx="4.5" fill="${skin}"/>
      <rect x="53" y="86" width="14" height="12" fill="${skin}"/>
      ${outfit}
      <circle cx="60" cy="58" r="35" fill="${skin}"/>
      <path d="M25 56 Q26 18 60 18 Q94 18 95 56 Q82 38 60 40 Q38 38 25 56Z" fill="${hair}"/>
      ${face}
      ${accessory}
    </svg>
  `;
}

/* ----------------------- Navegação ----------------------- */

function trocarTela(id) {
  $$(".tela").forEach((t) => t.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(t.toastTimer);
  t.toastTimer = setTimeout(() => t.classList.remove("on"), 2200);
}

/* ----------------------- Desfile ----------------------- */

function iniciarDesfile() {
  etapa = "desfile";
  pontosUsuario = 0;
  perguntaAtual = 0;
  quizRespondendo = false;

  const indicesIA = personagens
    .map((_, i) => i)
    .filter((i) => i !== usuarioIndex)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  competidorasIA = indicesIA.map((i) => ({
    index: i,
    nome: personagens[i].nome,
    pontos: 0,
    desenho: desenharPrincesa(personagens[i], 100)
  }));

  pontosIA = competidorasIA.map(() => 0);

  $("pontos").textContent = "0";
  $("btn-proxima").hidden = true;
  $("btn-finalizar").hidden = true;
  $("quiz-area").hidden = true;
  $("feedback").textContent = "";

  renderContestants();
  trocarTela("tela-desfile");
  proximaPergunta();
}

function renderContestants() {
  const container = $("contestants");
  container.innerHTML = "";

  const p = personagens[usuarioIndex];
  const userCard = document.createElement("div");
  userCard.className = "contestant-card";
  userCard.innerHTML = `
    <div class="rank">👤 Você</div>
    ${desenharPrincesa(p, 100)}
    <div class="nome-contestant">${p.nome}</div>
  `;
  container.appendChild(userCard);

  competidorasIA.forEach((ia, i) => {
    const card = document.createElement("div");
    card.className = "contestant-card";
    card.innerHTML = `
      <div class="rank">#${i + 2}</div>
      ${ia.desenho}
      <div class="nome-contestant">${ia.nome}</div>
    `;
    container.appendChild(card);
  });
}

function proximaPergunta() {
  if (pontosUsuario >= PONTOS_PARA_GANHAR) {
    finalizarDesfile();
    return;
  }

  $("quiz-area").hidden = false;
  $("btn-proxima").hidden = true;
  $("btn-finalizar").hidden = true;
  $("feedback").textContent = "";
  quizRespondendo = false;

  if (ordemPerguntas.length === 0) {
    ordemPerguntas = embaralhar(PERGUNTAS.map((_, i) => i));
  }
  const qIdx = ordemPerguntas.shift();
  const q = PERGUNTAS[qIdx];

  $("tema-pergunta").textContent = q.tema;
  $("pergunta").textContent = q.q;
  const altContainer = $("alternativas");
  altContainer.innerHTML = "";

  embaralhar([q.certa, ...q.erradas]).forEach((alt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-alt";
    btn.textContent = alt;
    btn.dataset.certa = String(alt === q.certa);
    btn.addEventListener("click", () => responderPergunta(btn, alt === q.certa));
    altContainer.appendChild(btn);
  });
}

function responderPergunta(btn, correta) {
  if (quizRespondendo) return;
  quizRespondendo = true;

  $$(".btn-alt").forEach((b) => (b.disabled = true));

  if (correta) {
    pontosUsuario++;
    $("pontos").textContent = pontosUsuario;
    btn.classList.add("correta");
    $("feedback").textContent = "✅ Resposta certa! Você ganhou 1 ponto!";
    toast("Acertou! ✨");

    competidorasIA.forEach((ia, i) => {
      if (Math.random() < 0.6) pontosIA[i]++;
    });
  } else {
    btn.classList.add("errada");
    const botaoCerto = [...$$(".btn-alt")].find((b) => b.dataset.certa === "true");
    botaoCerto.classList.add("correta");
    $("feedback").textContent = `❌ Ops! A resposta certa era: ${botaoCerto.textContent}`;
    toast("Errou, tente novamente! 💖");
  }

  $("btn-proxima").hidden = false;

  if (pontosUsuario >= PONTOS_PARA_GANHAR) {
    $("btn-proxima").hidden = true;
    $("btn-finalizar").hidden = false;
    $("btn-finalizar").textContent = "Finalizar Desfile 🏆";
  }
}

$("btn-proxima").onclick = proximaPergunta;

/* ----------------------- Fim de jogo (janela com moedas) ----------------------- */

function mostrarFim({ titulo, texto, ganho = "", total = "", ranking = null }) {
  $("modal-titulo").textContent = titulo;
  $("frase-texto").textContent = texto;
  $("frase-ganha").textContent = ganho;
  $("frase-ganha").hidden = !ganho;
  $("frase-total").textContent = total;
  $("frase-total").hidden = !total;

  const box = $("frase-ranking");
  if (ranking) {
    const medalhas = ["🥇", "🥈", "🥉", "4º"];
    box.innerHTML = ranking
      .map((r, i) =>
        `<div class="attr-linha"><span>${medalhas[i] || (i + 1) + "º"} ${r.nome}${r.ehUsuario ? " (você)" : ""}</span><span class="attr-valor">${r.pontos} pts</span></div>`
      )
      .join("");
    box.hidden = false;
  } else {
    box.innerHTML = "";
    box.hidden = true;
  }
  $("modal-frase").hidden = false;
}

function voltarParaSelecao() {
  $("modal-frase").hidden = true;
  pontosUsuario = 0;
  ordemPerguntas = [];
  beleza = null;
  $("btn-finalizar").hidden = true;
  $("btn-proxima").hidden = true;
  $("quiz-area").hidden = true;
  etapa = "inicio";
  atualizarMoedas();
  montarGridInicio();
  trocarTela("tela-inicio");
}

/* ----------------------- Modo Quiz: finalizar ----------------------- */

function finalizarDesfile() {
  if (!$("modal-frase").hidden) return;
  moedas += MOEDAS_QUIZ;
  salvarProgresso();
  atualizarMoedas();
  mostrarFim({
    titulo: "🏆 Quiz vencido!",
    texto: `Você acertou ${PONTOS_PARA_GANHAR} perguntas e terminou o desfile!`,
    ganho: `🪙 +${MOEDAS_QUIZ} moedas`,
    total: `Total: 🪙 ${moedas}`
  });
}

/* ----------------------- Modo Beleza ----------------------- */

// Cada frase é uma dica: os pesos dizem o que ganha pontos (+) e o que tira pontos (-)
const FRASES_BELEZA = [
  { texto: "Ela tem que estar muito meiga! 🥰", pesos: { fofura: 3, docura: 2, dripe: -2 } },
  { texto: "Ela está divando horrores! 💅", pesos: { dripe: 3, beleza: 2, fofura: -1 } },
  { texto: "Hoje o castelo quer elegância de rainha! 👑", pesos: { beleza: 3, dripe: 1, docura: -1 } },
  { texto: "Quero uma princesa doce como bolo de aniversário! 🍰", pesos: { docura: 3, fofura: 2, dripe: -1 } },
  { texto: "O tema é festa moderna e cheia de estilo! 😎", pesos: { dripe: 3, docura: 1, beleza: 1 } },
  { texto: "Procuro alguém lindíssima, mas sem exagerar no estilo! ✨", pesos: { beleza: 3, docura: 1, dripe: -2 } },
  { texto: "Quero uma princesinha fofa e delicada, como um ursinho! 🧸", pesos: { fofura: 3, beleza: 1, dripe: -1 } },
  { texto: "Hoje vale ousadia! Pode deixar a doçura de lado. 🔥", pesos: { dripe: 3, beleza: 1, docura: -2 } }
];

let beleza = null;

// Quanto mais parecida com o que a frase pede, maior a pontuação
function pontuarBeleza(p, roupaIdx, pesos) {
  const v = atributosEfetivos(p, roupaIdx);
  return ATRIBUTOS.reduce((soma, a) => soma + (pesos[a.key] || 0) * v[a.key], 0);
}

function melhorRoupa(p, pesos) {
  let melhor = 0;
  let melhorPontos = -Infinity;
  ROUPAS.forEach((_, i) => {
    const s = pontuarBeleza(p, i, pesos);
    if (s > melhorPontos) {
      melhorPontos = s;
      melhor = i;
    }
  });
  return melhor;
}

function descreverPesos(pesos) {
  return ATRIBUTOS.filter((a) => pesos[a.key])
    .map((a) => {
      const w = pesos[a.key];
      return `${w > 0 ? "⬆️" : "⬇️"} ${a.emoji} ${a.nome} ${w > 0 ? "+" : ""}${w}`;
    })
    .join(" · ");
}

function escolherRivais(qtd) {
  const base = personagens[usuarioIndex];
  const mesmoNivel = personagens.filter((x) => x.id !== base.id && x.custo === base.custo);
  const pool = mesmoNivel.length >= qtd ? mesmoNivel : personagens.filter((x) => x.id !== base.id);
  return pool.slice().sort(() => 0.5 - Math.random()).slice(0, qtd);
}

function iniciarBeleza() {
  etapa = "beleza";
  const p = personagens[usuarioIndex];
  const rivais = escolherRivais(3);

  beleza = {
    rodada: 0,
    resolvida: false,
    frases: FRASES_BELEZA.slice().sort(() => 0.5 - Math.random()).slice(0, RODADAS_BELEZA),
    participantes: [
      { p, nome: p.nome, ehUsuario: true, pontos: 0, total: 0 },
      ...rivais.map((r) => ({ p: r, nome: r.nome, ehUsuario: false, pontos: 0, total: 0 }))
    ]
  };

  $("beleza-total").textContent = RODADAS_BELEZA;
  trocarTela("tela-beleza");
  novaRodadaBeleza();
}

function novaRodadaBeleza() {
  beleza.resolvida = false;
  const f = beleza.frases[beleza.rodada];
  $("beleza-rodada").textContent = beleza.rodada + 1;
  $("beleza-frase").textContent = f.texto;
  $("beleza-resultado").hidden = true;
  $("beleza-resultado").innerHTML = "";
  $("btn-desfilar").hidden = false;
  $("btn-beleza-proxima").hidden = true;
  $("btn-beleza-finalizar").hidden = true;
  renderEscolhaBeleza();
}

function renderEscolhaBeleza() {
  const p = personagens[usuarioIndex];
  $("beleza-preview").innerHTML = desenharPrincesa(p, 200);
  $("beleza-atributos").innerHTML = htmlAtributos(p, false);
  $("beleza-sel-roupa").textContent = `Roupa: ${ROUPAS[p.roupa].nome}`;

  const ops = $("beleza-ops-roupa");
  ops.innerHTML = "";
  ROUPAS.forEach((r, i) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip chip-roupa";
    chip.innerHTML = `${r.nome}<small>${textoRoupa(r)}</small>`;
    chip.setAttribute("aria-pressed", String(i === p.roupa));
    chip.addEventListener("click", () => {
      if (beleza.resolvida) return;
      p.roupa = i;
      p.roupaOut = r.out;
      renderEscolhaBeleza();
    });
    ops.appendChild(chip);
  });
}

function desfilarBeleza() {
  if (!beleza || beleza.resolvida) return;
  beleza.resolvida = true;
  const f = beleza.frases[beleza.rodada];

  beleza.participantes.forEach((part) => {
    if (part.ehUsuario) {
      part.roupaIdx = part.p.roupa;
    } else {
      // As rivais costumam acertar a roupa, mas nem sempre
      part.roupaIdx = Math.random() < 0.55
        ? melhorRoupa(part.p, f.pesos)
        : Math.floor(Math.random() * ROUPAS.length);
    }
    part.score = pontuarBeleza(part.p, part.roupaIdx, f.pesos);
  });

  const ordem = beleza.participantes.slice().sort((a, b) => b.score - a.score);
  const pontosPorLugar = [3, 2, 1, 0];
  ordem.forEach((part, i) => {
    part.pontos += pontosPorLugar[i];
    part.total += part.score;
  });

  const medalhas = ["🥇", "🥈", "🥉", "4º"];
  const box = $("beleza-resultado");
  box.innerHTML =
    `<p class="beleza-tema-info">O castelo queria: ${descreverPesos(f.pesos)}</p>` +
    ordem
      .map((part, i) => {
        const desenho = desenharPrincesa({ ...part.p, roupa: part.roupaIdx, roupaOut: ROUPAS[part.roupaIdx].out }, 70);
        return `
          <div class="beleza-item${part.ehUsuario ? " voce" : ""}">
            <span class="beleza-medalha">${medalhas[i]}</span>
            ${desenho}
            <div class="beleza-info">
              <strong>${part.nome}${part.ehUsuario ? " (você)" : ""}</strong>
              <span>${ROUPAS[part.roupaIdx].nome}</span>
            </div>
            <span class="attr-valor">${part.score} pts</span>
          </div>`;
      })
      .join("");
  box.hidden = false;

  $("btn-desfilar").hidden = true;
  if (beleza.rodada < RODADAS_BELEZA - 1) {
    $("btn-beleza-proxima").hidden = false;
  } else {
    $("btn-beleza-finalizar").hidden = false;
  }
}

function proximaRodadaBeleza() {
  beleza.rodada++;
  novaRodadaBeleza();
}

function finalizarBeleza() {
  if (!beleza || !$("modal-frase").hidden) return;
  const ranking = beleza.participantes
    .slice()
    .sort((a, b) => b.pontos - a.pontos || b.total - a.total);
  const venceu = ranking[0].ehUsuario;

  if (venceu) {
    moedas += MOEDAS_BELEZA;
    salvarProgresso();
    atualizarMoedas();
  }

  mostrarFim({
    titulo: venceu ? "👑 Você venceu a disputa!" : "💅 Fim da disputa!",
    texto: venceu
      ? "Você foi a mais parecida com o que o castelo pediu!"
      : `${ranking[0].nome} foi a mais parecida com o que o castelo pediu. Tente outras roupas!`,
    ganho: venceu ? `🪙 +${MOEDAS_BELEZA} moedas` : "",
    total: `Total: 🪙 ${moedas}`,
    ranking
  });
}

$("btn-finalizar").onclick = finalizarDesfile;
$("btn-voltar-selecao").onclick = voltarParaSelecao;
$("btn-desfilar").onclick = desfilarBeleza;
$("btn-beleza-proxima").onclick = proximaRodadaBeleza;
$("btn-beleza-finalizar").onclick = finalizarBeleza;

/* Pódio antigo (não é mais usado pelo botão Finalizar Desfile) */
function mostrarPodioAntigo() {
  const todos = [
    { nome: personagens[usuarioIndex].nome, pontos: pontosUsuario, desenho: desenharPrincesa(personagens[usuarioIndex], 100), ehUsuario: true },
    ...competidorasIA.map((ia, i) => ({
      nome: ia.nome,
      pontos: pontosIA[i],
      desenho: ia.desenho,
      ehUsuario: false
    }))
  ];

  todos.sort((a, b) => b.pontos - a.pontos);
  resultadoFinal = todos.slice(0, 3);

  trocarTela("tela-resultado");
  renderResultado();
}

function renderResultado() {
  const primeiro = resultadoFinal[0];
  const segundo = resultadoFinal[1];
  const terceiro = resultadoFinal[2];

  $("msg-resultado").textContent = primeiro.ehUsuario
    ? "🎉 Você venceu o desfile! Parabéns, princesa!"
    : `🏆 O desfile terminou! ${primeiro.nome} ficou em primeiro lugar.`;

  const podium = $("podium");
  podium.innerHTML = "";

  const lugares = [
    { chave: "primeiro", nome: "1° Lugar", p: primeiro },
    { chave: "segundo", nome: "2° Lugar", p: segundo },
    { chave: "terceiro", nome: "3° Lugar", p: terceiro }
  ];

  lugares.forEach((lugar) => {
    const col = document.createElement("div");
    col.className = `podium-lugar ${lugar.chave}`;
    col.innerHTML = `
      <div class="podio-pe"></div>
      <div class="podio-personagem">${lugar.p.desenho}</div>
      <div class="podio-nome">${lugar.p.nome}</div>
      <div class="podio-pos">${lugar.nome} (${lugar.p.pontos} pts)</div>
    `;
    podium.appendChild(col);
  });

  dispararConfete();
}

/* ----------------------- Confete ----------------------- */

function dispararConfete() {
  const conf = $("confetti");
  const cores = ["#ff4fd8", "#ffd54f", "#7c5cff", "#35b6a4", "#ff6fa5", "#4aa3ff"];
  conf.innerHTML = "";
  for (let i = 0; i < 60; i++) {
    const peca = document.createElement("div");
    const cor = cores[Math.floor(Math.random() * cores.length)];
    peca.style.position = "absolute";
    peca.style.left = Math.random() * 100 + "%";
    peca.style.top = Math.random() * 100 + "%";
    peca.style.width = "8px";
    peca.style.height = "8px";
    peca.style.background = cor;
    peca.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
    peca.style.opacity = "0";
    peca.style.animation = `confete ${1 + Math.random() * 2}s ease-out forwards`;
    conf.appendChild(peca);
  }
  if (!document.getElementById("confete-style")) {
    const style = document.createElement("style");
    style.id = "confete-style";
    style.textContent = `
      @keyframes confete {
        0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
        100% { transform: translateY(140px) rotate(720deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ----------------------- Voltar / Novo jogo ----------------------- */

$("btn-voltar-inicio").onclick = voltarParaSelecao;
$("btn-sair-quiz").onclick = voltarParaSelecao;

$("btn-novo-jogo").onclick = () => {
  pontosUsuario = 0;
  ordemPerguntas = [];
  etapa = "inicio";
  trocarTela("tela-inicio");
};

/* ----------------------- Boot ----------------------- */

function boot() {
  try {
    criarPersonagens();
    carregarProgresso();
    atualizarMoedas();
    montarGridInicio();
    trocarTela("tela-inicio");
    console.log("[Ateliê] Boot OK. Bonecas:", personagens.length);
  } catch (e) {
    console.error("[Ateliê] Erro boot:", e);
    const grid = $("grid-liberadas");
    if (grid) {
      grid.innerHTML = NOMES.map((nome, i) => `
        <button class="card-princess" type="button" onclick="selecionarDireto(${i})" style="border:5px solid #ff4fd8;background:#fff;border-radius:30px;padding:14px;cursor:pointer;min-height:260px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(255,79,216,0.25);">
          <div style="width:100px;height:120px;background:#ffd1f7;border-radius:50%;margin-bottom:8px;border:4px solid #c770b8;"></div>
          <span style="font-weight:700;color:#4a1d6b">${nome}</span>
        </button>
      `).join("");
    }
  }
}

window.selecionarDireto = function (i) {
  usuarioIndex = i;
  irParaMontagem();
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
