/* =====================================================
   A JORNADA DO NOSSO AMOR
   ⚙️ 1) CONFIGURAÇÕES
   ===================================================== */
const CONFIG = {
  titulo: "A Jornada do Nosso Amor",
  subtitulo: "Explore o mapa, derrote os monstros, ache as moedas escondidas e abra os corações para responder sobre a nossa história. 💖",
  inicioNamoro: "2025-03-24",   // ← troque pela data real do início do namoro (AAAA-MM-DD)
  dificuldade: 1,               // 1 = normal · 0.8 = mais fácil · 1.2 = mais difícil
  errarRefazFase: true,         // true: errar a pergunta de uma fase de 1 pergunta = refazer a fase
  tituloFinal: "Você conseguiu! 👑",
  textoFinal: "Agora vai falar com seu nenemzinho e vai pegar seus presentes kkkk.. 💖🎁",
  msgAcerto: "Certo! 💘",
  msgErro: "Errou! 💔",
  musica: "assets/musica.mp3",  // "" = sem música
  volumeMusica: 0.35,
  fotoFinal: "final.jpg"        // em assets/fotos/ ("" = sem foto)
};

/* =====================================================
   ⚙️ 2) AS FASES E AS PERGUNTAS
   o("texto", true/false, "mensagem que aparece depois de escolher")
   Fotos: assets/fotos/fase01.jpg ... (fases com várias perguntas: fase09-1.jpg, fase09-2.jpg ...)
   Você pode trocar o nome da foto no campo foto:"..." e colocar a data no campo data:"..."
   ===================================================== */
const o = (t, ok = false, msg = "") => ({ t, ok, msg });
const Q = (pergunta, opcoes, extra = {}) => ({ pergunta, opcoes, ...extra });
const eu = (p, certa) => Q(p, ["Eu", "Você", "Os dois"].map((t, k) => o(t, k === certa)));

const FASES = [
  { perguntas: [Q("No nosso primeiro encontro, onde fomos? (primeira vez somente nós dois)", [o("Andar pelo centro", true), o("Ir ao shopping"), o("Ir ao cinema")])] },
  { perguntas: [Q("Na nossa primeira call, falamos sobre?", [o("O que cada um gosta, para nos conhecermos"), o("Puxamos qualquer assunto, para nos conhecermos", true), o("Sair juntos, para nos conhecermos")])] },
  { perguntas: [Q("Qual foi a data em que você conheceu minha casa?", [o("26/04/25"), o("24/04/25", true), o("21/04/25")])] },
  { perguntas: [Q("⚠️ ESCREVA AQUI A PERGUNTA DA FASE 4", [o("26/04/25"), o("24/04/25", true), o("21/04/25")])] },
  { perguntas: [Q("Qual foi a data em que você conheceu minha família toda?", [o("15/06/25", true), o("26/05/25"), o("8/06/25")])] },
  { perguntas: [Q("Qual foi a data em que eu postei nossa primeira foto assumindo você?", [o("11/07/25", true), o("28/06/25"), o("05/07/25")])] },
  { perguntas: [Q("Onde foi a primeira vez que ficamos?", [o("No shopping, nos banquinhos"), o("Na escola"), o("Na minha casa", true)])] },
  { perguntas: [Q("Qual foi a primeira coisa que te perguntei quando começamos a conversar?", [o("Dorme tarde?"), o("Seu piercing da boca doeu?"), o("Você é nova na escola?", true)])] },
  { intro: "Vamos dificultar agora! São 3 perguntas. Errou uma, volta as perguntas dessa fase!", perguntas: [
    Q("QUEM FOI O PRIMEIRO A FALAR QUE AMA?", [o("EU"), o("VOCÊ", true, "Isso aí!"), o("EU (KKKK NÃO FOI)", true, "Mais que certa kkkk")]),
    Q("Como foi que eu te chamei pra sair, e onde eu falei sobre sair?", [
      o("Em call", false, "COMO VOCÊ NÃO LEMBRA?"), o("Na escola", false, "MEU DEUS, MAS COMO VOCÊ ERRA ISSO?"),
      o("Dando voltinhas por aí comigo", false, "Você não lembra???"), o("Indo pra escola juntos", false, "ERRADÍSSIMO"),
      o("Voltando da escola", false, "A gente nem voltava juntos ainda, bobona kkkkk"), o("Depois da escola", true, "AEEE, ACERTOU!")]),
    Q("O que fomos fazer na primeira vez que saímos?", [
      o("Cineminha", true, "Certo, be!"), o("Comer no shopping"), o("Tomar milk-shake no shopping", false, "Você não lembra???"),
      o("Ver o que podemos fazer no shopping", false, "Você é doida???"), o("Pula-pula do shopping", false, "ISSO FOI BEM DEPOIS...")])] },
  { perguntas: [
    Q("Quem foi que puxou pra beijar?", [o("Você, porque já estava muito tempo conversando", true, "Certo, safadinha KAKAKKAKA"), o("Eu, porque estava muito pertinho no sofá"), o("Eu, assistindo YouTube"), o("Você, escutando musiquinha comigo")]),
    Q("Em que data foi que eu te chamei?", [o("23/03"), o("24/03", true, "CERTÍSSIMA, GOSTOSA"), o("25/03", false, "Errado né, be")]),
    Q("Qual foi o primeiro apelido que te chamei?", [o("Be", false, "ERRADO, NÃO É POSSÍVEL QUE ERROU ISSO"), o("Amor", true, "CERTÍSSIMA, AMOR, SUA DELÍCIA"), o("Linda", false, "Errado né, be, até parece"), o("Nenem")])] },
  { perguntas: [Q("Quem foi o primeiro a chamar o outro de amor?", [o("Você, pelo zapzap", true, "Correto! Foi você mesma, eu procurei kkkkk"), o("Eu, pelo zapzap", false, "Errado, por incrível que pareça"), o("Eu, por call", false, "Errado, nenem")])] },
  { intro: "Agora você vai ganhar uns presentinhos se acertar!", perguntas: [
    Q("Quanto tempo estamos juntos?", [o("1 ano e 3 meses", true, "Certo né, plmds, não tem como errar"), o("1 ano e 4 meses", false, "Não é possível que você errou"), o("1 ano e 2 meses", false, "Meu Deus, não tenho nem resposta pra você")], { depois: "Tava fácil né? Agora vai dificultar, besta. Foi só um chocolatinho KAKKAKA! 🍫" }),
    Q("QUE DATA CONHECI SUA VÓ?", [o("11/07"), o("10/07", true), o("12/07")]),
    Q("Qual data conheci sua mãe?", [o("07/09", true), o("06/09"), o("08/09")])] },
  { perguntas: [
    Q("Quando você deixou claro que queria que a gente ficasse junto?", [o("Em call", true, "Óbvio que foi, você tava doidinha de gin né 😡"), o("Depois dos seus rolês, por msg no zapzap"), o("Me chamou pra conversar e me falou pessoalmente")]),
    Q("Qual foi o apelido que eu mais te chamava no começo?", [o("Be", true, "Certinho, be KKKK"), o("Nenem", false, "Erradooo, be!"), o("Amor", false, "Errou, be!")])] },
  { perguntas: [Q("O que a gente tinha costume de fazer todos os dias?", [o("Virar em call", true), o("Ficar conversando e escutando música juntos", false, "Errado, mas nem tanto... mas não é a resposta certa kkkk"), o("Acordar cedo todo dia pra você vir aqui em casa e passarmos a tarde juntos", false, "Errado, nem dormir a gente dormia")])] },
  { modoErro: "tentar", perguntas: [
    eu("Quem se apaixonou primeiro?", 0), eu("Quem é mais ciumento?", 1), eu("Quem pede desculpas primeiro?", 0),
    eu("Quem é mais grudento?", 2), eu("Quem dorme primeiro?", 0), eu("Quem é mais teimoso?", 1), eu("Quem é mais bravo?", 0),
    eu("Quem é mais romântico?", 2), eu("Quem sente mais saudade?", 2), eu("Quem faz mais drama?", 1),
    eu("Quem gastaria todo o dinheiro primeiro?", 1), eu("Quem é mais provável de esquecer uma data?", 0),
    Q("Qual é a minha comida favorita?", [o("Churrasco"), o("Lasanha", true), o("Pizza")]),
    Q("Qual apelido eu mais gosto?", [o("Nenem", true), o("Be"), o("Amor")]),
    Q("Qual música lembra a gente? (escreva o nome)", [], { texto: true, aceitas: ["licor43", "poesiaacustica"] }),
    eu("Quem tem mais chance de ficar emburrado por nada?", 1), eu("Quem ficaria perdido usando GPS?", 2)] }
];
const TOTAL = FASES.length;                                   // 15 fases
const BOSS_FASE = { 1: "mosquito", 5: "cebola", 7: "gosma", 10: "dado", 12: "dragao", 15: "amor" };
const NOMES_BOSS = { mosquito: "Mosquito Rainha", cebola: "Cebola Chorona", gosma: "Rei Gosma", dado: "Rei Dado do Cassino", dragao: "Dragão da Tempestade", amor: "O Chefão do Amor" };
const MUNDO_DA_FASE = [0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 5, 5, 5];   // 0 campo · 1 floresta · 2 pântano · 3 cassino · 4 tempestade · 5 castelo

/* =====================================================
   ⚙️ 3) LOJA (armas até 8 moedas) E BALANCEAMENTO
   ===================================================== */
const ARMAS = {
  padrao: { nome: "Pistola Simples", ico: "🔫", dano: 10, cd: 0.3, preco: 0, desc: "Sua arma inicial" },
  aco:    { nome: "Pistola de Aço", ico: "🔫", dano: 13, cd: 0.3, preco: 3, desc: "+30% de dano" },
  aimbot: { nome: "Mira Automática", ico: "🎯", dano: 10, cd: 0.32, auto: true, preco: 6, desc: "A mira trava no inimigo" },
  dupla:  { nome: "Pistola Dupla", ico: "🔫🔫", dano: 16, cd: 0.26, dupla: true, preco: 8, desc: "+60% de dano · a mais forte" }
};
const ITENS = {
  escudo: { nome: "Escudo", ico: "🛡️", preco: 5, desc: "Defende e devolve o golpe" },
  cura:   { nome: "Poção de Cura", ico: "🧪", preco: 4, desc: "+2 ❤️" },
  total:  { nome: "Cura Total", ico: "💖", preco: 6, desc: "Vida cheia" },
  elixir: { nome: "Elixir de Vida", ico: "✨", preco: 8, desc: "+1 coração máximo" }
};
const BAL = {
  vidaInicial: 5, vidaMax: 8, invencivel: 1.2,
  velHeroi: 185, velMapa: 175, pulo: 590, grav: 1800, dashVel: 470, dashTempo: 0.17, dashCd: 0.8,
  monstros: 6, hpBase: (n) => (26 + 8 * n) * 1.3, velInim: (n) => 1 + 0.03 * n,
  bossHp: { mosquito: 700, cebola: 1300, gosma: 1800, dado: 2400, dragao: 3200, amor: 4200 },
  moedasBonus: [3, 5], tempoBonus: 45
};

/* =====================================================
   🎮 4) MOTOR (não precisa mexer daqui pra baixo)
   ===================================================== */
const $ = (id) => document.getElementById(id);
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const W = 640, H = 360, CHAO = 300, MAPW = 5000;
const CHAVE = "jornada-amor-v3";
const novoEstado = () => ({ moedas: 0, armas: ["padrao"], eq: "padrao", escudo: false, pocoes: { cura: 0, total: 0 }, hpMax: BAL.vidaInicial, prog: 0, bonus: {}, mx: 190, my: 220 });
let S = novoEstado(), G = null, modo = "menu", rodando = false, ultimo = 0, raf = 0, faseAtual = -1;
const ctrl = { mx: 0, my: 0, ang: 0, mirando: false, pular: false, pulou: false, dash: false, escudo: false, entrar: false };
const D = () => CONFIG.dificuldade;

function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} }
function carregar() { try { const d = JSON.parse(localStorage.getItem(CHAVE)); if (d && (d.prog > 0 || d.moedas > 0)) return d; } catch (e) {} return null; }

const audio = CONFIG.musica ? new Audio(CONFIG.musica) : null;
if (audio) { audio.loop = true; audio.volume = CONFIG.volumeMusica; }
let somLigado = true;
const tocarMusica = () => { if (audio && somLigado) audio.play().catch(() => {}); };
function alternarSom() { somLigado = !somLigado; $("btn-som").textContent = somLigado ? "🔊" : "🔇"; if (audio) somLigado ? tocarMusica() : audio.pause(); }
const embaralhar = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function trocarTela(id) { document.querySelectorAll(".tela").forEach((t) => t.classList.remove("ativa")); $(id).classList.add("ativa"); window.scrollTo({ top: 0 }); }
async function banner(texto, ms = 1600) { const b = $("banner"); b.textContent = texto; b.classList.add("mostrar"); await esperar(ms); b.classList.remove("mostrar"); await esperar(300); }
function mostrarFoto(boxId, imgId, arquivo, legenda, capId) {
  const box = $(boxId), img = $(imgId);
  if (capId) $(capId).textContent = legenda || "";
  if (!arquivo) { box.hidden = true; return; }
  img.onload = () => (box.hidden = false); img.onerror = () => (box.hidden = true);
  img.src = "assets/fotos/" + arquivo;
}
async function tentarTelaCheia() {
  try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen(); } catch (e) {}
  try { await screen.orientation.lock("landscape"); } catch (e) {}
}
function telaInicial() {
  $("titulo").textContent = CONFIG.titulo; $("subtitulo").textContent = CONFIG.subtitulo; document.title = CONFIG.titulo;
  const dias = Math.floor((Date.now() - new Date(CONFIG.inicioNamoro + "T00:00:00")) / 86400000);
  $("contador").textContent = dias >= 0 ? `💞 Já são ${dias} dias juntos!` : "";
  const d = carregar();
  $("btn-comecar").textContent = d ? `Continuar (fase ${Math.min(TOTAL, d.prog + 1)})` : "Começar a jornada";
  $("btn-reiniciar").hidden = !d;
}

/* =====================================================
   🎨 5) ARTE (tudo desenhado por código)
   ===================================================== */
const cv = $("tela-canvas"), ctx = cv.getContext("2d");
const TINTA = "#1a1008";
ctx.lineJoin = ctx.lineCap = "round";
const rng = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const lg = (x, y0, y1, c0, c1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; };

function blob(x, y, rx, ry, cor, lw = 2.5) { ctx.fillStyle = cor; ctx.strokeStyle = TINTA; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(x, y, Math.max(1, rx), Math.max(1, ry), 0, 0, 7); ctx.fill(); if (lw) ctx.stroke(); }
function esfera(x, y, rx, ry, cor, claro = "rgba(255,255,255,.45)", lw = 2.5) {   // blob com brilho e sombra
  blob(x, y, rx, ry, cor, lw);
  const g = ctx.createRadialGradient(x - rx * 0.35, y - ry * 0.4, 1, x, y, Math.max(rx, ry));
  g.addColorStop(0, claro); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(0,0,0,.28)");
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill();
}
function linha(x1, y1, x2, y2, w, cor) { ctx.strokeStyle = TINTA; ctx.lineWidth = w + 2.5; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.strokeStyle = cor; ctx.lineWidth = w; ctx.stroke(); }
function poly(pts, cor, lw = 2.5) { ctx.fillStyle = cor; ctx.strokeStyle = TINTA; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); if (lw) ctx.stroke(); }
function olhos(x, y, s, dx = 0, bravo = false, cor = "#fff") {
  for (const k of [-1, 1]) {
    blob(x + k * s, y, s * 0.55, s * 0.75, cor, 2);
    ctx.fillStyle = TINTA; ctx.beginPath(); ctx.arc(x + k * s + dx * s * 0.25, y + s * 0.1, s * 0.32, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x + k * s + dx * s * 0.25 + 1, y - s * 0.05, s * 0.11, 0, 7); ctx.fill();
    if (bravo) linha(x + k * s - s * 0.7 * k, y - s, x + k * s + s * 0.5 * k, y - s * 0.5, 2.5, TINTA);
  }
}
function coracaoPath(s) { ctx.beginPath(); ctx.moveTo(0, s * 0.55); ctx.bezierCurveTo(-s * 1.35, -s * 0.25, -s * 0.75, -s * 1.15, 0, -s * 0.4); ctx.bezierCurveTo(s * 0.75, -s * 1.15, s * 1.35, -s * 0.25, 0, s * 0.55); }
function coracao(x, y, s, cor) { ctx.save(); ctx.translate(x, y); coracaoPath(s); ctx.fillStyle = cor; ctx.strokeStyle = TINTA; ctx.lineWidth = 2.5; ctx.fill(); ctx.stroke(); ctx.restore(); }
function sombra(x, y, w) { ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.22, 0, 0, 7); ctx.fill(); }


/* ---------- luz, partículas e tremor de tela ---------- */
let sacudir = 0;
function brilho(x, y, r, cor, a = 0.6) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, cor); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
}
function burst(x, y, cor, n = 10, v = 160, r = 3, g = 420) {
  if (!G || !G.part) return;
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = rnd(0.3, 1) * v; G.part.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 50, t: rnd(0.3, 0.75), m: 0.75, r: rnd(r * 0.6, r * 1.4), cor, g }); }
}
function desenharParticulas(part) {
  ctx.globalCompositeOperation = "lighter";
  for (const q of part) { ctx.globalAlpha = Math.max(0, q.t / q.m); ctx.fillStyle = q.cor; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (0.5 + q.t / q.m * 0.6), 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
}

/* ---------- a heroína: guerreira de cabelo preto ---------- */
function desenharHeroi(p, t, voo) {
  const pe = p.y + p.h / 2, corre = p.solo && Math.abs(p.vx) > 20, ci = Math.sin(t * 16), c = corre ? ci * 8 : 0, bob = corre ? -Math.abs(ci) * 1.8 : Math.sin(t * 3) * 0.7, face = p.dir, ar = p.solo ? 0 : 1;
  ctx.save(); ctx.translate(p.x, pe);
  if (!voo) sombra(0, 0, 17); else ctx.translate(0, -4);
  if (voo) { ctx.save(); ctx.scale(face, 1); brilho(0, 14, 40, "#ff8a7a", 0.35); for (const k of [-1, 1]) { ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.strokeStyle = TINTA; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(-8, 16 + k * 3 + Math.sin(t * 10 + k) * 2, 22, 7, 0, 0, 7); ctx.fill(); ctx.stroke(); break; } coracao(0, 8, 17, "#e8352b"); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.beginPath(); ctx.ellipse(-7, 1, 3, 5, -0.6, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.scale(face, 1);
  const gh = (a, b, c0, c1) => { const g = ctx.createLinearGradient(a, 0, b, 0); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; };
  const gv = (a, b, c0, c1) => { const g = ctx.createLinearGradient(0, a, 0, b); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; };
  ctx.lineWidth = 2; ctx.strokeStyle = TINTA;
  const v = Math.sin(t * 9) * 4 + (corre ? -4 : 0);                                              // lenço vermelho
  ctx.fillStyle = gh(-30, -3, "#a8201c", "#e8453a"); ctx.beginPath(); ctx.moveTo(-3, -42 + bob); ctx.quadraticCurveTo(-18, -41 + v + bob, -32, -34 + v * 1.7 + bob); ctx.quadraticCurveTo(-21, -33 + bob, -4, -36 + bob); ctx.closePath(); ctx.fill(); ctx.stroke();
  const f2 = Math.sin(t * 7) * 3;                                                                 // rabo de cavalo
  ctx.fillStyle = gh(-34, -4, "#0c0a10", "#2a2a44"); ctx.beginPath(); ctx.moveTo(-6, -52 + bob); ctx.bezierCurveTo(-26, -56 + f2, -38, -38 + f2 * 2, -32 + c * 0.3, -18 + f2); ctx.bezierCurveTo(-24, -30, -16, -34, -4, -44 + bob); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(150,160,255,.45)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-10, -50 + bob); ctx.bezierCurveTo(-24, -50 + f2, -32, -38 + f2 * 1.5, -28, -24 + f2); ctx.stroke(); ctx.strokeStyle = TINTA; ctx.lineWidth = 2;
  linha(-4, -16, -6 + c, -3 - ar * 6, 5.5, "#d8c49c");                                           // perna de trás
  poly([[-10 + c, -9 - ar * 5], [-1 + c, -9 - ar * 5], [0 + c, 0], [-11 + c, 0]], gv(-9, 0, "#5b3a1e", "#2e1c0c"), 2); linha(-10 + c, -8 - ar * 5, -1 + c, -8 - ar * 5, 2, "#e0b13a");
  linha(-5, -33 + bob, -10, -23 + c * 0.3 + bob, 4.8, "#e8bf98");                                 // braço de trás
  linha(-4, -44 + bob, 12, -53 + bob, 2.6, "#a8742e"); linha(9, -52 + bob, 14, -49 + bob, 3.4, "#e8c04a");  // espada nas costas
  ctx.fillStyle = gh(-12, 12, "#2f9a5c", "#1d6e40"); ctx.beginPath(); ctx.moveTo(-9, -28 + bob); ctx.lineTo(9, -28 + bob); ctx.lineTo(13, -12); ctx.quadraticCurveTo(0, -9, -13, -12); ctx.closePath(); ctx.fill(); ctx.stroke();   // saia
  ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.beginPath(); ctx.moveTo(-9, -28 + bob); ctx.lineTo(-3, -28 + bob); ctx.lineTo(-6, -11); ctx.lineTo(-12, -12); ctx.fill();
  ctx.fillStyle = gh(-9, 9, "#4cc57e", "#27824c"); ctx.beginPath(); ctx.moveTo(-8, -44 + bob); ctx.lineTo(8, -44 + bob); ctx.lineTo(10, -28 + bob); ctx.lineTo(-10, -28 + bob); ctx.closePath(); ctx.fill(); ctx.stroke();   // túnica
  linha(-8, -43 + bob, 8, -43 + bob, 2.4, "#e8c04a"); linha(0, -43 + bob, 0, -30 + bob, 1.6, "#e8c04a");
  ctx.fillStyle = "#6b4423"; ctx.fillRect(-10, -31 + bob, 20, 4); ctx.strokeRect(-10, -31 + bob, 20, 4); blob(0, -29 + bob, 3.2, 3.2, "#f0c040", 1.4);        // cinto
  if (S.escudo && !p.escudoOn) { ctx.save(); ctx.translate(-9, -37 + bob); ctx.rotate(-0.25); poly([[-6, -9], [6, -9], [7, 2], [0, 10], [-7, 2]], gv(-9, 10, "#4a86e0", "#24488c"), 2); coracao(0, -1, 3.2, "#ffd36b"); ctx.restore(); }
  linha(4, -16, 6 - c, -3 - ar * 3, 5.5, "#e8d4aa");                                              // perna da frente
  poly([[1 - c, -9 - ar * 3], [10 - c, -9 - ar * 3], [11 - c, 0], [0 - c, 0]], gv(-9, 0, "#6b4423", "#33200e"), 2); linha(1 - c, -8 - ar * 3, 10 - c, -8 - ar * 3, 2, "#e0b13a");
  const ang = p.mira, hx = 6, hy = -37 + bob, dx = Math.cos(ang) * face, dy = Math.sin(ang);       // braço com a arma
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.atan2(dy, dx));
  linha(0, 0, 9, 0, 4.8, "#f0c8a0"); blob(8, 0, 3.8, 3.8, "#6b4423", 1.5);
  const A = ARMAS[S.eq], gun = (oy) => { ctx.fillStyle = gv(oy - 4, oy + 6, A.dano > 12 ? "#c4d0dc" : "#8a8a94", A.dano > 12 ? "#5a6674" : "#3e3e48"); ctx.strokeStyle = TINTA; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(7, oy - 3.5); ctx.lineTo(23, oy - 3.5); ctx.lineTo(23, oy + 1); ctx.lineTo(12, oy + 1); ctx.lineTo(10, oy + 6.5); ctx.lineTo(5.5, oy + 6.5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e8c04a"; ctx.fillRect(14, oy - 2.5, 5, 1.6); };
  if (A.dupla) { gun(-4.5); gun(4.5); } else gun(0);
  if (p.atk > 0) { brilho(28, 0, 22, "#ffe08a", 0.9); ctx.fillStyle = "#fff6c0"; ctx.beginPath(); ctx.moveTo(23, 0); ctx.lineTo(34, -4); ctx.lineTo(30, 0); ctx.lineTo(34, 4); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  if (p.escudoOn) { ctx.save(); ctx.translate(15, -30 + bob); brilho(0, 0, 36, "#8fd4ff", 0.5); poly([[-8, -19], [8, -19], [10, 2], [0, 18], [-10, 2]], gv(-19, 18, "#5a9aee", "#24488c"), 2.5); poly([[-5, -15], [5, -15], [6, 1], [0, 12], [-6, 1]], "rgba(255,255,255,.18)", 0); coracao(0, -3, 5.4, "#ffd36b"); ctx.strokeStyle = "rgba(170,225,255,.85)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -2, 27, -1.2, 1.2); ctx.stroke(); ctx.restore(); }
  ctx.save(); ctx.translate(1, -52 + bob);                                                         // cabeça
  ctx.fillStyle = "#100d14"; ctx.strokeStyle = TINTA; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(-2, -1, 12.5, 13, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = gv(-10, 11, "#fbdcba", "#e3ad84"); ctx.beginPath(); ctx.ellipse(2, 1, 9.2, 10.2, 0, 0, 7); ctx.fill(); ctx.stroke();
  poly([[9, -2], [18, -7], [10, 3]], "#f2c9a2", 1.8);
  ctx.fillStyle = "#100d14"; ctx.beginPath(); ctx.moveTo(-9, -3); ctx.bezierCurveTo(-4, -15, 11, -15, 13, -2); ctx.bezierCurveTo(9, -8, 6, -5, 4, -1); ctx.bezierCurveTo(1, -6, -4, -6, -9, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(150,160,255,.5)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-3, -11); ctx.bezierCurveTo(2, -13, 8, -12, 11, -6); ctx.stroke();
  linha(-8, -7, 11, -7, 2.4, "#f0c040"); blob(2, -8, 2.1, 2.5, "#4ad0ff", 1.2);                  // tiara e gema
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(6, 1, 3.3, 4.2, 0, 0, 7); ctx.fill(); ctx.stroke();       // olho
  const ig = ctx.createLinearGradient(0, -2, 0, 5); ig.addColorStop(0, "#2a6fd0"); ig.addColorStop(1, "#8fe0ff"); ctx.fillStyle = ig; ctx.beginPath(); ctx.ellipse(6.8, 1.6, 2.2, 3, 0, 0, 7); ctx.fill();
  ctx.fillStyle = TINTA; ctx.beginPath(); ctx.arc(7, 1.4, 1.1, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(6.2, 0.2, 0.9, 0, 7); ctx.fill();
  ctx.strokeStyle = TINTA; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(2.6, -2); ctx.quadraticCurveTo(6, -4.4, 9.4, -2); ctx.stroke(); linha(3, -5.6, 9, -6.2, 1.2, "#100d14");
  ctx.fillStyle = "rgba(255,120,120,.4)"; ctx.beginPath(); ctx.ellipse(5, 6, 2.6, 1.6, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#b5473d"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(7.5, 6.4, 2, 0.2, 2.6); ctx.stroke();
  ctx.restore(); ctx.restore();
}

/* ---------- monstros ---------- */
function desenharInimigo(e, t) {
  const f = e.flash > 0, c = (cor) => (f ? "#fff" : cor), bob = Math.sin(t * 6 + e.sem), pe = e.y + e.h / 2;
  if (e.tipo === "fantasma") brilho(e.x, e.y, 46, "#bcd8ff", 0.4); else if (e.tipo === "diabinho") brilho(e.x, e.y, 42, "#ff6a3a", 0.4); else if (e.tipo === "zumbi") brilho(e.x + e.dir * 5, e.y - 17, 14, "#ff3a3a", 0.35);
  ctx.save(); if (!e.voa) sombra(e.x, CHAO, e.w * 0.5); ctx.translate(e.x, e.y); if (e.dir < 0) ctx.scale(-1, 1);
  switch (e.tipo) {
    case "zumbi": {
      const l = Math.sin(t * 14 + e.sem) * 8, sw = e.swing > 0 ? 1 - e.swing / 0.2 : 0, te = e.tele > 0;
      linha(-4, 12, -5 + l, 24, 5, c("#4a5a3a")); linha(4, 12, 5 - l, 24, 5, c("#4a5a3a")); blob(-5 + l, 25, 6, 3, "#2a2018", 1.5); blob(5 - l, 25, 6, 3, "#2a2018", 1.5);
      poly([[-11, -6], [11, -6], [10, 14], [-10, 14]], c("#6b4a38")); linha(-10, 6, 10, 9, 2, "#3a2a20");
      linha(-8, -4, -14, 6 + l * 0.4, 4.5, c("#8fae6a")); blob(-15, 8 + l * 0.4, 3.5, 3.5, c("#8fae6a"), 1.5);
      esfera(1, -16, 10, 11, c("#9bbc74"), "rgba(255,255,255,.3)");
      ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.arc(5, -17, 2.4, 0, 7); ctx.arc(-1, -17, 2, 0, 7); ctx.fill(); linha(0, -9, 6, -9, 1.8, TINTA);
      ctx.save(); ctx.translate(8, -2); ctx.rotate(te ? -2.2 : sw ? -2.2 + sw * 3.4 : -0.5 + Math.sin(t * 14) * 0.15);                 // espada enferrujada
      linha(0, 0, 28, 0, 4, "#aab4bd"); linha(0, -5, 0, 5, 3, "#7a4a1a"); blob(8, 0, 2, 1, "#8a4a2a", 0); ctx.restore(); break; }
    case "slime": { const sq = e.solo ? 1 + bob * 0.08 : 0.85; esfera(0, 5, 19 / sq, 14 * sq, c("#6fd65a"), "rgba(255,255,255,.6)"); olhos(2, 1, 4, 1, e.bravo); break; }
    case "abelha": { const b = Math.sin(t * 40) * 8; ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.strokeStyle = TINTA; ctx.lineWidth = 1.5; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 6, -12 - b * 0.3, 7, 12 + b * 0.5, k * 0.6, 0, 7); ctx.fill(); ctx.stroke(); }
      esfera(0, 0, 17, 12, c("#f2c230")); ctx.fillStyle = TINTA; ctx.fillRect(-4, -11, 3.5, 22); ctx.fillRect(4, -9, 3.5, 18); olhos(10, -2, 3.2, 1, true); poly([[-17, 0], [-24, 3], [-17, 4]], "#222", 1.5); break; }
    case "esqueleto": { const l = Math.sin(t * 8 + e.sem) * 3; linha(-4, 12, -5 + l, 24, 3.5, "#efe8d0"); linha(4, 12, 5 - l, 24, 3.5, "#efe8d0"); blob(0, 4, 8, 11, "#efe8d0"); for (const y of [-2, 3, 8]) linha(-5, y, 5, y, 1.6, "#b9b095");
      esfera(0, -14, 10, 10, "#f4eedb"); ctx.fillStyle = TINTA; ctx.beginPath(); ctx.arc(-3.5, -15, 3, 0, 7); ctx.arc(4, -15, 3, 0, 7); ctx.fill(); linha(-4, -8, 5, -8, 1.8, TINTA);
      ctx.strokeStyle = "#8a5a1e"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(12, -2, 14, -1.1, 1.1); ctx.stroke(); linha(12 + 6, -13, 12 + 6, 9, 1.2, "#eee"); break; }
    case "fantasma": { ctx.globalAlpha = 0.85; ctx.fillStyle = lg(0, -24, 22, c("#fafcff"), c("#b9c8e0")); ctx.strokeStyle = TINTA; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-17, 20); ctx.lineTo(-17, -2); ctx.bezierCurveTo(-17, -26, 17, -26, 17, -2); ctx.lineTo(17, 20);
      for (let i = 0; i < 3; i++) ctx.quadraticCurveTo(11 - i * 11.3, 12 + bob * 3, 5.7 - i * 11.3, 20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; olhos(1, -4, 4, 1, true); blob(2, 8, 3, 4.5, TINTA, 0); break; }
    case "diabinho": { const b = Math.sin(t * 16) * 8; for (const k of [-1, 1]) poly([[k * 8, -4], [k * 26, -14 - b], [k * 22, 4], [k * 10, 6]], c("#8b1a2a"), 2);
      esfera(0, 2, 13, 14, c("#e04a3a")); poly([[-8, -10], [-12, -22], [-3, -13]], "#8b1a2a", 2); poly([[8, -10], [12, -22], [3, -13]], "#8b1a2a", 2); olhos(2, -2, 3.6, 1, true, "#ffe08a"); linha(-5, 7, 6, 7, 2, TINTA); linha(0, 14, 4, 22, 2.5, "#8b1a2a"); break; }
    case "dado": { const sq = e.solo ? 1 : 1.08; ctx.save(); ctx.rotate(e.solo ? 0 : Math.sin(t * 10) * 0.2); poly([[-18, -18 / sq], [18, -18 / sq], [18, 18], [-18, 18]], c("#fff6e6"), 3);
      ctx.fillStyle = "#c0392b"; for (const [x, y] of [[-9, -9], [9, -9], [0, 0], [-9, 9], [9, 9]]) { ctx.beginPath(); ctx.arc(x, y, 3.3, 0, 7); ctx.fill(); } olhos(0, -3, 3, 1, true); ctx.restore(); break; }
  }
  ctx.restore();
}

/* ---------- chefões ---------- */
function desenharBoss(e, t) {
  const f = e.flash > 0, c = (cor) => (f ? "#fff" : cor), bob = Math.sin(t * 4), k = e.tipo;
  const aura = { amor: "#ff3a4a", dragao: "#ff8a2a", dado: "#ffd36b", mosquito: "#b7e86a", cebola: "#ffe0a0", gosma: "#8fff6a" }[k]; brilho(e.x, e.y, Math.max(e.w, e.h) * 1.1, aura, 0.22 + Math.sin(t * 3) * 0.06);
  ctx.save(); if (k !== "dragao" && k !== "mosquito" && k !== "amor") sombra(e.x, CHAO, e.w * 0.55); ctx.translate(e.x, e.y); if (e.dir < 0 && k !== "amor" && k !== "dragao") ctx.scale(-1, 1);
  if (k === "mosquito") {
    const b = Math.sin(t * 38) * 12, tr = e.estado === "aviso" ? Math.sin(t * 60) * 3 : 0; ctx.translate(tr, 0); if (e.dir > 0) ctx.scale(-1, 1);
    for (const s of [-1, 1]) { ctx.globalAlpha = 0.65; ctx.fillStyle = "#cfe8ff"; ctx.strokeStyle = TINTA; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(s * 10 + 6, -34 - b * 0.4, 14, 30 + b, s * 0.5, 0, 7); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; }
    for (let i = 0; i < 3; i++) linha(-12 + i * 12, 30, -16 + i * 14 + Math.sin(t * 8 + i) * 3, 52, 3.5, "#3a3228");
    esfera(0, 0, 40, 36, c("#8a7a5a"), "rgba(255,255,220,.5)"); ctx.fillStyle = "rgba(60,45,25,.4)"; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(10, 24 - i * 14, 30, 4, 0, 0, 7); ctx.fill(); }
    esfera(-30, -8, 18, 17, c("#a89870"), "rgba(255,255,220,.5)"); blob(-34, -12, 8, 10, "#ffd36b", 2); ctx.fillStyle = TINTA; ctx.beginPath(); ctx.arc(-36, -11, 4, 0, 7); ctx.fill();
    poly([[-46, 2], [-70, 14], [-46, 10]], "#4a3d28", 2.5); poly([[-44, -22], [-52, -42], [-36, -26]], "#4a3d28", 2);
  } else if (k === "cebola") {
    const sq = e.solo ? 1 + bob * 0.02 : 1; ctx.scale(1 / sq, sq);
    poly([[-8, -76], [-24, -112], [-2, -86], [4, -118], [10, -84], [26, -108], [14, -70]], c("#4ea04a"), 3);
    ctx.fillStyle = lg(0, -80, 60, c("#f4d7a6"), c("#d19a4a")); ctx.strokeStyle = TINTA; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -84); ctx.bezierCurveTo(70, -60, 72, 46, 0, 58); ctx.bezierCurveTo(-72, 46, -70, -60, 0, -84); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(140,80,30,.45)"; ctx.lineWidth = 2; for (const s of [-1, 1]) for (const w of [22, 42]) { ctx.beginPath(); ctx.moveTo(0, -80); ctx.bezierCurveTo(s * w * 1.5, -40, s * w * 1.5, 30, 0, 56); ctx.stroke(); }
    olhos(0, -14, 12, 0, false); ctx.fillStyle = "#7ac8ff"; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 12, 4 + ((t * 80) % 24), 4, 8, 0, 0, 7); ctx.fill(); }
    ctx.strokeStyle = TINTA; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 28, 12, 3.4, 6); ctx.stroke(); linha(-18, -32, -4, -26, 3, TINTA); linha(18, -32, 4, -26, 3, TINTA);
  } else if (k === "gosma") {
    const sq = e.solo ? 1 + bob * 0.04 : 0.82; esfera(0, 14, 66 / sq, 50 * sq, c("#6fd65a"), "rgba(255,255,255,.55)", 4);
    olhos(8, -2, 11, 1, true); ctx.strokeStyle = TINTA; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(10, 26, 16, 0.1, 3); ctx.stroke();
    poly([[-26, -34], [-30, -62], [-14, -46], [0, -68], [14, -46], [30, -62], [26, -34]], c("#f2b632"), 3.5); for (const x of [-20, 0, 20]) blob(x, -46, 3, 3, "#d6352b", 1.5);
  } else if (k === "dado") {
    const rot = e.solo ? 0 : Math.sin(t * 6) * 0.12; ctx.rotate(rot);
    for (const s of [-1, 1]) linha(s * 16, 34, s * 18, 58 + Math.sin(t * 5 + s) * 3, 6, "#222"); blob(-18, 60, 10, 4, "#111", 1.5); blob(18, 60, 10, 4, "#111", 1.5);
    poly([[-44, -44], [44, -44], [44, 44], [-44, 44]], c("#fff7e8"), 4); ctx.fillStyle = "rgba(0,0,0,.1)"; ctx.fillRect(10, -44, 34, 88);
    ctx.fillStyle = "#c0392b"; for (const [x, y] of [[-24, -24], [24, -24], [-24, 24], [24, 24], [0, 0]]) { ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); }
    poly([[-30, -44], [30, -44], [26, -78], [-26, -78]], c("#1c1c24"), 3.5); linha(-30, -50, 30, -50, 6, "#c0392b"); olhos(0, -14, 9, 0, true);
    poly([[-14, 22], [0, 14], [14, 22], [0, 30]], "#c0392b", 2.5); ctx.strokeStyle = TINTA; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 12, 10, 0.3, 2.8); ctx.stroke();
  } else if (k === "dragao") {
    const b = Math.sin(t * 3) * 6, bocaAberta = e.estado === "fogo" || e.estado === "aviso";
    for (const s of [-1, 1]) poly([[10, -20], [70, -90 + b * s * 3], [96, -30], [60, -10]], c("#6a2a8a"), 3.5);
    ctx.fillStyle = lg(0, -50, 90, c("#4a9a4a"), c("#276a2e")); ctx.strokeStyle = TINTA; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(70, 70); ctx.bezierCurveTo(60, -20, 30, -50, -20, -34); ctx.bezierCurveTo(-60, -30, -80, -10, -92, 4); ctx.bezierCurveTo(-60, 30, -30, 50, 0, 90); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,230,120,.75)"; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(20 - i * 10, 20 + i * 8, 22 - i * 2, 6, -0.4, 0, 7); ctx.fill(); }
    poly([[-82, -8], [-98, bocaAberta ? 22 : 8], [-60, bocaAberta ? 32 : 14]], c("#276a2e"), 3); poly([[-40, -32], [-52, -62], [-28, -38]], "#f2e6c0", 2.5); poly([[-58, -24], [-72, -50], [-46, -30]], "#f2e6c0", 2.5);
    blob(-38, -14, 7, 8, "#ffd36b", 2.5); ctx.fillStyle = TINTA; ctx.beginPath(); ctx.ellipse(-39, -14, 2, 6, 0, 0, 7); ctx.fill(); linha(-48, -26, -28, -20, 3, TINTA);
    if (bocaAberta) { const g = ctx.createRadialGradient(-96, 20, 2, -96, 20, 24); g.addColorStop(0, "#fff7b0"); g.addColorStop(1, "rgba(255,120,30,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(-96, 20, 24, 0, 7); ctx.fill(); }
  } else {      // chefão do amor
    const s = 66 + bob * 3;
    for (const q of [-1, 1]) poly([[q * 26, -40], [q * 52, -64], [q * 44, -90], [q * 14, -50]], c("#2a0f0a"), 3.5);
    coracaoPath(s); ctx.fillStyle = lg(0, -s, s, c(e.hp < e.hpMax * 0.5 ? "#c4202a" : "#e23a3a"), c("#7a0f18")); ctx.strokeStyle = TINTA; ctx.lineWidth = 5; ctx.fill(); ctx.stroke();
    olhos(0, -10, 14, 0, true, "#fff3c0"); ctx.fillStyle = "#fff"; ctx.strokeStyle = TINTA; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, 14); ctx.quadraticCurveTo(0, 54, 34, 14); ctx.quadraticCurveTo(0, 28, -34, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.3)"; ctx.beginPath(); ctx.ellipse(-44, -28, 8, 14, -0.6, 0, 7); ctx.fill();
  }
  ctx.restore();
}

/* ---------- cenários ---------- */
const MUNDOS = [
  { ceu: ["#79b8ea", "#fde9b6"], astro: [470, 70, 26, "#fff4b8"], lon: "#9bb4d4", med: "#7fae7a", perto: "#5c9a4c", chao: ["#7bc144", "#5b8a2e", "#4a3320"], arv: ["#2f6b2a", "#4f9a3c"], nuvem: 1, part: "folha" },
  { ceu: ["#274f45", "#cfe39a"], astro: [330, 40, 20, "#fffbd0"], lon: "#5c8a78", med: "#3f7a58", perto: "#2a5c3e", chao: ["#4a8a3a", "#2f5f2a", "#2a2014"], arv: ["#17402a", "#2d7a45"], pinho: 1, raios: 1, part: "vagalume" },
  { ceu: ["#0d1030", "#4a4f8a"], astro: [500, 70, 28, "#f4f0d8"], lon: "#2c3060", med: "#232650", perto: "#1b1c3a", chao: ["#3a4a4a", "#2a3434", "#1a1a1c"], arv: ["#0d0d1c", "#1a1a30"], estrelas: 1, tumulos: 1, neblina: 1, part: "neblina" },
  { ceu: ["#3a0d14", "#7a1c26"], lon: "#5a1620", med: "#4a1018", perto: "#33090f", chao: ["#8a1c24", "#5a1018", "#2a0a0c"], cassino: 1, part: "poeira" },
  { ceu: ["#161e2e", "#5b6a88"], lon: "#2a3448", med: "#222b3c", perto: "#1a2230", chao: ["#2a3a52", "#1c2840", "#10182a"], nuvem: 2, chuva: 1, part: "chuva" },
  { ceu: ["#2a0808", "#e0652a"], astro: [320, 120, 34, "#ffd07a"], lon: "#4a1214", med: "#35090c", perto: "#220608", chao: ["#4a1c14", "#2a0f0c", "#ff6a1a"], castelo: 1, part: "brasa" }
];
const fundos = {};
function montarFundo(i) {
  const m = MUNDOS[i], R = rng(i * 131 + 7), cvs = document.createElement("canvas"); cvs.width = W; cvs.height = H;
  const x = cvs.getContext("2d");
  let g = x.createLinearGradient(0, 0, 0, CHAO); g.addColorStop(0, m.ceu[0]); g.addColorStop(1, m.ceu[1]); x.fillStyle = g; x.fillRect(0, 0, W, H);
  if (m.estrelas) { x.fillStyle = "#fff"; for (let k = 0; k < 90; k++) { x.globalAlpha = R() * 0.8; x.fillRect(R() * W, R() * 170, 1.6, 1.6); } x.globalAlpha = 1; }
  if (m.astro) { const [ax, ay, ar, cor] = m.astro; const rg = x.createRadialGradient(ax, ay, ar * 0.3, ax, ay, ar * 6); rg.addColorStop(0, cor); rg.addColorStop(0.15, "rgba(255,240,190,.35)"); rg.addColorStop(1, "rgba(255,240,190,0)"); x.fillStyle = rg; x.fillRect(0, 0, W, H); x.fillStyle = cor; x.beginPath(); x.arc(ax, ay, ar, 0, 7); x.fill(); }
  const camada = (base, amp, f, s, c0, c1) => { const gr = x.createLinearGradient(0, base - amp * 1.4, 0, CHAO); gr.addColorStop(0, c0); gr.addColorStop(1, c1); x.fillStyle = gr; x.beginPath(); x.moveTo(0, CHAO); for (let px = 0; px <= W; px += 8) x.lineTo(px, base - amp * (0.5 + 0.5 * Math.sin(px * f + s)) - amp * 0.4 * Math.sin(px * f * 2.3 + s * 2)); x.lineTo(W, CHAO); x.fill(); };
  if (m.cassino) {
    x.fillStyle = lg(0, 0, CHAO, "#5a1018", "#8a2a2c"); x.fillRect(0, 0, W, CHAO);
    x.fillStyle = "rgba(230,180,70,.18)"; for (let px = 0; px < W; px += 40) x.fillRect(px, 0, 4, CHAO);
    for (let px = 60; px < W; px += 130) { x.fillStyle = "rgba(0,0,0,.35)"; x.beginPath(); x.arc(px + 35, 150, 52, Math.PI, 0); x.lineTo(px + 87, CHAO); x.lineTo(px - 17, CHAO); x.fill(); x.strokeStyle = "#d9a441"; x.lineWidth = 4; x.stroke(); }
    for (const px of [110, 320, 530]) { const lgl = x.createRadialGradient(px, 36, 2, px, 36, 90); lgl.addColorStop(0, "rgba(255,230,150,.9)"); lgl.addColorStop(1, "rgba(255,200,100,0)"); x.fillStyle = lgl; x.fillRect(px - 90, 0, 180, 130); x.fillStyle = "#ffe9a6"; x.beginPath(); x.arc(px, 36, 6, 0, 7); x.fill(); x.strokeStyle = "#d9a441"; x.lineWidth = 2; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, 30); x.stroke(); }
    for (const s of [0, 1]) { x.fillStyle = lg(0, 0, CHAO, "#a01828", "#5a0a14"); x.beginPath(); const ox = s ? W : 0, d = s ? -1 : 1; x.moveTo(ox, 0); x.lineTo(ox + d * 70, 0); x.quadraticCurveTo(ox + d * 36, CHAO / 2, ox + d * 64, CHAO); x.lineTo(ox, CHAO); x.fill(); }
    for (let px = 0; px < W; px += 40) for (let py = CHAO; py < H; py += 20) { x.fillStyle = ((px / 40 + (py - CHAO) / 20) | 0) % 2 ? "#f2e6c8" : "#2a1014"; x.fillRect(px, py, 40, 20); }
  } else {
    camada(CHAO - 120, 70, 0.006, i, m.lon, "rgba(255,255,255,.1)"); if (m.neblina) { x.fillStyle = "rgba(160,170,230,.1)"; x.fillRect(0, CHAO - 120, W, 100); }
    camada(CHAO - 70, 48, 0.011, i * 3, m.med, m.perto);
    if (m.castelo) { x.fillStyle = "#1a0505"; for (const cx of [90, 260, 450, 580]) { x.fillRect(cx, CHAO - 170, 44, 170); for (let k = 0; k < 4; k++) x.fillRect(cx + k * 12, CHAO - 180, 8, 10); x.fillStyle = "#ffb04a"; x.fillRect(cx + 17, CHAO - 130, 8, 14); x.fillStyle = "#1a0505"; } }
    if (m.tumulos) for (let k = 0; k < 8; k++) { const tx = 20 + R() * 600, ty = CHAO - 8 - R() * 25; x.fillStyle = "#3a3d5a"; x.beginPath(); x.arc(tx, ty, 9, Math.PI, 0); x.fillRect(tx - 9, ty, 18, 14); x.fill(); }
    if (m.arv) for (let k = 0; k < 18; k++) { const tx = R() * W, th = 50 + R() * 70, ty = CHAO - 12; x.fillStyle = k % 2 ? m.arv[0] : m.arv[1];
      if (m.pinho) { for (let l = 0; l < 3; l++) { x.beginPath(); x.moveTo(tx, ty - th + l * 22); x.lineTo(tx + 26 - l * 2, ty - th * 0.4 + l * 22); x.lineTo(tx - 26 + l * 2, ty - th * 0.4 + l * 22); x.fill(); } x.fillRect(tx - 3, ty - 10, 6, 14); }
      else if (m.tumulos) { x.strokeStyle = m.arv[1]; x.lineWidth = 3; x.beginPath(); x.moveTo(tx, ty); x.lineTo(tx + 6, ty - th); x.moveTo(tx + 3, ty - th * 0.5); x.lineTo(tx + 28, ty - th * 0.7); x.moveTo(tx + 4, ty - th * 0.7); x.lineTo(tx - 18, ty - th * 0.95); x.stroke(); }
      else { x.fillRect(tx - 3, ty - th * 0.5, 6, th * 0.5); x.beginPath(); x.arc(tx, ty - th * 0.62, 26, 0, 7); x.arc(tx - 16, ty - th * 0.48, 18, 0, 7); x.arc(tx + 16, ty - th * 0.48, 18, 0, 7); x.fill(); } }
    if (m.raios) { for (let k = 0; k < 5; k++) { const rx = 80 + k * 120; const rg = x.createLinearGradient(rx, 0, rx + 60, CHAO); rg.addColorStop(0, "rgba(255,250,200,.28)"); rg.addColorStop(1, "rgba(255,250,200,0)"); x.fillStyle = rg; x.beginPath(); x.moveTo(rx, 0); x.lineTo(rx + 30, 0); x.lineTo(rx + 110, CHAO); x.lineTo(rx + 30, CHAO); x.fill(); } }
    g = x.createLinearGradient(0, CHAO, 0, H); g.addColorStop(0, m.chao[1]); g.addColorStop(1, m.chao[2]); x.fillStyle = g; x.fillRect(0, CHAO, W, H - CHAO);
    if (m.castelo) { x.fillStyle = "rgba(255,110,20,.55)"; for (let k = 0; k < 12; k++) x.fillRect(R() * W, CHAO + 18 + R() * 36, 30 + R() * 50, 3); }
    x.fillStyle = m.chao[0]; x.fillRect(0, CHAO, W, 9);
    x.fillStyle = "rgba(0,0,0,.18)"; for (let k = 0; k < 60; k++) { x.beginPath(); x.ellipse(R() * W, CHAO + 12 + R() * 44, 3 + R() * 6, 1.5 + R() * 2, 0, 0, 7); x.fill(); }
    x.strokeStyle = m.chao[0]; x.lineWidth = 1.6; for (let k = 0; k < 140; k++) { const gx = R() * W; x.beginPath(); x.moveTo(gx, CHAO + 4); x.lineTo(gx + (R() - 0.5) * 5, CHAO - 5 - R() * 7); x.stroke(); }
  }
  if (!m.cassino) {                                                                  // névoa de profundidade e detalhes do chão
    const hz = x.createLinearGradient(0, CHAO - 90, 0, CHAO); hz.addColorStop(0, "rgba(255,255,255,0)"); hz.addColorStop(1, i === 2 ? "rgba(150,160,230,.16)" : "rgba(255,240,210,.18)"); x.fillStyle = hz; x.fillRect(0, CHAO - 90, W, 90);
    for (let k = 0; k < 26; k++) { const dx = R() * W, dy = CHAO + 14 + R() * 40; x.fillStyle = i === 0 ? ["#ff6b8b", "#ffd36b", "#fff"][k % 3] : i === 1 ? "#c8503a" : i === 2 ? "#cfc8b0" : "rgba(255,150,40,.7)";
      if (i === 5) { x.fillRect(dx, dy, 14 + R() * 24, 2); } else if (i === 2) { x.beginPath(); x.ellipse(dx, dy, 5, 2.4, 0, 0, 7); x.fill(); } else { x.beginPath(); x.arc(dx, dy, 2.2, 0, 7); x.fill(); } }
  }
  const sh = x.createLinearGradient(0, CHAO, 0, CHAO + 14); sh.addColorStop(0, "rgba(0,0,0,.35)"); sh.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = sh; x.fillRect(0, CHAO, W, 14);
  x.strokeStyle = TINTA; x.lineWidth = 3; x.beginPath(); x.moveTo(0, CHAO); x.lineTo(W, CHAO); x.stroke();
  const fg = document.createElement("canvas"); fg.width = W; fg.height = H; const f = fg.getContext("2d"), R2 = rng(i * 53 + 5);   // primeiro plano (na frente de tudo)
  f.fillStyle = m.cassino ? "#1a0508" : m.perto; f.strokeStyle = "rgba(0,0,0,.4)"; f.lineWidth = 1;
  for (let k = 0; k < 90; k++) { const gx = R2() * W, gh = 8 + R2() * 20, gy = H + 2; f.beginPath(); f.moveTo(gx - 3, gy); f.quadraticCurveTo(gx + (R2() - 0.5) * 8, gy - gh * 0.6, gx + (R2() - 0.5) * 12, gy - gh); f.quadraticCurveTo(gx + 2, gy - gh * 0.5, gx + 3, gy); f.fill(); }
  const fb = f.createLinearGradient(0, H - 40, 0, H); fb.addColorStop(0, "rgba(0,0,0,0)"); fb.addColorStop(1, "rgba(0,0,0,.45)"); f.fillStyle = fb; f.fillRect(0, H - 40, W, 40);
  cvs.fg = fg;
  return cvs;
}
let particulas = [], vinheta = null, relampago = 0;
function iniciarParticulas(i) { const R = rng(i + 3); particulas = Array.from({ length: 46 }, () => ({ x: R() * W, y: R() * H, v: 6 + R() * 22, r: 1 + R() * 2.4, f: R() * 6 })); }
function criarVinheta() { vinheta = document.createElement("canvas"); vinheta.width = W; vinheta.height = H; const c = vinheta.getContext("2d"); const g = c.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, W * 0.66); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(10,5,0,.5)"); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function ambiente(i, t, dt) {
  const m = MUNDOS[i];
  if (m.astro) { brilho(m.astro[0], m.astro[1], 150 + Math.sin(t * 1.5) * 12, m.astro[3], 0.28); }
  if (m.raios || i === 0) { ctx.globalCompositeOperation = "lighter"; for (let k = 0; k < 4; k++) { const rx = 40 + k * 170 + Math.sin(t * 0.3 + k) * 20, rg = ctx.createLinearGradient(rx, 0, rx + 100, CHAO); rg.addColorStop(0, `rgba(255,240,190,${0.1 + Math.sin(t * 0.7 + k * 2) * 0.04})`); rg.addColorStop(1, "rgba(255,240,190,0)"); ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(rx, 0); ctx.lineTo(rx + 40, 0); ctx.lineTo(rx + 150, CHAO); ctx.lineTo(rx + 30, CHAO); ctx.fill(); } ctx.globalCompositeOperation = "source-over"; }
  if (m.nuvem) for (let k = 0; k < 3 * m.nuvem; k++) { const cx = ((k * 250 + t * (10 + k * 3)) % (W + 300)) - 150, cy = 36 + k * 24; ctx.fillStyle = m.nuvem === 2 ? "rgba(60,70,92,.8)" : "rgba(255,255,255,.7)"; ctx.beginPath(); ctx.arc(cx, cy, 24, 0, 7); ctx.arc(cx + 28, cy + 6, 20, 0, 7); ctx.arc(cx - 28, cy + 8, 18, 0, 7); ctx.fill(); }
  if (m.chuva) { relampago -= dt; if (Math.random() < 0.004) relampago = 0.18; ctx.strokeStyle = "rgba(190,210,255,.35)"; ctx.lineWidth = 1; ctx.beginPath(); for (const p of particulas) { ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 4, p.y + 12); } ctx.stroke(); if (relampago > 0) { ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(0, 0, W, H); } }
  for (const p of particulas) {
    p.y += (m.chuva ? p.v * 14 : m.part === "brasa" ? -p.v : p.v * 0.5) * dt; p.x += Math.sin(t + p.f) * 12 * dt + (m.chuva ? -80 * dt : 0);
    if (p.y > H) p.y = -4; if (p.y < -4) p.y = H; if (p.x < -4) p.x = W; if (p.x > W + 4) p.x = 0;
    if (m.chuva) continue;
    ctx.globalAlpha = m.part === "vagalume" ? 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + p.f)) : 0.6; ctx.fillStyle = { folha: "#d8e86a", vagalume: "#fff59a", neblina: "rgba(210,220,255,.5)", poeira: "#ffd98a", brasa: "#ff8a3a" }[m.part];
    ctx.beginPath(); ctx.arc(p.x, p.y, m.part === "neblina" ? p.r * 3 : p.r, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  }
  if (m.neblina) { const g = ctx.createLinearGradient(0, CHAO - 50, 0, CHAO + 10); g.addColorStop(0, "rgba(170,180,240,0)"); g.addColorStop(1, `rgba(170,180,240,${0.22 + Math.sin(t * 0.7) * 0.08})`); ctx.fillStyle = g; ctx.fillRect(0, CHAO - 50, W, 60); }
}
function acabamento() {
  ctx.globalCompositeOperation = "soft-light"; ctx.fillStyle = "rgba(255,196,130,.30)"; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = "source-over";
  for (let i = 0; i < 14; i++) { ctx.fillStyle = Math.random() < 0.5 ? "rgba(0,0,0,.05)" : "rgba(255,255,255,.05)"; ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
  ctx.drawImage(vinheta, 0, 0);
}


/* =====================================================
   🗺️ 6) MAPA (andar até o mercador e até as fases)
   ===================================================== */
const NOS = [];
for (let i = 0; i < TOTAL; i++) {
  const x = 560 + i * 300, y = 200 + Math.sin(i * 1.3) * 50;
  NOS.push({ tipo: "fase", i, x, y }, { tipo: "bonus", i, x: x + 150, y: y + Math.cos(i * 1.7) * 38 });
}
NOS.push({ tipo: "mercador", x: 190, y: 150 }, { tipo: "mercador", x: 2330, y: 128 });
const caminho = NOS.filter((n) => n.tipo !== "mercador").sort((a, b) => a.x - b.x);
const caminhoY = (x) => { for (let k = 1; k < caminho.length; k++) if (x <= caminho[k].x) { const a = caminho[k - 1], b = caminho[k], f = (x - a.x) / (b.x - a.x); return a.y + (b.y - a.y) * f; } return caminho[caminho.length - 1].y; };
let mapaBg = null;
function montarMapa() {
  const c = document.createElement("canvas"); c.width = MAPW; c.height = H; const x = c.getContext("2d"), R = rng(77);
  let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#9fd0f2"); g.addColorStop(0.28, "#e8f0c8"); g.addColorStop(0.3, "#8fcf5c"); g.addColorStop(1, "#4f9a3a"); x.fillStyle = g; x.fillRect(0, 0, MAPW, H);
  for (let k = 0; k < 26; k++) { const mx = k * 200 + R() * 80, mh = 40 + R() * 60; x.fillStyle = "#8aa6c8"; x.beginPath(); x.moveTo(mx - 90, 100); x.lineTo(mx, 100 - mh); x.lineTo(mx + 90, 100); x.fill(); x.fillStyle = "rgba(255,255,255,.7)"; x.beginPath(); x.moveTo(mx - 18, 100 - mh + 22); x.lineTo(mx, 100 - mh); x.lineTo(mx + 18, 100 - mh + 22); x.fill(); }
  x.fillStyle = "rgba(255,255,255,.12)"; for (let k = 0; k < 120; k++) { x.beginPath(); x.ellipse(R() * MAPW, 110 + R() * 250, 30 + R() * 50, 5 + R() * 8, 0, 0, 7); x.fill(); }
  for (const [px, py, pr] of [[1200, 330, 50], [3100, 335, 60], [4300, 330, 45]]) { x.fillStyle = "#3f86c4"; x.strokeStyle = "#2a5f90"; x.lineWidth = 4; x.beginPath(); x.ellipse(px, py, pr * 1.7, pr * 0.4, 0, 0, 7); x.fill(); x.stroke(); }
  x.strokeStyle = "#5a3a1c"; x.lineWidth = 36; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); caminho.forEach((n, k) => (k ? x.lineTo(n.x, n.y) : x.moveTo(n.x - 150, n.y))); x.stroke();
  x.strokeStyle = "#d9b87a"; x.lineWidth = 28; x.stroke(); x.strokeStyle = "rgba(255,240,200,.4)"; x.lineWidth = 3; x.setLineDash([10, 12]); x.stroke(); x.setLineDash([]);
  for (const m of NOS.filter((n) => n.tipo === "mercador")) { x.strokeStyle = "#d9b87a"; x.lineWidth = 18; x.beginPath(); x.moveTo(m.x, m.y + 20); x.lineTo(m.x, caminhoY(m.x)); x.stroke(); }
  for (let k = 0; k < 420; k++) { const tx = R() * MAPW, ty = 100 + R() * 255; if (Math.abs(tx - 1535) < 70 || Math.abs(tx - 3335) < 70 || Math.abs(ty - caminhoY(tx)) < 52 || NOS.some((n) => Math.hypot(n.x - tx, n.y - ty) < 60)) continue;
    if (R() < 0.7) { x.fillStyle = "rgba(0,0,0,.2)"; x.beginPath(); x.ellipse(tx, ty + 14, 16, 5, 0, 0, 7); x.fill(); x.fillStyle = "#5a3a1c"; x.fillRect(tx - 3, ty - 2, 6, 16); const tg = x.createRadialGradient(tx - 6, ty - 14, 2, tx, ty - 4, 24); tg.addColorStop(0, R() < 0.5 ? "#7fcf5a" : "#6ac04f"); tg.addColorStop(1, "#1f6a2c"); x.fillStyle = tg; x.strokeStyle = "rgba(10,40,10,.6)"; x.lineWidth = 1.5; x.beginPath(); x.arc(tx, ty - 8, 15, 0, 7); x.arc(tx - 9, ty, 11, 0, 7); x.arc(tx + 9, ty, 11, 0, 7); x.fill(); x.stroke(); x.fillStyle = "rgba(255,255,200,.25)"; x.beginPath(); x.arc(tx - 5, ty - 12, 6, 0, 7); x.fill(); }
    else { x.fillStyle = ["#ff6b8b", "#ffd36b", "#fff", "#c78bff"][Math.floor(R() * 4)]; for (let q = 0; q < 4; q++) { x.beginPath(); x.arc(tx + R() * 14, ty + R() * 8, 2.4, 0, 7); x.fill(); } } }
  for (const rx of [1535, 3335]) {                                                   // rios com ponte
    const wg = x.createLinearGradient(rx - 35, 0, rx + 35, 0); wg.addColorStop(0, "#5ab0e8"); wg.addColorStop(0.5, "#8fd4f5"); wg.addColorStop(1, "#4a9ad8"); x.fillStyle = wg; x.beginPath(); x.moveTo(rx - 30, 98); for (let y = 98; y <= H; y += 10) x.lineTo(rx - 32 + Math.sin(y * 0.05) * 6, y); for (let y = H; y >= 98; y -= 10) x.lineTo(rx + 32 + Math.sin(y * 0.05) * 6, y); x.fill();
    x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 1.5; for (let y = 110; y < H; y += 22) { x.beginPath(); x.moveTo(rx - 20 + Math.sin(y) * 8, y); x.quadraticCurveTo(rx, y - 4, rx + 20 + Math.sin(y) * 8, y); x.stroke(); }
    const by = caminhoY(rx); x.fillStyle = "#a8733a"; x.strokeStyle = "#3a230e"; x.lineWidth = 2.5; x.fillRect(rx - 44, by - 20, 88, 40); x.strokeRect(rx - 44, by - 20, 88, 40); x.strokeStyle = "#7a4e22"; x.lineWidth = 1.5; for (let k = -40; k < 44; k += 9) { x.beginPath(); x.moveTo(rx + k, by - 20); x.lineTo(rx + k, by + 20); x.stroke(); } }
  x.fillStyle = "rgba(255,240,200,.35)"; for (let k = 0; k < 500; k++) { const sx = R() * MAPW, sy = caminhoY(sx) + (R() - 0.5) * 26; x.beginPath(); x.ellipse(sx, sy, 2 + R() * 2.5, 1.4 + R(), 0, 0, 7); x.fill(); }
  const sg = x.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, "rgba(255,255,255,.12)"); sg.addColorStop(1, "rgba(0,30,0,.25)"); x.fillStyle = sg; x.fillRect(0, 0, MAPW, H);
  return c;
}
let M = null;
function criarMapa() { M = { t: 0, perto: null, p: { x: S.mx, y: S.my, w: 22, h: 48, vx: 0, vy: 0, dir: 1, solo: true, mira: 0, atk: 0, escudoOn: false } }; }
function atualizarMapa(dt) {
  const p = M.p; M.t += dt;
  p.vx = ctrl.mx * BAL.velMapa; p.vy = ctrl.my * BAL.velMapa * 0.8;
  p.x = limitar(p.x + p.vx * dt, 20, MAPW - 20); p.y = limitar(p.y + p.vy * dt, 110, H - 34);
  if (ctrl.mx) { p.dir = ctrl.mx > 0 ? 1 : -1; p.mira = p.dir > 0 ? 0 : Math.PI; }
  M.perto = null; let md = 46;
  for (const n of NOS) { const d = Math.hypot(n.x - p.x, n.y - (p.y + 12)); if (d < md) { md = d; M.perto = n; } }
  $("b-entrar").hidden = !M.perto;
  if (ctrl.entrar && M.perto) { ctrl.entrar = false; entrarNo(M.perto); }
  ctrl.entrar = false;
}
function estadoNo(n) {
  if (n.tipo === "mercador") return "aberto";
  if (n.tipo === "fase") return n.i < S.prog ? "feito" : n.i === S.prog ? "aberto" : "trancado";
  return S.bonus[n.i] ? "feito" : n.i < S.prog ? "aberto" : "trancado";
}
function desenharNo(n, cx, t) {
  const st = estadoNo(n), x = n.x - cx, y = n.y;
  if (x < -60 || x > W + 60) return;
  const pulsa = st === "aberto" ? Math.sin(t * 4) * 2 : 0;
  ctx.save(); ctx.translate(x, y); if (st === "aberto") brilho(0, -10, 34 + Math.sin(t * 3) * 4, n.tipo === "bonus" ? "#ffd36b" : "#fff0a8", 0.5);
  if (n.tipo === "mercador") {
    sombra(0, 22, 30); poly([[-28, -4], [28, -4], [28, 22], [-28, 22]], "#c49a5a", 3); poly([[-34, -4], [0, -30], [34, -4]], "#b5372b", 3);
    for (let k = -1; k <= 1; k++) poly([[k * 11 - 5, -4], [k * 11 + 5, -4], [k * 11 + 5, 4], [k * 11 - 5, 4]], k % 2 ? "#fff" : "#e8c64a", 1.5);
    poly([[-8, 6], [8, 6], [8, 22], [-8, 22]], "#5a3a1c", 2); ctx.font = "800 18px Nunito"; ctx.textAlign = "center"; ctx.fillText("🛒", 0, -36 + pulsa);
  } else if (n.tipo === "bonus") {
    sombra(0, 14, 16); blob(0, -2 + pulsa, 15, 15, st === "trancado" ? "#8a8a8a" : "#f2b632", 3); ctx.fillStyle = TINTA; ctx.font = "800 15px Nunito"; ctx.textAlign = "center"; ctx.fillText(st === "feito" ? "✔" : "$", 0, 4 + pulsa);
  } else {
    const boss = BOSS_FASE[n.i + 1];
    sombra(0, 22, 22); linha(0, 22, 0, -22, 4, "#5a3a1c"); const wv = Math.sin(t * 5 + n.i) * 3; poly([[2, -22], [14, -21 + wv * 0.5], [28, -14 + wv], [14, -9 + wv * 0.6], [2, -6]], st === "trancado" ? "#777" : boss ? "#b5372b" : "#2f8f5b", 2.5);
    blob(0, -24 + pulsa, 11, 11, st === "trancado" ? "#999" : st === "feito" ? "#7ed957" : "#ffd36b", 3); ctx.fillStyle = TINTA; ctx.font = "800 12px Nunito"; ctx.textAlign = "center"; ctx.fillText(st === "feito" ? "✔" : n.i + 1, 0, -20 + pulsa);
    if (boss) { ctx.font = "16px serif"; ctx.fillText("💀", 0, -42 + pulsa); }
    if (st === "trancado") { ctx.font = "14px serif"; ctx.fillText("🔒", 14, 10); }
  }
  ctx.restore();
}
function desenharMapa() {
  const p = M.p, cx = limitar(p.x - W / 2, 0, MAPW - W), t = M.t;
  ctx.drawImage(mapaBg, cx, 0, W, H, 0, 0, W, H);
  for (let k = 0; k < 4; k++) { const nx = ((k * 330 + t * 12) % (W + 260)) - 130; ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.arc(nx, 30 + k * 12, 18, 0, 7); ctx.arc(nx + 20, 34 + k * 12, 14, 0, 7); ctx.fill(); }
  const ord = [...NOS].sort((a, b) => a.y - b.y); let desenhou = false;
  for (const n of ord) { if (!desenhou && n.y > p.y + 14) { desenhou = true; ctx.save(); ctx.translate(p.x - cx, p.y + 24); ctx.scale(0.85, 0.85); ctx.translate(-(p.x - cx), -(p.y + 24)); const q = { ...p, x: p.x - cx, y: p.y + 24 - 24, solo: true }; desenharHeroi(q, t, false); ctx.restore(); } desenharNo(n, cx, t); }
  if (!desenhou) { ctx.save(); ctx.translate(p.x - cx, p.y + 24); ctx.scale(0.85, 0.85); ctx.translate(-(p.x - cx), -(p.y + 24)); desenharHeroi({ ...p, x: p.x - cx, y: p.y }, t, false); ctx.restore(); }
  if (M.perto) { const n = M.perto, st = estadoNo(n); const txt = n.tipo === "mercador" ? "Mercador 🛒" : n.tipo === "bonus" ? "Fase bônus: moedas 🪙" : `Fase ${n.i + 1}${BOSS_FASE[n.i + 1] ? " · Chefão: " + NOMES_BOSS[BOSS_FASE[n.i + 1]] : ""}`;
    ctx.font = "800 13px Nunito"; ctx.textAlign = "center"; const wd = ctx.measureText(txt).width + 20; ctx.fillStyle = "rgba(26,16,8,.85)"; ctx.fillRect(n.x - cx - wd / 2, n.y - 70, wd, 24); ctx.fillStyle = "#fff3d6"; ctx.fillText(txt + (st === "trancado" ? " 🔒" : st === "feito" ? " ✔" : ""), n.x - cx, n.y - 53); }
  ctx.fillStyle = "rgba(0,0,0,.0)"; acabamento();
}
function entrarNo(n) {
  const st = estadoNo(n);
  S.mx = M.p.x; S.my = M.p.y;
  if (n.tipo === "mercador") { rodando = false; cancelAnimationFrame(raf); return abrirLoja(() => irParaMapa()); }
  if (st === "trancado") return aviso(n.tipo === "fase" ? "🔒 Complete a fase anterior primeiro" : "🔒 Vença a fase da história antes");
  if (st === "feito") return aviso("✔ Essa fase já foi concluída");
  iniciarFase(n.i, n.tipo);
}
let avisoT = 0;
function aviso(txt) { const el = $("aviso"); el.textContent = txt; el.classList.add("mostrar"); clearTimeout(avisoT); avisoT = setTimeout(() => el.classList.remove("mostrar"), 1800); }

/* =====================================================
   ⚔️ 7) FASES: JOGABILIDADE
   ===================================================== */
const colide = (a, b) => Math.abs(a.x - b.x) < (a.w + b.w) / 2 && Math.abs(a.y - b.y) < (a.h + b.h) / 2;
const noChao = (o) => o.y + o.h / 2 >= CHAO - 0.5;
const POOL = [["zumbi", "zumbi", "slime", "abelha"], ["zumbi", "zumbi", "abelha", "slime"], ["zumbi", "esqueleto", "fantasma", "zumbi"], ["zumbi", "dado", "dado", "esqueleto"], ["zumbi", "fantasma", "abelha"], ["zumbi", "diabinho", "fantasma", "esqueleto"]];
const BASE = { zumbi: [30, 48, 1.5, 0], slime: [36, 30, 1, 0], abelha: [36, 28, 0.7, 1], esqueleto: [28, 50, 1.1, 0], fantasma: [36, 44, 1.2, 1], diabinho: [34, 36, 1, 1], dado: [38, 38, 1.8, 0] };
const BOSSDEF = { mosquito: [100, 80, 1], cebola: [120, 150, 0], gosma: [130, 108, 0], dado: [100, 130, 0], dragao: [190, 150, 1], amor: [120, 120, 1] };

function criarFase(i, tipo) {
  const n = i + 1, k = tipo === "fase" ? BOSS_FASE[n] : null, mundo = tipo === "bonus" ? MUNDO_DA_FASE[i] : MUNDO_DA_FASE[i];
  faseAtual = i; fundos[mundo] = fundos[mundo] || montarFundo(mundo); iniciarParticulas(mundo);
  G = { tipo, i, n, boss: k, voo: k === "dragao", mundo, t: 0, inim: [], tirosP: [], tirosI: [], moedas: [], fx: [], part: [], caixas: [], fila: tipo === "fase" && !k ? BAL.monstros : 0, mortos: 0, total: k ? 1 : BAL.monstros, spawnT: 1.2, fim: false, achadas: 0, nCoins: 0, tempo: BAL.tempoBonus,
    p: { x: 100, y: G_VOO(k) ? H / 2 : CHAO - 24, w: 22, h: G_VOO(k) ? 34 : 48, vx: 0, vy: 0, dir: 1, solo: true, hp: S.hpMax, inv: 0.8, cdAt: 0, atk: 0, dash: 0, cdDash: 0, coyote: 0, mira: 0, esc: 1.6, escudoOn: false, quebrado: false } };
  if (k) { const [bw, bh, voa] = BOSSDEF[k], hp = Math.round(BAL.bossHp[k] * D());
    G.inim.push({ boss: true, tipo: k, x: W - 150, y: voa ? 150 : CHAO - bh / 2, w: bw, h: bh, hp, hpMax: hp, vx: 0, vy: 0, dir: -1, solo: true, flash: 0, ciclo: 0, modo: "idle", estado: "idle", dur: 1.4, t2: 0, ang: 0, sem: 0, nome: NOMES_BOSS[k] }); }
  if (tipo === "bonus") {
    G.nCoins = Math.floor(rnd(BAL.moedasBonus[0], BAL.moedasBonus[1] + 1));
    const xs = embaralhar([90, 170, 250, 330, 410, 490, 560]).slice(0, 7);
    xs.forEach((cx, q) => G.caixas.push({ x: cx, y: CHAO - 17, w: 34, h: 34, moeda: q < G.nCoins - 1, morta: false }));
    G.moedas.push({ x: rnd(300, 580), y: CHAO - 8, vx: 0, vy: 0, fixa: true });            // uma moeda à vista
  }
}
function G_VOO(k) { return k === "dragao"; }
function spawnar() {
  const n = G.n, pool = POOL[G.mundo], tipo = pool[Math.floor(Math.random() * pool.length)], esq = Math.random() < 0.5, b = BASE[tipo];
  const hp = G.tipo === "bonus" ? 1 : Math.round(BAL.hpBase(n) * b[2] * D());
  G.inim.push({ tipo, x: esq ? -30 : W + 30, y: b[3] ? rnd(90, 210) : CHAO - b[1] / 2, w: b[0], h: b[1], hp, hpMax: hp, voa: !!b[3], vx: 0, vy: 0, dir: esq ? 1 : -1, solo: true, flash: 0, t: rnd(0.4, 1.2), sem: rnd(0, 6), y0: 0, tele: 0, swing: 0, cdAtk: 0.6 });
  const e = G.inim[G.inim.length - 1]; e.y0 = e.y; if (G.tipo === "fase") G.fila--;
}
function ferir(e, d) {
  if (e.morto) return;
  e.hp -= d; e.flash = 0.08; burst(e.x, e.y, "#ffb347", 5, 130, 2.2);
  if (e.hp <= 0) { e.morto = true; burst(e.x, e.y, e.boss ? "#ff7a3a" : "#ffd36b", e.boss ? 70 : 22, e.boss ? 320 : 220, e.boss ? 5 : 3); sacudir = e.boss ? 14 : 3; if (!e.extra) G.mortos++; G.fx.push({ x: e.x, y: e.y, t: 0.4, txt: "💥", s: e.boss ? 60 : 30 }); if (e.boss) G.tirosI.length = 0; }
}
function machucar(dano, atacante, bala) {
  const p = G.p; if (p.inv > 0 || p.dash > 0) return;
  if (p.escudoOn) {                                                       // 🛡️ defesa: devolve o golpe
    p.inv = 0.3; p.esc = Math.max(0, p.esc - 0.25); G.fx.push({ x: p.x + p.dir * 20, y: p.y - 10, t: 0.5, txt: "BLOQUEOU!", s: 16 }); burst(p.x + p.dir * 18, p.y - 10, "#8fe3ff", 16, 200, 2.6);
    if (bala) { bala.fim = true; G.tirosP.push({ x: bala.x, y: bala.y, vx: -bala.vx * 1.2, vy: -bala.vy * 1.2, w: 16, h: 16, dano: 24, hit: new Set(), refl: true }); }
    else if (atacante) { ferir(atacante, atacante.boss ? 40 : 60); atacante.x += (atacante.x > p.x ? 1 : -1) * 22; }
    return;
  }
  p.hp -= dano; p.inv = BAL.invencivel; sacudir = 7; burst(p.x, p.y - 14, "#ff4d4d", 18, 220, 3); if (!G.voo) p.vy = -260; p.vx = -p.dir * 170;
  G.fx.push({ x: p.x, y: p.y - 34, t: 0.7, txt: "-" + dano + "❤️", s: 20 });
}
const proj = (x, y, vx, vy, r = 8, g = 0, cor = "#ff4d6d", extra = {}) => G.tirosI.push({ x, y, vx, vy, r, g, cor, ...extra });
function alvoMaisPerto() { let a = null, m = 1e9; for (const e of G.inim) if (!e.morto) { const d = Math.hypot(e.x - G.p.x, e.y - G.p.y); if (d < m) { m = d; a = e; } } return a; }
function atirar(ang) {
  const A = ARMAS[S.eq], p = G.p; p.cdAt = A.cd; p.atk = 0.1; burst(p.x + Math.cos(ang) * 28, p.y - (G.voo ? 0 : 12) + Math.sin(ang) * 28, "#ffe08a", 4, 110, 1.8, 0);
  const mk = (off) => { const px = -Math.sin(ang) * off, py = Math.cos(ang) * off; G.tirosP.push({ x: p.x + Math.cos(ang) * 22 + px, y: p.y - (G.voo ? 0 : 12) + Math.sin(ang) * 22 + py, vx: Math.cos(ang) * 640, vy: Math.sin(ang) * 640, w: 12, h: 12, dano: A.dano, hit: new Set() }); };
  if (A.dupla) { mk(-6); mk(6); } else mk(0);
}
function beber() {
  if (!G || modo === "mapa" || !rodando) return; const p = G.p;
  if (S.pocoes.cura > 0 && p.hp < S.hpMax) { S.pocoes.cura--; p.hp = Math.min(S.hpMax, p.hp + 2); G.fx.push({ x: p.x, y: p.y - 50, t: 0.8, txt: "+2❤️", s: 22 }); }
  else if (S.pocoes.total > 0 && p.hp < S.hpMax) { S.pocoes.total--; p.hp = S.hpMax; G.fx.push({ x: p.x, y: p.y - 50, t: 0.8, txt: "Vida cheia!", s: 20 }); }
}
function trocarArma() { const ids = S.armas, i = ids.indexOf(S.eq); S.eq = ids[(i + 1) % ids.length]; if (G && G.p) G.p.cdAt = Math.max(G.p.cdAt, 0.15); }

function boss(e, dt) {
  const p = G.p, f2 = e.hp < e.hpMax * 0.5, rit = (f2 ? 0.72 : 1) / Math.max(0.7, D()), k = e.tipo;
  e.dir = p.x < e.x ? -1 : 1; e.dur -= dt;
  if (k === "mosquito") {
    if (e.estado === "idle") { e.x += (W * 0.6 + Math.sin(G.t * 0.9) * 170 - e.x) * 2 * dt; e.y += (115 + Math.sin(G.t * 1.8) * 40 - e.y) * 2 * dt;
      if (e.dur <= 0) { e.ciclo++; if (e.ciclo % 3 === 0 && G.inim.length < 4) for (const s of [-1, 1]) G.inim.push({ tipo: "abelha", x: e.x + s * 20, y: e.y, w: 36, h: 28, hp: 30, hpMax: 30, voa: true, vx: 0, vy: 0, dir: s, solo: true, flash: 0, t: 0, sem: rnd(0, 6), y0: e.y + 20, extra: true, tele: 0, swing: 0, cdAtk: 9 }); e.estado = "aviso"; e.dur = 0.6; G.fx.push({ x: e.x, y: e.y - 60, t: 0.6, txt: "❗", s: 36 }); } }
    else if (e.estado === "aviso") { if (e.dur <= 0) { const a = Math.atan2(p.y - e.y, p.x - e.x), v = f2 ? 540 : 440; e.vx = Math.cos(a) * v; e.vy = Math.sin(a) * v; e.estado = "carga"; e.dur = 0.95; } }
    else { e.x += e.vx * dt; e.y += e.vy * dt; if (e.x < 60 || e.x > W - 60) { e.vx *= -1; e.x = limitar(e.x, 60, W - 60); } if (e.y > CHAO - 45 || e.y < 50) { e.vy *= -1; e.y = limitar(e.y, 50, CHAO - 45); }
      if (e.dur <= 0) { e.estado = "idle"; e.dur = 1.2 * rit; if (f2) for (let q = -1; q <= 1; q++) { const a = Math.atan2(p.y - e.y, p.x - e.x) + q * 0.3; proj(e.x, e.y, Math.cos(a) * 250, Math.sin(a) * 250, 8, 0, "#9bd24a"); } } }
  } else if (k === "cebola") {
    e.x += (W - 130 - e.x) * dt; e.dir = -1;
    if (e.modo === "idle" && e.dur <= 0) { e.ciclo++; const m = e.ciclo % 3; e.modo = ["choro", "lagrimao", "rolar"][m]; e.dur = [2.8, 0.5, 0.5][m]; e.t2 = 0; e.n = 0; }
    else if (e.modo === "choro") { e.t2 -= dt; if (e.t2 <= 0) { e.t2 = f2 ? 0.17 : 0.26; proj(rnd(30, W - 30), -10, 0, 210, 9, 0, "#7ac8ff"); } if (e.dur <= 0) { e.modo = "idle"; e.dur = 1 * rit; } }
    else if (e.modo === "lagrimao") { if (e.dur <= 0) { for (let q = 0; q < (f2 ? 3 : 2); q++) proj(e.x - 50, e.y - 70, (p.x - e.x) * (0.5 + q * 0.3), -430, 15, 820, "#7ac8ff"); e.modo = "idle"; e.dur = 1.5 * rit; } }
    else if (e.modo === "rolar") { if (e.dur <= 0) { proj(e.x - 60, CHAO - 16, -250, 0, 16, 0, "#d19a4a"); e.n++; e.dur = 0.7; if (e.n >= (f2 ? 3 : 2)) { e.modo = "idle"; e.dur = 1.3 * rit; } } }
  } else if (k === "gosma") {
    e.vy += BAL.grav * dt; e.y += e.vy * dt; e.x = limitar(e.x + e.vx * dt, 70, W - 70); const ch = noChao(e);
    if (ch) { e.y = CHAO - e.h / 2; if (!e.solo) { e.solo = true; e.vx = 0; for (const s of [-1, 1]) proj(e.x + s * 50, CHAO - 14, s * 235, 0, 14, 0, "#6fd65a"); if (f2) proj(e.x, CHAO - 14, p.x < e.x ? -310 : 310, 0, 12, 0, "#6fd65a"); } e.vy = 0; } else e.solo = false;
    if (ch && e.dur <= 0) { e.ciclo++; if (e.ciclo % 3 === 0) { for (let q = 0; q < 3; q++) proj(e.x - 30, e.y - 40, (p.x - e.x) * (0.55 + q * 0.28) - 20, -430, 10, 900, "#6fd65a"); e.dur = 1.3 * rit; } else { e.vy = -730; e.vx = (p.x - e.x) * 0.85; e.solo = false; e.dur = 1.5 * rit; } }
  } else if (k === "dado") {
    e.x += (W * 0.65 + Math.sin(G.t * 0.7) * 120 - e.x) * 1.4 * dt; e.y = CHAO - e.h / 2;
    if (e.modo === "idle" && e.dur <= 0) { e.ciclo++; e.modo = ["rolar", "dados", "cartas"][e.ciclo % 3]; e.dur = e.modo === "cartas" ? 2 : 0.6; e.t2 = 0; e.ang = 0; }
    else if (e.modo === "rolar" && e.dur <= 0) { const num = 1 + Math.floor(rnd(0, f2 ? 7 : 6)), base = Math.atan2(p.y - e.y, p.x - e.x); G.fx.push({ x: e.x, y: e.y - 100, t: 1, txt: "🎲" + num, s: 34 }); for (let q = 0; q < num; q++) { const a = base + (q - (num - 1) / 2) * 0.25; proj(e.x, e.y - 20, Math.cos(a) * 235, Math.sin(a) * 235, 9, 0, "#fff3d6"); } e.modo = "idle"; e.dur = 1.6 * rit; }
    else if (e.modo === "dados" && e.dur <= 0) { for (let q = 0; q < (f2 ? 4 : 3); q++) proj(e.x - 30, e.y - 60, -(120 + q * 90), -300, 13, 1100, "#fff7e8", { rebota: true }); e.modo = "idle"; e.dur = 1.8 * rit; }
    else if (e.modo === "cartas") { e.t2 -= dt; if (e.t2 <= 0) { e.t2 = 0.11; e.ang += 0.5; proj(e.x, e.y - 40, Math.cos(e.ang + Math.PI) * 190, Math.sin(e.ang + Math.PI) * 190 - 40, 7, 0, Math.floor(e.ang * 2) % 2 ? "#d6352b" : "#222"); } if (e.dur <= 0) { e.modo = "idle"; e.dur = 1.3 * rit; } }
  } else if (k === "dragao") {
    e.x += (W - 165 - e.x) * 2 * dt; e.y += (H / 2 - 10 + Math.sin(G.t * 0.9) * 80 - e.y) * 2 * dt; e.dir = -1;
    if (e.modo === "idle" && e.dur <= 0) { e.ciclo++; e.modo = ["bolas", "fogo", "brasas"][e.ciclo % 3]; e.dur = e.modo === "fogo" ? 0.9 : e.modo === "brasas" ? 2.2 : 0.4; e.estado = e.modo === "fogo" ? "aviso" : "idle"; e.alvoY = p.y; e.t2 = 0; if (e.modo === "fogo") G.fx.push({ faixa: e.alvoY, t: 0.9 }); }
    else if (e.modo === "bolas" && e.dur <= 0) { const base = Math.atan2(p.y - e.y, p.x - (e.x - 80)); for (let q = -1; q <= 1; q++) proj(e.x - 90, e.y + 10, Math.cos(base + q * 0.28) * 270, Math.sin(base + q * 0.28) * 270, 11, 0, "#ff9a2a"); e.modo = "idle"; e.dur = 1.3 * rit; }
    else if (e.modo === "fogo") { if (e.dur > 0) e.alvoY += (p.y - e.alvoY) * 0.5 * dt; else { e.estado = "fogo"; e.t2 -= dt; if (e.t2 <= 0) { e.t2 = 0.05; proj(e.x - 90, e.alvoY, -560, 0, 11, 0, "#ff7a1a"); } if (e.dur < -0.9) { e.modo = "idle"; e.estado = "idle"; e.dur = 1.3 * rit; } } }
    else if (e.modo === "brasas") { e.t2 -= dt; if (e.t2 <= 0) { e.t2 = f2 ? 0.2 : 0.32; proj(rnd(40, W - 140), -10, rnd(-30, 10), 200, 9, 0, "#ff9a2a"); } if (e.dur <= 0) { e.modo = "idle"; e.dur = 1.2 * rit; } }
  } else {
    e.x += (W - 140 - e.x) * 2 * dt; e.y += (150 + Math.sin(G.t * 1.2) * 22 - e.y) * 3 * dt;
    if (e.modo === "idle" && e.dur <= 0) { e.ciclo++; const m = e.ciclo % 3; e.modo = m === 1 ? "espiral" : m === 2 ? "chuva" : "invocar"; e.dur = m === 1 ? 2.6 : 0.1; e.t2 = 0; e.n = 0; if (m === 0) e.dur = 0.6; }
    else if (e.modo === "espiral") { e.t2 -= dt; if (e.t2 <= 0) { e.t2 = f2 ? 0.08 : 0.12; e.ang += 0.55; proj(e.x, e.y, Math.cos(e.ang) * 180, Math.sin(e.ang) * 180, 8); if (f2) proj(e.x, e.y, Math.cos(e.ang + Math.PI) * 180, Math.sin(e.ang + Math.PI) * 180, 8); } if (e.dur <= 0) { e.modo = "idle"; e.dur = 1.2 * rit; } }
    else if (e.modo === "chuva") { if (e.dur <= 0) { const gap = Math.floor(rnd(1, 9)); for (let q = 0; q < 10; q++) if (Math.abs(q - gap) > 1) proj(30 + q * 64, -10, 0, 160, 9); e.n++; if (e.n < (f2 ? 3 : 2)) e.dur = 1.6; else { e.modo = "idle"; e.dur = 1.4 * rit; } } }
    else if (e.modo === "invocar" && e.dur <= 0) { if (f2 && G.inim.length < 4) for (const s of [0, 1]) G.inim.push({ tipo: "zumbi", x: s ? W + 30 : -30, y: CHAO - 24, w: 30, h: 48, hp: Math.round(BAL.hpBase(15) * 0.6), hpMax: Math.round(BAL.hpBase(15) * 0.6), voa: false, vx: 0, vy: 0, dir: s ? -1 : 1, solo: true, flash: 0, t: 0, sem: rnd(0, 6), y0: 0, extra: true, tele: 0, swing: 0, cdAtk: 0.8 }); else for (let q = 0; q < 8; q++) { const a = (q * Math.PI) / 4; proj(e.x, e.y, Math.cos(a) * 165, Math.sin(a) * 165, 8); } e.modo = "idle"; e.dur = 1.3 * rit; }
  }
}
function inimigoComum(e, dt) {
  const p = G.p, v = BAL.velInim(G.n) * (G.tipo === "bonus" ? 0.6 : 1) * Math.min(1.25, D()); e.t -= dt; e.cdAtk -= dt; e.dir = p.x < e.x ? -1 : 1;
  const dx = p.x - e.x, dy = p.y - e.y;
  if (e.tipo === "zumbi") {
    e.tele -= dt; e.swing -= dt; const perto = Math.abs(dx) < 46 && Math.abs(dy) < 40;
    if (e.tele > 0) { if (e.tele - dt <= 0) { e.swing = 0.2; if (perto || Math.abs(dx) < 62) { const box = { x: e.x + e.dir * 34, y: e.y, w: 54, h: 50 }; if (colide(p, box)) machucar(1, e); } e.cdAtk = 1.1; } }
    else if (e.swing <= 0) { if (perto && e.cdAtk <= 0) e.tele = 0.38; else e.x += e.dir * 108 * v * dt; }
    e.y = CHAO - e.h / 2;
  } else if (e.tipo === "slime" || e.tipo === "dado") { const big = e.tipo === "dado";
    e.vy += BAL.grav * dt; e.y += e.vy * dt; if (noChao(e)) { e.y = CHAO - e.h / 2; e.vy = 0; e.solo = true; e.vx *= 0.8; if (e.t <= 0) { e.vy = big ? -560 : -430; e.vx = e.dir * (big ? 170 : 150) * v; e.t = rnd(0.9, 1.5) / v; e.solo = false; } } e.x += e.vx * dt; }
  else if (e.tipo === "abelha") { e.x += e.dir * 125 * v * dt; e.y = e.y0 + Math.sin(G.t * 4 + e.sem) * 50; if (e.x < -90 || e.x > W + 90) e.x = e.dir > 0 ? -40 : W + 40; }
  else if (e.tipo === "esqueleto") { const d = Math.abs(dx); e.x += (d > 250 ? e.dir : d < 170 ? -e.dir : 0) * 70 * v * dt; e.x = limitar(e.x, 20, W - 20); e.y = CHAO - e.h / 2; if (e.cdAtk <= 0) { e.cdAtk = 2.2; proj(e.x + e.dir * 18, e.y - 6, e.dir * 250, -30, 5, 40, "#e8dcc0"); } }
  else if (e.tipo === "fantasma") { const d = Math.hypot(dx, dy) || 1; e.x += (dx / d) * 60 * v * dt; e.y += (dy / d) * 42 * v * dt; }
  else if (e.tipo === "diabinho") { e.x += (limitar(p.x + (e.dir > 0 ? -170 : 170), 40, W - 40) - e.x) * 1.2 * dt; e.y = 100 + Math.sin(G.t * 2 + e.sem) * 30; if (e.cdAtk <= 0) { e.cdAtk = 2.4; const a = Math.atan2(p.y - e.y, p.x - e.x); proj(e.x, e.y, Math.cos(a) * 250, Math.sin(a) * 250, 8, 0, "#ff7a1a"); } }
}

function atualizarFase(dt) {
  const g = G, p = g.p; g.t += dt;
  p.cdAt -= dt; p.atk -= dt; p.inv -= dt; p.dash -= dt; p.cdDash -= dt;
  const quer = ctrl.escudo && S.escudo; if (p.quebrado && p.esc > 0.6) p.quebrado = false;
  p.escudoOn = quer && !p.quebrado && p.esc > 0; p.esc = limitar(p.esc + (p.escudoOn ? -1 : 0.7) * dt, 0, 1.6); if (p.esc <= 0 && quer) p.quebrado = true;
  const vel = BAL.velHeroi * (p.escudoOn ? 0.55 : 1), A = ARMAS[S.eq]; let ang = ctrl.ang;
  if (A.auto) { const a = alvoMaisPerto(); if (a) ang = Math.atan2(a.y - (p.y - (g.voo ? 0 : 12)), a.x - p.x); }
  if (ctrl.mirando) { p.mira = ang; p.dir = Math.cos(ang) >= 0 ? 1 : -1; } else { if (Math.abs(ctrl.mx) > 0.2) p.dir = ctrl.mx > 0 ? 1 : -1; p.mira = p.dir > 0 ? 0 : Math.PI; }
  p.solo = g.voo ? true : noChao(p); if (p.solo) p.coyote = 0.1; else p.coyote -= dt;
  if (ctrl.dash && p.cdDash <= 0 && p.dash <= 0) { p.dash = BAL.dashTempo; p.cdDash = BAL.dashCd; }
  const k = Math.min(1, 14 * dt);
  if (p.dash > 0) { p.vx = (Math.abs(ctrl.mx) > 0.2 ? Math.sign(ctrl.mx) : p.dir) * BAL.dashVel; p.vy = g.voo ? ctrl.my * BAL.dashVel * 0.6 : 0; }
  else { p.vx += (ctrl.mx * vel - p.vx) * k; if (g.voo) p.vy += (ctrl.my * vel - p.vy) * k; else p.vy += BAL.grav * dt; }
  if (g.voo) ctrl.pulou = false;
  else { if (ctrl.pulou) { ctrl.pulou = false; if (p.coyote > 0) { p.vy = -BAL.pulo; p.coyote = 0; } } if (!ctrl.pular && p.vy < -240) p.vy = -240; }
  p.x = limitar(p.x + p.vx * dt, p.w / 2, W - p.w / 2); p.y += p.vy * dt;
  if (g.voo) p.y = limitar(p.y, 40, H - 30); else if (p.y + p.h / 2 >= CHAO) { p.y = CHAO - p.h / 2; p.vy = 0; }
  if (ctrl.mirando && p.cdAt <= 0) atirar(ang);

  for (const b of g.tirosP) {
    b.x += b.vx * dt; b.y += b.vy * dt;
    for (const e of g.inim) if (!e.morto && colide(b, { x: e.x, y: e.y, w: e.w * 0.9, h: e.h * 0.9 })) { ferir(e, b.dano); b.fim = true; break; }
    if (!b.fim) for (const c of g.caixas) if (!c.morta && colide(b, c)) { c.morta = true; b.fim = true; g.fx.push({ x: c.x, y: c.y, t: 0.4, txt: "💥", s: 26 }); if (c.moeda) g.moedas.push({ x: c.x, y: c.y - 10, vx: rnd(-50, 50), vy: -300 }); break; }
    if (b.x < -30 || b.x > W + 30 || b.y < -30 || b.y > H + 30) b.fim = true;
  }
  g.tirosP = g.tirosP.filter((b) => !b.fim);

  g.spawnT -= dt; const vivos = g.inim.filter((e) => !e.extra && !e.boss).length;
  if (g.tipo === "bonus") { g.tempo -= dt; if (vivos < 2 && g.spawnT <= 0) { spawnar(); g.spawnT = 2.4; } }
  else if (!g.boss && g.fila > 0 && vivos < 2 + (g.n >= 4) + (g.n >= 9) && g.spawnT <= 0) { spawnar(); g.spawnT = 1.1; }
  for (const e of g.inim) {
    if (e.morto) continue; e.flash -= dt;
    if (e.boss) boss(e, dt); else inimigoComum(e, dt);
    if (e.tipo !== "zumbi" && colide(p, { x: e.x, y: e.y, w: e.w * 0.8, h: e.h * 0.8 })) machucar(1, e);
  }
  for (const b of g.tirosI) {
    b.vy += (b.g || 0) * dt; b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.rebota && b.y > CHAO - b.r) { b.y = CHAO - b.r; b.vy = -Math.abs(b.vy) * 0.75; b.n = (b.n || 0) + 1; if (b.n > 3) b.fim = true; }
    if (!b.fim && colide(p, { x: b.x, y: b.y, w: b.r * 1.6, h: b.r * 1.6 })) { const ok = p.inv <= 0 && p.dash <= 0; machucar(1, null, b); if (ok) b.fim = true; }
    if (b.x < -50 || b.x > W + 50 || b.y > H + 30 || b.y < -50) b.fim = true;
  }
  g.tirosI = g.tirosI.filter((b) => !b.fim);
  for (const m of g.moedas) {
    if (!m.fixa) { m.vy += 1500 * dt; m.x += m.vx * dt; m.y += m.vy * dt; if (m.y > CHAO - 8) { m.y = CHAO - 8; m.vy = 0; m.vx *= 0.7; } }
    if (Math.hypot(p.x - m.x, p.y - m.y) < 26) { m.fim = true; S.moedas++; g.achadas++; g.fx.push({ x: m.x, y: m.y - 14, t: 0.8, txt: "+1🪙", s: 20 }); }
  }
  g.moedas = g.moedas.filter((m) => !m.fim);
  g.inim = g.inim.filter((e) => !e.morto);
  for (const f of g.fx) f.t -= dt; g.fx = g.fx.filter((f) => f.t > 0);
  for (const q of g.part) { q.t -= dt; q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; } g.part = g.part.filter((q) => q.t > 0); sacudir = Math.max(0, sacudir - dt * 28);
  if (p.solo && !g.voo && Math.abs(p.vx) > 120 && Math.random() < 0.25) burst(p.x - p.dir * 8, CHAO - 2, "rgba(200,180,140,.55)", 1, 40, 3, -60);

  if (g.fim) return;
  if (p.hp <= 0) { g.fim = true; return derrota(); }
  if (g.tipo === "bonus") { if (g.achadas >= g.nCoins || g.tempo <= 0) { g.fim = true; return fimBonus(); } }
  else if (g.boss ? g.mortos >= 1 : g.mortos >= g.total) { g.fim = true; return venceuFase(); }
}

function desenharFase() {
  const g = G, p = g.p, t = g.t;
  ctx.save(); if (sacudir > 0.2) ctx.translate(rnd(-1, 1) * sacudir, rnd(-1, 1) * sacudir);
  ctx.drawImage(fundos[g.mundo], 0, 0); ambiente(g.mundo, t, DT);
  for (const c of g.caixas) if (!c.morta) { poly([[c.x - 17, c.y - 17], [c.x + 17, c.y - 17], [c.x + 17, c.y + 17], [c.x - 17, c.y + 17]], "#b07a3a", 3); linha(c.x - 17, c.y - 17, c.x + 17, c.y + 17, 3, "#8a5a24"); linha(c.x + 17, c.y - 17, c.x - 17, c.y + 17, 3, "#8a5a24"); }
  for (const f of g.fx) if (f.faixa !== undefined) { ctx.fillStyle = `rgba(255,60,30,${0.18 + 0.2 * Math.abs(Math.sin(t * 20))})`; ctx.fillRect(0, f.faixa - 14, W, 28); }
  for (const m of g.moedas) { brilho(m.x, m.y, 20, "#ffd36b", 0.5 + Math.sin(t * 8) * 0.2); esfera(m.x, m.y + Math.sin(t * 6) * 2, 7, 7, "#f2b632", "rgba(255,255,255,.7)", 2); ctx.fillStyle = TINTA; ctx.font = "800 9px Nunito"; ctx.textAlign = "center"; ctx.fillText("$", m.x, m.y + 3.5); }
  for (const e of g.inim) { e.boss ? desenharBoss(e, t) : desenharInimigo(e, t);
    if (!e.boss && g.tipo !== "bonus") { ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(e.x - 16, e.y - e.h / 2 - 10, 32, 4); ctx.fillStyle = "#ff4d4d"; ctx.fillRect(e.x - 16, e.y - e.h / 2 - 10, 32 * Math.max(0, e.hp / e.hpMax), 4); } }
  if (ctrl.mirando || ARMAS[S.eq].auto) { const a = ARMAS[S.eq].auto ? alvoMaisPerto() : null; ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 2; ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.moveTo(p.x, p.y - (g.voo ? 0 : 12)); ctx.lineTo(p.x + Math.cos(p.mira) * 110, p.y - (g.voo ? 0 : 12) + Math.sin(p.mira) * 110); ctx.stroke(); ctx.setLineDash([]); if (a) { ctx.strokeStyle = "#ff4d4d"; ctx.beginPath(); ctx.arc(a.x, a.y, Math.max(a.w, a.h) * 0.55, 0, 7); ctx.stroke(); } }
  if (!(p.inv > 0 && Math.floor(t * 18) % 2)) desenharHeroi(p, t, g.voo);
  for (const b of g.tirosP) { brilho(b.x, b.y, 20, b.refl ? "#8fe3ff" : "#ffcf6a", 0.75); ctx.fillStyle = b.refl ? "#8fe3ff" : "#ffe08a"; ctx.strokeStyle = TINTA; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(b.x, b.y, 5.5, 0, 7); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.arc(b.x - b.vx * 0.015, b.y - b.vy * 0.015, 4, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  for (const b of g.tirosI) { brilho(b.x, b.y, b.r * 3.2, b.cor, 0.55); esfera(b.x, b.y, b.r, b.r, b.cor, "rgba(255,255,255,.6)", 2); }
  if (p.escudoOn || p.esc < 1.6) { ctx.strokeStyle = p.quebrado ? "#ff4d4d" : "#8fe3ff"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p.x, p.y - 36, 7, -Math.PI / 2, -Math.PI / 2 + (p.esc / 1.6) * Math.PI * 2); if (S.escudo) ctx.stroke(); }
  for (const f of g.fx) if (f.faixa === undefined) { ctx.globalAlpha = Math.min(1, f.t * 3); ctx.font = `800 ${f.s}px Nunito, sans-serif`; ctx.textAlign = "center"; ctx.fillStyle = "#fff"; ctx.strokeStyle = TINTA; ctx.lineWidth = 3; ctx.strokeText(f.txt, f.x, f.y - (0.8 - f.t) * 30); ctx.fillText(f.txt, f.x, f.y - (0.8 - f.t) * 30); ctx.globalAlpha = 1; }
  desenharParticulas(g.part); if (fundos[g.mundo].fg) ctx.drawImage(fundos[g.mundo].fg, 0, 0);
  ctx.restore();
  if (p.inv > BAL.invencivel - 0.18) { ctx.fillStyle = "rgba(255,30,30,.22)"; ctx.fillRect(0, 0, W, H); }
  if (p.hp <= 1 && p.hp > 0) { const al = 0.12 + Math.abs(Math.sin(t * 5)) * 0.16, rg = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.6); rg.addColorStop(0, "rgba(255,0,0,0)"); rg.addColorStop(1, `rgba(255,0,0,${al})`); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H); }
  const bs = g.inim.find((e) => e.boss);
  if (bs) { ctx.fillStyle = TINTA; ctx.fillRect(W / 2 - 140, H - 24, 280, 13); ctx.fillStyle = "#d6352b"; ctx.fillRect(W / 2 - 138, H - 22, 276 * Math.max(0, bs.hp / bs.hpMax), 9); ctx.fillStyle = "#fff3d6"; ctx.font = "800 11px Nunito"; ctx.textAlign = "center"; ctx.fillText(bs.nome, W / 2, H - 29); }
  acabamento();
}

/* ---------- HUD e laço principal ---------- */
const memo = {};
const setTxt = (id, v) => { if (memo[id] !== v) { memo[id] = v; $(id).textContent = v; } };
let DT = 0.016;
function hud() {
  const hp = modo === "mapa" ? S.hpMax : Math.max(0, G.p.hp); let v = ""; for (let i = 0; i < S.hpMax; i++) v += i < hp ? "❤️" : "🖤";
  setTxt("h-vida", v);
  setTxt("h-fase", modo === "mapa" ? `🗺️ Fases ${S.prog}/${TOTAL}` : modo === "bonus" ? `🪙 Bônus ${G.achadas}/${G.nCoins} · ⏱ ${Math.max(0, Math.ceil(G.tempo))}s` : G.boss ? `👑 ${NOMES_BOSS[G.boss]}` : `Fase ${G.n} · 👾 ${G.total - G.mortos}`);
  setTxt("h-moedas", `🪙 ${S.moedas}`); setTxt("b-pocao", `🧪 ${S.pocoes.cura + S.pocoes.total}`); setTxt("b-troca", ARMAS[S.eq].ico);
  $("b-escudo").hidden = !S.escudo;
}
function loop(t) {
  if (!rodando) return;
  DT = Math.min(0.033, (t - ultimo) / 1000); ultimo = t;
  if (modo === "mapa") { atualizarMapa(DT); if (!rodando) return; desenharMapa(); } else { atualizarFase(DT); if (!rodando) return; desenharFase(); }
  hud(); raf = requestAnimationFrame(loop);
}
function zerarControles() { ctrl.pular = ctrl.pulou = ctrl.dash = ctrl.escudo = ctrl.entrar = false; }
function comecarLoop() { rodando = true; ultimo = performance.now(); raf = requestAnimationFrame(loop); }

/* ---------- fluxo do jogo ---------- */
async function irParaMapa(msg) {
  cancelAnimationFrame(raf); rodando = false; modo = "mapa"; mapaBg = mapaBg || montarMapa(); criarMapa(); zerarControles();
  $("tela-jogo").classList.add("em-mapa"); trocarTela("tela-jogo"); $("b-entrar").hidden = true; salvar(); hud(); desenharMapa();
  if (msg) await banner(msg, 1800);
  comecarLoop();
}
async function iniciarFase(i, tipo = "fase") {
  cancelAnimationFrame(raf); rodando = false; modo = tipo === "bonus" ? "bonus" : "fase"; zerarControles();
  criarFase(i, tipo); $("tela-jogo").classList.remove("em-mapa"); $("b-entrar").hidden = true; trocarTela("tela-jogo"); hud(); desenharFase();
  const txt = tipo === "bonus" ? `Bônus da fase ${i + 1}\n🪙 Ache ${G.nCoins} moedas!\nAtire nas caixas — algumas escondem moedas` : `Fase ${i + 1}\n${G.boss ? "⚠️ " + NOMES_BOSS[G.boss] + " ⚠️" : "Derrote " + G.total + " monstros!"}`;
  await banner(txt, tipo === "bonus" ? 2600 : 2100); comecarLoop();
}
async function derrota() { rodando = false; await esperar(500); await banner("Você caiu! 💔", 1500); irParaMapa("Visite o mercador ou tente de novo!"); }
async function fimBonus() {
  rodando = false; const n = G.achadas, tot = G.nCoins, i = G.i; S.bonus[i] = true; salvar(); await esperar(300);
  await banner(n >= tot ? `Achou todas! 🎉\n+${n} moedas` : `Tempo esgotado ⏱\n+${n} de ${tot} moedas`, 2000); irParaMapa();
}
let qi = 0;
async function venceuFase() { rodando = false; await esperar(300); await banner(`Fase ${G.n} vencida! 🎉`, 1300); qi = 0; trocarTela("tela-bilhete"); $("coracao").hidden = false; $("bilhete").hidden = true; }

function abrirBilhete() {
  const F = FASES[faseAtual], q = F.perguntas[qi], multi = F.perguntas.length > 1, nn = String(faseAtual + 1).padStart(2, "0");
  $("coracao").hidden = true; $("bilhete").hidden = false;
  $("intro-txt").textContent = qi === 0 && F.intro ? F.intro : ""; $("intro-txt").hidden = !$("intro-txt").textContent;
  $("prog-q").textContent = multi ? `Pergunta ${qi + 1} de ${F.perguntas.length}` : "";
  $("pergunta").textContent = q.pergunta; $("feedback").textContent = ""; $("feedback").className = "feedback";
  mostrarFoto("foto-box", "foto", q.foto || `fase${nn}${multi ? "-" + (qi + 1) : ""}.jpg`, q.data || F.data ? "📅 " + (q.data || F.data) : "", "foto-data");
  const box = $("opcoes"); box.innerHTML = ""; $("texto-box").hidden = !q.texto;
  if (q.texto) { $("resp-texto").value = ""; setTimeout(() => $("resp-texto").focus(), 50); return; }
  q.opcoes.forEach((op) => { const b = document.createElement("button"); b.className = "opcao"; b.textContent = op.t; b.addEventListener("click", () => resolver(b, op.ok, op.msg)); box.appendChild(b); });
}
async function resolver(btn, ok, msg) {
  const F = FASES[faseAtual], q = F.perguntas[qi], multi = F.perguntas.length > 1, fb = $("feedback");
  document.querySelectorAll(".opcao").forEach((b) => (b.disabled = true)); $("resp-ok").disabled = true;
  if (btn) btn.classList.add(ok ? "certa" : "errada");
  fb.textContent = msg || (ok ? CONFIG.msgAcerto : CONFIG.msgErro); fb.classList.add(ok ? "ok" : "erro");
  await esperar(ok ? 1700 : 2400); $("resp-ok").disabled = false;
  if (ok) { if (q.depois) await banner(q.depois, 2800); qi++; return qi >= F.perguntas.length ? concluirFase() : abrirBilhete(); }
  const m = F.modoErro || (multi ? "reiniciar" : CONFIG.errarRefazFase ? "refazer" : "tentar");
  if (m === "tentar") return abrirBilhete();
  if (m === "reiniciar") { qi = 0; await banner("Errou! 💔\nVolta pro começo das perguntas desta fase", 2200); return abrirBilhete(); }
  await banner("Errou! 💔\nRefaça a fase para tentar de novo", 2200); irParaMapa();
}
function responderTexto() { const q = FASES[faseAtual].perguntas[qi], v = norm($("resp-texto").value); if (!v) return; const ok = q.aceitas.some((a) => v.includes(a)); resolver(null, ok, ok ? "Siiim! Essa é a nossa música 🎶💖" : "Hmm... não é essa não 😜"); }
async function concluirFase() {
  S.prog = Math.max(S.prog, faseAtual + 1); const nd = NOS.find((n) => n.tipo === "fase" && n.i === faseAtual); S.mx = nd.x + 40; S.my = nd.y; salvar();
  if (S.prog >= TOTAL) return vitoria();
  await banner("🚩 Fase concluída!\nCheckpoint salvo", 1900); irParaMapa();
}

/* ---------- loja ---------- */
let aoSairLoja = null;
function abrirLoja(depois) { aoSairLoja = depois; modo = "loja"; desenharLoja(); trocarTela("tela-loja"); }
function cartao(ico, nome, desc, rotulo, ativo, classe, acao) {
  const d = document.createElement("div"); d.className = "item " + (classe || "");
  d.innerHTML = `<span class="ico">${ico}</span><b>${nome}</b><small>${desc}</small>`;
  const b = document.createElement("button"); b.textContent = rotulo; b.disabled = !ativo; b.addEventListener("click", acao); d.appendChild(b); return d;
}
function desenharLoja() {
  $("loja-moedas").textContent = `🪙 Você tem ${S.moedas} moedas`;
  const A = $("loja-armas"); A.innerHTML = "";
  for (const [id, a] of Object.entries(ARMAS)) {
    const tem = S.armas.includes(id), eq = S.eq === id;
    A.appendChild(cartao(a.ico, a.nome, `${a.desc} · dano ${a.dano}`, eq ? "✔ Equipada" : tem ? "Equipar" : `Comprar · ${a.preco}🪙`, !eq && (tem || S.moedas >= a.preco), eq ? "eq" : "",
      () => { if (!tem) { S.moedas -= a.preco; S.armas.push(id); } S.eq = id; salvar(); desenharLoja(); }));
  }
  const P = $("loja-pocoes"); P.innerHTML = "";
  for (const [id, o] of Object.entries(ITENS)) {
    const tem = id === "escudo" && S.escudo, cheio = id === "elixir" && S.hpMax >= BAL.vidaMax;
    const info = id === "escudo" ? "" : id === "elixir" ? ` · ${S.hpMax}/${BAL.vidaMax} ❤️` : ` · você tem ${S.pocoes[id]}`;
    P.appendChild(cartao(o.ico, o.nome, o.desc + info, tem ? "✔ Comprado" : cheio ? "Máximo" : `Comprar · ${o.preco}🪙`, !tem && !cheio && S.moedas >= o.preco, tem ? "eq" : "",
      () => { S.moedas -= o.preco; if (id === "escudo") S.escudo = true; else if (id === "elixir") S.hpMax++; else S.pocoes[id]++; salvar(); desenharLoja(); }));
  }
}

/* ---------- final ---------- */
function vitoria() {
  $("fim-titulo").textContent = CONFIG.tituloFinal; $("fim-texto").textContent = CONFIG.textoFinal;
  mostrarFoto("foto-final-box", "foto-final", CONFIG.fotoFinal); trocarTela("tela-fim"); modo = "fim";
  const em = ["💖", "💘", "💕", "❤️", "💗"];
  for (let i = 0; i < 40; i++) { const c = document.createElement("span"); c.className = "coracao"; c.textContent = em[i % 5]; c.style.left = Math.random() * 100 + "vw"; c.style.fontSize = 18 + Math.random() * 26 + "px"; c.style.animationDuration = 3 + Math.random() * 3 + "s"; c.style.animationDelay = Math.random() * 2 + "s"; document.body.appendChild(c); setTimeout(() => c.remove(), 8000); }
}

/* ---------- controles: joystick dinâmico (andar), joystick de mira, botões e teclado ---------- */
function configurarControles() {
  const zl = $("zona-esq"), sl = $("stick-l"), kl = sl.firstElementChild, R = 50; let pl = null, o = { x: 0, y: 0 };
  const mv = (e) => { let dx = e.clientX - o.x, dy = e.clientY - o.y; const m = Math.hypot(dx, dy); if (m > R) { dx = (dx / m) * R; dy = (dy / m) * R; } kl.style.transform = `translate(${dx}px,${dy}px)`; const f = Math.hypot(dx, dy) / R; ctrl.mx = f < 0.18 ? 0 : dx / R; ctrl.my = f < 0.18 ? 0 : dy / R; };
  zl.addEventListener("pointerdown", (e) => { e.preventDefault(); pl = e.pointerId; zl.setPointerCapture(pl); o = { x: e.clientX, y: e.clientY }; sl.style.left = o.x - 60 + "px"; sl.style.top = o.y - 60 + "px"; sl.classList.add("ativo"); mv(e); });
  zl.addEventListener("pointermove", (e) => { if (e.pointerId === pl) mv(e); });
  const soltaL = () => { pl = null; sl.classList.remove("ativo"); kl.style.transform = ""; ctrl.mx = ctrl.my = 0; };
  ["pointerup", "pointercancel"].forEach((v) => zl.addEventListener(v, soltaL));
  const za = $("stick-aim"), ka = za.querySelector("i"); let pa = null;
  const ma = (e) => { const b = za.getBoundingClientRect(); let dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2); const m = Math.hypot(dx, dy), RA = (b.width / 2) * 0.7; if (m > RA) { dx = (dx / m) * RA; dy = (dy / m) * RA; } ka.style.transform = `translate(${dx}px,${dy}px)`; if (Math.hypot(dx, dy) / RA > 0.22) { ctrl.ang = Math.atan2(dy, dx); ctrl.mirando = true; } else ctrl.mirando = false; };
  za.addEventListener("pointerdown", (e) => { e.preventDefault(); pa = e.pointerId; za.setPointerCapture(pa); za.classList.add("ativo"); ma(e); });
  za.addEventListener("pointermove", (e) => { if (e.pointerId === pa) ma(e); });
  const soltaA = () => { pa = null; za.classList.remove("ativo"); ka.style.transform = ""; ctrl.mirando = false; };
  ["pointerup", "pointercancel"].forEach((v) => za.addEventListener(v, soltaA));
  const seg = (id, k, ao) => { const b = $(id);
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); ctrl[k] = true; if (ao) ctrl[ao] = true; b.classList.add("ativo"); });
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, () => { ctrl[k] = false; b.classList.remove("ativo"); })); b.addEventListener("contextmenu", (e) => e.preventDefault()); };
  seg("b-pular", "pular", "pulou"); seg("b-dash", "dash"); seg("b-escudo", "escudo");
  $("b-entrar").addEventListener("pointerdown", (e) => { e.preventDefault(); ctrl.entrar = true; });
  $("b-pocao").addEventListener("pointerdown", (e) => { e.preventDefault(); beber(); });
  $("b-troca").addEventListener("pointerdown", (e) => { e.preventDefault(); trocarArma(); });
  const T = {}, tecla = (e, v) => {
    const k = e.key.toLowerCase(), mapa = { w: "u", a: "l", s: "d", d: "r" }, seta = { arrowup: "u", arrowleft: "l", arrowdown: "d", arrowright: "r" };
    if (mapa[k]) { T[mapa[k]] = v; e.preventDefault(); } if (seta[k]) { T["s" + seta[k]] = v; e.preventDefault(); }
    if (k === " ") { ctrl.pular = v; if (v && !e.repeat) ctrl.pulou = true; e.preventDefault(); }
    if (k === "shift" || k === "k") ctrl.dash = v; if (k === "l") ctrl.escudo = v;
    if (v && k === "enter") ctrl.entrar = true; if (v && k === "q") trocarArma(); if (v && k === "e") beber();
    if (pl === null) { ctrl.mx = (T.r ? 1 : 0) - (T.l ? 1 : 0); ctrl.my = (T.d ? 1 : 0) - (T.u ? 1 : 0); }
    const ax = (T.sr ? 1 : 0) - (T.sl ? 1 : 0), ay = (T.sd ? 1 : 0) - (T.su ? 1 : 0);
    if (pa === null) { ctrl.mirando = !!(ax || ay); if (ax || ay) ctrl.ang = Math.atan2(ay, ax); }
  };
  addEventListener("keydown", (e) => { if (document.activeElement && document.activeElement.tagName === "INPUT") return; tecla(e, true); }); addEventListener("keyup", (e) => tecla(e, false));
}

/* ---------- eventos ---------- */
$("btn-som").addEventListener("click", alternarSom);
$("coracao").addEventListener("click", abrirBilhete);
$("resp-ok").addEventListener("click", responderTexto);
$("resp-texto").addEventListener("keydown", (e) => { if (e.key === "Enter") responderTexto(); });
$("btn-loja-ok").addEventListener("click", () => aoSairLoja && aoSairLoja());
$("btn-comecar").addEventListener("click", () => {
  tocarMusica(); tentarTelaCheia(); const d = carregar(); S = d ? Object.assign(novoEstado(), d) : novoEstado();
  irParaMapa(d ? "Bem-vinda de volta! 💖" : "Ande até a bandeira 1 ➜\nUse o joystick da esquerda");
});
$("btn-reiniciar").addEventListener("click", () => { tocarMusica(); tentarTelaCheia(); try { localStorage.removeItem(CHAVE); } catch (e) {} S = novoEstado(); irParaMapa("Ande até a bandeira 1 ➜\nUse o joystick da esquerda"); });
$("btn-jogar-de-novo").addEventListener("click", () => { try { localStorage.removeItem(CHAVE); } catch (e) {} S = novoEstado(); telaInicial(); trocarTela("tela-inicio"); });
criarVinheta(); configurarControles(); telaInicial();