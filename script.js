/* =====================================================
   REINO DOS CORAÇÕES — a aventura do nosso amor
   ⚙️ 1) CONFIGURAÇÕES
   ===================================================== */
const CONFIG = {
  titulo: "Reino dos Corações",
  subtitulo: "Pule, corra e derrote os monstros em 20 fases. Em cada bandeira tem um coração com perguntas sobre a nossa história! 💖",
  inicioNamoro: "2025-03-24",   // ← troque pela data real do início do namoro (AAAA-MM-DD)
  dificuldade: 1,               // 1 = normal · 0.8 = mais fácil · 1.2 = mais difícil
  modoErro: "reiniciar",        // ao errar uma pergunta: "tentar" (repete só ela) · "reiniciar" (volta ao começo das perguntas da fase) · "refazer" (refaz a fase)
  tituloFinal: "Você salvou o Reino! 👑",
  textoFinal: "Você enfrentou monstros, correu pela selva e provou que conhece cada capítulo da nossa história. Agora vai falar com o seu nenemzinho e pegar o seu presente! 💖🎁",
  musica: "assets/musica.mp3",  // "" = sem música
  volumeMusica: 0.35,
  fotoFinal: "final.jpg"        // em assets/fotos/ ("" = sem foto)
};

/* =====================================================
   ⚙️ 2) AS 20 FASES E AS PERGUNTAS
   P("Pergunta", "RESPOSTA CERTA", "errada 1", "errada 2")  → as respostas são embaralhadas sozinhas
   Uma errada pode ter mensagem: ["texto", "mensagem que aparece"]   · a certa também: ["texto","mensagem"]
   EU("Pergunta", 0|1|2) → botões Eu / Você / Os dois (0=Eu, 1=Você, 2=Os dois)
   TEXTO("Pergunta", ["resposta1","resposta2"]) → ela digita (sem acentos/espaços)
   Foto de cada fase: assets/fotos/fase01.jpg ... fase20.jpg
   ===================================================== */
const op = (x, ok) => (Array.isArray(x) ? { t: x[0], ok, msg: x[1] } : { t: x, ok });
const P = (pergunta, certa, ...erradas) => ({ pergunta, embaralhar: true, opcoes: [op(certa, true), ...erradas.map((e) => op(e, false))] });
const EU = (pergunta, c) => ({ pergunta, opcoes: ["Eu", "Você", "Os dois"].map((t, k) => ({ t, ok: k === c })) });
const TEXTO = (pergunta, aceitas) => ({ pergunta, texto: true, aceitas, opcoes: [] });

const FASES = [
  /* ---- Mundo 1 · Campina ---- */
  { nome: "Primeiros passos", perguntas: [
    P("No nosso primeiro encontro, onde fomos? (primeira vez só nós dois)", "Andar pelo centro", "Ir ao shopping", "Ir ao cinema"),
    P("Na nossa primeira call, falamos sobre…", "Puxamos qualquer assunto, pra nos conhecermos", "O que cada um gosta", "Sair juntos"),
    EU("Quem é mais fofo(a) do casal?", 2)] },
  { nome: "Conhecendo você", perguntas: [
    P("Qual foi a primeira coisa que te perguntei quando começamos a conversar?", "Você é nova na escola?", "Dorme tarde?", "Seu piercing da boca doeu?"),
    P("Onde foi a primeira vez que ficamos?", "Na minha casa", "No shopping, nos banquinhos", "Na escola"),
    P("Qual é o nosso maior superpoder juntos?", ["Transformar qualquer dia em um dia bom ✨", "Isso mesmo!"], "Esquecer a hora de dormir", ["Sumir quando tem louça pra lavar", "Kkkk não é isso não"])] },
  { nome: "Trilha sonora", perguntas: [
    P("Qual foi a data em que você conheceu minha casa?", "24/04/25", "26/04/25", "21/04/25"),
    P("Como foi que eu te chamei pra sair?", "Depois da escola", ["Em call", "Como você não lembra?"], ["Voltando da escola", "A gente nem voltava junto ainda, bobona kkkk"]),
    TEXTO("Qual música lembra a gente? (digite o nome)", ["licor43", "poesiaacustica"])] },
  { nome: "Família", perguntas: [
    P("Qual foi a data em que você conheceu minha família toda?", "15/06/25", "26/05/25", "8/06/25"),
    P("Quem foi o primeiro a falar que ama?", "Você", "Eu", ["Eu (kkkk, não foi)", "Quase! Mas foi você mesma"]),
    P("Qual apelido eu mais gosto?", "Nenem", "Be", "Amor")] },
  { nome: "Chefão: Rei Slime", perguntas: [
    P("Qual foi a data em que eu postei nossa primeira foto assumindo você?", "11/07/25", "28/06/25", "05/07/25"),
    P("O que fomos fazer na primeira vez que saímos?", ["Cineminha", "Certo, be!"], "Comer no shopping", ["Pula-pula do shopping", "ISSO FOI BEM DEPOIS..."]),
    P("Quem puxou pra beijar?", ["Você, porque já tava muito tempo conversando", "Certo, safadinha kkkk"], "Eu, porque estava pertinho no sofá", "Eu, assistindo YouTube", "Você, escutando musiquinha comigo"),
    P("Qual é a coisa mais fofa do mundo?", "Você sorrindo", "Um filhote de gato", "Um bolo de chocolate")] },
  /* ---- Mundo 2 · Praia ---- */
  { nome: "Ondas de amor", perguntas: [
    P("Em que data foi que eu te chamei?", ["24/03", "Certíssima!"], "23/03", ["25/03", "Errado né, be"]),
    P("Qual foi o primeiro apelido que te chamei?", ["Amor", "Certíssima, amor!"], ["Be", "Não é possível que errou isso"], "Linda", "Nenem"),
    EU("Quem pede desculpas primeiro?", 0)] },
  { nome: "Areia e sorvete", perguntas: [
    P("Quem foi o primeiro a chamar o outro de amor?", ["Você, pelo zapzap", "Correto! Eu até procurei kkkk"], ["Eu, pelo zapzap", "Errado, por incrível que pareça"], "Eu, por call"),
    EU("Quem é mais ciumento?", 1),
    P("O que não pode faltar num dia de praia com a gente?", "Protetor solar… e muito abraço", "Areia nos lugares errados", "Acordar às 5 da manhã")] },
  { nome: "Pôr do sol", perguntas: [
    P("Quanto tempo estamos juntos?", ["1 ano e 3 meses", "Não tem como errar!"], "1 ano e 4 meses", "1 ano e 2 meses"),
    P("Que data conheci sua vó?", "10/07", "11/07", "12/07"),
    P("Qual data conheci sua mãe?", "07/09", "06/09", "08/09")] },
  { nome: "Selva dos beijos", perguntas: [
    P("Quando você deixou claro que queria que a gente ficasse junto?", ["Em call", "Óbvio, você tava doidinha de gin né 😡"], "Depois dos seus rolês, por msg", "Me chamou pra conversar pessoalmente"),
    P("Qual apelido eu mais te chamava no começo?", ["Be", "Certinho, be kkkk"], "Nenem", "Amor"),
    P("O que a gente tinha costume de fazer todos os dias?", "Virar em call", ["Ficar conversando e escutando música", "Quase... mas não é a certa"], "Acordar cedo pra passarmos a tarde juntos")] },
  { nome: "Chefão: Caranguejão", perguntas: [
    P("Qual é a minha comida favorita?", "Lasanha", "Churrasco", "Pizza"),
    EU("Quem é mais teimoso?", 1), EU("Quem dorme primeiro?", 0), EU("Quem gastaria todo o dinheiro primeiro?", 1)] },
  /* ---- Mundo 3 · Neve ---- */
  { nome: "Cobertor de casal", perguntas: [
    P("Qual é o melhor remédio para um dia ruim?", "Um abraço seu 🫂", "Pular o dia", "Comer um quilo de brigadeiro"),
    EU("Quem é mais grudento?", 2), EU("Quem sente mais saudade?", 2)] },
  { nome: "Chocolate quente", perguntas: [
    P("Quanto tempo dura um abraço perfeito?", "Até o último segundo possível", "3 segundinhos", "Só até o alarme tocar"),
    P("O que não pode faltar num date em casa?", "Filme + pipoca + você", "Nada, só o celular", "Brigar pelo controle"),
    EU("Quem é mais bravo?", 0)] },
  { nome: "Montanha das risadas", perguntas: [
    EU("Quem faz mais drama?", 1), EU("Quem fica emburrado por nada?", 1),
    P("Qual é o melhor som do mundo?", "A sua risada", "Despertador", "Aspirador de pó")] },
  { nome: "Floco de neve", perguntas: [
    EU("Quem ficaria perdido usando GPS?", 2), EU("Quem esquece uma data mais fácil?", 0),
    P("Qual é a hora perfeita para uma mensagem de bom dia?", "Assim que acordar 💌", "Só depois do almoço", "Nunca, bom dia é pra quem tem coragem")] },
  { nome: "Chefão: Yeti Fofo", perguntas: [
    EU("Quem se apaixonou primeiro?", 0),
    P("Quanto vale um 'eu te amo' sincero?", "Mais do que todas as moedas do reino 💰", "Uma balinha", "Depende da promoção"),
    P("Qual é o segredo para vencer um chefão?", "Ter alguém torcendo por você 💪", "Apertar tudo e rezar", "Desligar o videogame"),
    EU("Quem é mais romântico?", 2)] },
  /* ---- Mundo 4 · Céu Rosa ---- */
  { nome: "Nuvens de algodão", perguntas: [
    P("Qual emoji representa a gente?", "❤️", "💀", "🍕"),
    P("O que mais amamos fazer juntos?", "Ficar juntinhos", "Lavar louça", "Acordar cedo"),
    P("Se a gente tivesse um superpoder, qual seria?", "Parar o tempo pra ficar abraçados", "Ficar invisível pra fugir da louça", "Voar até a geladeira")] },
  { nome: "Chuva de estrelas", perguntas: [
    P("Se a gente ganhasse na loteria, qual seria a primeira coisa?", "Viajar juntos ✈️", "Comprar uma ilha só pra mim", "Fingir que nunca ganhou"),
    P("Qual filme é perfeito pra nós?", "Qualquer um, com o seu abraço", "Só se for de terror, pra eu me agarrar em você", "Nenhum, a gente só conversa"),
    P("O que não pode faltar no nosso futuro?", "Muito amor e muita risada", "Despertador às 5h", "Contas de luz")] },
  { nome: "Ponte do arco-íris", perguntas: [
    P("Quem é a pessoa mais importante da sua vida?", "Eu, claro 😎", "O entregador de pizza", "O cachorro da vizinha"),
    P("Qual é o melhor lugar do mundo?", "Do seu lado", "Fila do banco", "Trânsito às 18h"),
    P("Se o amor fosse um sabor, qual seria?", "Doce, com um toque de ousadia 🍫", "Brócolis", "Sem sabor")] },
  { nome: "Castelo do coração", perguntas: [
    P("O que o nosso amor tem de melhor?", "Companheirismo, risada e carinho", "Wi-Fi forte", "Bateria de 100%"),
    P("Qual é a coisa que mais me faz feliz?", "Ver você feliz", "Segunda-feira", "Domingo à noite"),
    P("Como a gente resolve qualquer problema?", "Conversando e se abraçando", "Fingindo que nada aconteceu", "Esperando o outro adivinhar")] },
  { nome: "Chefão final: o Coração Sombrio", perguntas: [
    P("Qual a melhor parte de ter você?", "Tudo, absolutamente tudo 💖", "O fim do mês", "A conta de internet"),
    P("Qual é o nosso final de filme favorito?", "Feliz pra sempre, juntos", "Aquele com o vilão ganhando", "Nenhum, só pipoca"),
    P("O que eu mais amo em você?", ["Tudo, do seu jeito de ser até o seu sorriso", "Respondeu com o coração! 💖"], "O jeito que some quando eu preciso kkkk", "A sua falta de pressa pra se arrumar"),
    P("Se o nosso amor fosse um jogo, qual seria a fase final?", "Envelhecer juntos 👵👴", "Não ter fase final nunca", "Tela azul do computador")] }
];
const TOTAL = FASES.length;
const BOSS_FASE = { 5: "rei", 10: "caranguejo", 15: "yeti", 20: "sombrio" };
const NOMES_BOSS = { rei: "Rei Slime", caranguejo: "Caranguejão", yeti: "Yeti Fofo", sombrio: "Coração Sombrio" };
const MINIGAME_APOS = { 4: 0, 8: 1, 12: 2, 16: 3 };          // depois da fase N entra o minigame (selva, deserto, vulcão, neve)
const MG = [
  { nome: "Corrida da Selva", tema: "selva", pedra: false }, { nome: "Fuga no Deserto", tema: "deserto", pedra: true },
  { nome: "Corrida do Vulcão", tema: "vulcao", pedra: false }, { nome: "Descida na Neve", tema: "neve", pedra: true }
];

/* =====================================================
   ⚙️ 3) BALANCEAMENTO
   ===================================================== */
const BAL = {
  vidaInicial: 5, vidaMax: 8, inv: 1.4,
  vel: 190, pulo: 640, grav: 1900, gravQueda: 2300,
  bossVida: [6, 7, 8, 10],
  frutasParaBonus: 14
};

/* =====================================================
   🎮 4) MOTOR
   ===================================================== */
const $ = (id) => document.getElementById(id);
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const rng = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const W = 640, H = 360;
const CHAVE = "reino-dos-coracoes-v1";
const novoEstado = () => ({ prog: 0, hpMax: BAL.vidaInicial, estrelas: 0, frutas: 0, mg: {} });
let S = novoEstado(), modo = "menu", rodando = false, ultimo = 0, raf = 0, DT = 0.016, faseAtual = 0;
const ctrl = { mx: 0, my: 0, pular: false, pulou: false, atacar: false, atacou: false };

function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} }
function carregar() { try { const d = JSON.parse(localStorage.getItem(CHAVE)); if (d && d.prog > 0) return d; } catch (e) {} return null; }
const audio = CONFIG.musica ? new Audio(CONFIG.musica) : null;
if (audio) { audio.loop = true; audio.volume = CONFIG.volumeMusica; }
let somLigado = true;
const tocarMusica = () => { if (audio && somLigado) audio.play().catch(() => {}); };
function alternarSom() { somLigado = !somLigado; $("btn-som").textContent = somLigado ? "🔊" : "🔇"; if (audio) somLigado ? tocarMusica() : audio.pause(); }
const embaralhar = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function trocarTela(id) { document.querySelectorAll(".tela").forEach((t) => t.classList.remove("ativa")); $(id).classList.add("ativa"); window.scrollTo({ top: 0 }); }
async function banner(texto, ms = 1600) { const b = $("banner"); b.textContent = texto; b.classList.add("mostrar"); await esperar(ms); b.classList.remove("mostrar"); await esperar(300); }
function mostrarFoto(boxId, imgId, arquivo) {
  const box = $(boxId), img = $(imgId);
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
  $("btn-comecar").textContent = d ? `Continuar (fase ${Math.min(TOTAL, d.prog + 1)})` : "Começar a aventura";
  $("btn-reiniciar").hidden = !d;
}

/* =====================================================
   🎨 5) ARTE (tudo desenhado por código)
   ===================================================== */
const cv = $("tela-canvas"), ctx = cv.getContext("2d");
ctx.lineJoin = ctx.lineCap = "round";
const RIM = "rgba(30,14,50,.6)";
const lgv = (y0, y1, c0, c1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; };
const lgh = (x0, x1, c0, c1) => { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; };
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function elip(x, y, rx, ry, fill, lw = 2, rot = 0) { ctx.fillStyle = fill; ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), rot, 0, 7); ctx.fill(); if (lw) { ctx.strokeStyle = RIM; ctx.lineWidth = lw; ctx.stroke(); } }
function bola(x, y, rx, ry, c0, c1, lw = 2) {                     // esfera com luz
  const g = ctx.createRadialGradient(x - rx * 0.35, y - ry * 0.4, 1, x, y, Math.max(rx, ry) * 1.1); g.addColorStop(0, c0); g.addColorStop(1, c1);
  elip(x, y, rx, ry, g, lw);
}
function traco(x1, y1, x2, y2, w, cor) { ctx.strokeStyle = cor; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
function sombra(x, y, w, a = 0.25) { ctx.fillStyle = `rgba(20,10,40,${a})`; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.22, 0, 0, 7); ctx.fill(); }
function estrelaPath(r, pts = 5) { ctx.beginPath(); for (let i = 0; i < pts * 2; i++) { const a = (i * Math.PI) / pts - Math.PI / 2, rr2 = i % 2 ? r * 0.45 : r; ctx[i ? "lineTo" : "moveTo"](Math.cos(a) * rr2, Math.sin(a) * rr2); } ctx.closePath(); }
function estrela(x, y, r, cor = "#ffd34a", rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); estrelaPath(r); ctx.fillStyle = cor; ctx.fill(); ctx.strokeStyle = "rgba(160,90,0,.7)"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); }
function coracaoPath(s) { ctx.beginPath(); ctx.moveTo(0, s * 0.55); ctx.bezierCurveTo(-s * 1.35, -s * 0.25, -s * 0.75, -s * 1.15, 0, -s * 0.4); ctx.bezierCurveTo(s * 0.75, -s * 1.15, s * 1.35, -s * 0.25, 0, s * 0.55); }
function coracao(x, y, s, c0 = "#ff6b8b", c1 = "#d6254a") { ctx.save(); ctx.translate(x, y); coracaoPath(s); ctx.fillStyle = lgv(-s, s * 0.6, c0, c1); ctx.fill(); ctx.strokeStyle = RIM; ctx.lineWidth = 1.8; ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(-s * 0.5, -s * 0.35, s * 0.16, s * 0.28, -0.6, 0, 7); ctx.fill(); ctx.restore(); }
function olhosFofos(x, y, s, dx = 0, cor = "#2a1a4a") {
  for (const k of [-1, 1]) { elip(x + k * s, y, s * 0.62, s * 0.8, "#fff", 1.5); ctx.fillStyle = cor; ctx.beginPath(); ctx.arc(x + k * s + dx * s * 0.25, y + s * 0.1, s * 0.4, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x + k * s + dx * s * 0.25 + 1, y - s * 0.1, s * 0.14, 0, 7); ctx.fill(); }
}

/* ---------- luz, partículas, tremor ---------- */
let part = [], sacudir = 0;
function brilho(x, y, r, cor, a = 0.6) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, cor); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; }
function burst(x, y, cor, n = 10, v = 160, r = 3, g = 420) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = rnd(0.3, 1) * v; part.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 50, t: rnd(0.3, 0.75), m: 0.75, r: rnd(r * 0.6, r * 1.4), cor, g }); } }
function atualizarParticulas(dt) { for (const q of part) { q.t -= dt; q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; } part = part.filter((q) => q.t > 0); sacudir = Math.max(0, sacudir - dt * 28); }
function desenharParticulas() { ctx.globalCompositeOperation = "lighter"; for (const q of part) { ctx.globalAlpha = Math.max(0, q.t / q.m); ctx.fillStyle = q.cor; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (0.5 + (q.t / q.m) * 0.6), 0, 7); ctx.fill(); } ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; }

/* ---------- a guerreira (skin: Guerreira Estelar) ---------- */
function desenharHeroi(p, t, nivel = 1) {
  const corre = p.solo && Math.abs(p.vx) > 25, ci = Math.sin(t * 17), c = corre ? ci * 9 : 0, bob = corre ? -Math.abs(ci) * 2 : Math.sin(t * 3) * 0.8, face = p.dir, ar = !p.solo, sw = p.sw > 0 ? 1 - p.sw / 0.25 : -1;
  ctx.save(); ctx.translate(p.x, p.y + p.h / 2); sombra(0, 0, 17 * (nivel ? 1 : 0)); ctx.scale(face, 1);
  const vel = Math.min(1, Math.abs(p.vx) / 190), flut = Math.sin(t * 10) * 3;
  ctx.fillStyle = lgh(-34, -4, "#7b52d8", "#c9a8ff"); ctx.strokeStyle = RIM; ctx.lineWidth = 2;                                  // capa
  ctx.beginPath(); ctx.moveTo(-3, -44 + bob); ctx.bezierCurveTo(-14 - vel * 12, -40 + flut, -26 - vel * 16, -22 + flut * 1.5 + (ar ? -8 : 0), -30 - vel * 14, -10 + flut + (ar ? -10 : 0)); ctx.lineTo(-6, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const k of [0, 1]) { let bx = -7 - k * 3, by = -46 + bob; for (let j = 0; j < 5; j++) { bx -= 3.2 + vel * 1.2; by += 4.2 + Math.sin(t * 8 + j + k) * 0.9; elip(bx, by, 3.2 - j * 0.25, 3.4 - j * 0.25, j % 2 ? "#241a38" : "#14101e", 0); } elip(bx - 1, by + 2, 2.4, 2.4, "#ff8ad4", 1.2); }   // tranças
  traco(-3, -15, -5 + c, -3 - (ar ? 6 : 0), 5.5, "#3a3fa8"); elip(-6 + c, -1.5, 6, 3.4, "#d8dcff", 1.5);                          // perna de trás
  traco(-5, -34 + bob, -9, -24 + c * 0.3 + bob, 4.6, "#f6d2b2");
  ctx.fillStyle = lgh(-12, 12, "#7a86ff", "#4a52c8"); ctx.beginPath(); ctx.moveTo(-8, -29 + bob); ctx.lineTo(8, -29 + bob); ctx.lineTo(12, -13); ctx.quadraticCurveTo(0, -9, -12, -13); ctx.closePath(); ctx.fill(); ctx.stroke();   // saia
  traco(-11, -13, 11, -13, 2, "#e8ecff");
  ctx.fillStyle = lgh(-9, 9, "#8d98ff", "#4a52c8"); rr(-8.5, -45 + bob, 17, 18, 5); ctx.fill(); ctx.stroke();                                // peitoral
  traco(-7, -44 + bob, 7, -44 + bob, 2.2, "#e8ecff"); ctx.save(); ctx.translate(0, -36 + bob); estrelaPath(4.4); ctx.fillStyle = "#ffd36b"; ctx.fill(); ctx.strokeStyle = "rgba(150,90,0,.8)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  elip(-8, -42 + bob, 4.4, 3.4, "#e8ecff", 1.4);
  traco(3, -15, 5 - c, -3 - (ar ? 3 : 0), 5.5, "#4a52c8"); elip(6 - c, -1.5, 6.4, 3.6, "#f4f6ff", 1.5);                                // perna da frente
  const ang = sw >= 0 ? -2.3 + sw * 3.6 : ar ? -0.6 : -0.35 + Math.sin(t * 17) * (corre ? 0.18 : 0.04);                                    // braço + espada curva
  ctx.save(); ctx.translate(6, -39 + bob); ctx.rotate(ang);
  traco(0, 0, 10, 0, 4.6, "#f6d2b2"); elip(11, 0, 3.8, 3.8, "#e8ecff", 1.4);
  ctx.fillStyle = lgv(-4, 4, "#ffffff", "#9fb2d8"); ctx.strokeStyle = RIM; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(13, -2.4); ctx.quadraticCurveTo(34, -6, 40, 6); ctx.quadraticCurveTo(26, 0, 13, 2.4); ctx.closePath(); ctx.fill(); ctx.stroke();
  traco(12, -6, 12, 6, 2.6, "#ffd36b"); elip(9, 0, 2.6, 2.6, "#ffd36b", 1.2);
  if (sw >= 0) { ctx.restore(); ctx.save(); ctx.translate(6, -39 + bob); ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = `rgba(190,230,255,${0.9 - sw * 0.7})`; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 38, -2.3, -2.3 + sw * 3.6); ctx.stroke(); ctx.globalCompositeOperation = "source-over"; }
  ctx.restore();
  ctx.save(); ctx.translate(1, -54 + bob);                                                                                                // cabeça
  elip(-1, -1, 12.6, 12.6, "#17112a", 0);                                                                                               // cabelo atrás
  elip(2, 1, 9.4, 10, lgv(-9, 11, "#fde0c4", "#e6b290"), 1.8);
  ctx.fillStyle = "#17112a"; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.bezierCurveTo(-8, -15, 12, -15, 13, -1); ctx.bezierCurveTo(10, -9, 5, -6, 3, -2); ctx.bezierCurveTo(1, -8, -5, -7, -10, 0); ctx.fill();
  ctx.strokeStyle = "rgba(160,150,255,.5)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-5, -11); ctx.bezierCurveTo(1, -14, 8, -12, 11, -5); ctx.stroke();
  traco(-8, -8, 12, -8, 2.6, "#ff8ad4"); ctx.save(); ctx.translate(3, -9); estrelaPath(4); ctx.fillStyle = "#ffd36b"; ctx.fill(); ctx.strokeStyle = "rgba(150,90,0,.8)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  elip(6.4, 1, 3.4, 4.3, "#fff", 1.3); const ig = ctx.createLinearGradient(0, -2, 0, 5); ig.addColorStop(0, "#7a3fd8"); ig.addColorStop(1, "#d6a0ff"); elip(7.1, 1.6, 2.3, 3.1, ig, 0);
  ctx.fillStyle = "#1a0f30"; ctx.beginPath(); ctx.arc(7.3, 1.5, 1.2, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(6.4, 0.2, 0.95, 0, 7); ctx.fill();
  ctx.strokeStyle = "#1a0f30"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(2.8, -2); ctx.quadraticCurveTo(6.4, -4.6, 9.8, -2); ctx.stroke();
  ctx.fillStyle = "rgba(255,110,150,.4)"; ctx.beginPath(); ctx.ellipse(5, 6.2, 2.8, 1.7, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = "#c4475a"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(7.6, 6.4, 2.1, 0.2, 2.6); ctx.stroke();
  ctx.restore(); ctx.restore();
}

/* ---------- monstros ---------- */
const TINTAS = [["#8be86a", "#3fae3a"], ["#ff9ad0", "#d6478f"], ["#9fd8ff", "#4a8fd8"], ["#d6a8ff", "#8a4fd8"]];
function desenharInimigo(e, t, mundo) {
  const f = e.flash > 0, bob = Math.sin(t * 6 + e.sem), tn = TINTAS[mundo] || TINTAS[0];
  ctx.save(); if (!e.voa) sombra(e.x, e.y + e.h / 2, e.w * 0.55); ctx.translate(e.x, e.y); if (e.dir < 0) ctx.scale(-1, 1);
  if (f) ctx.globalAlpha = 0.6;
  switch (e.tipo) {
    case "slime": { const sq = 1 + bob * 0.07; bola(0, 3, 19 * sq, 15 / sq, f ? "#fff" : tn[0], f ? "#fff" : tn[1]); olhosFofos(2, 0, 4.2, 1); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.beginPath(); ctx.ellipse(-8, -6, 4, 6, -0.5, 0, 7); ctx.fill(); ctx.strokeStyle = "#8a2a4a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(3, 8, 3.5, 0.3, 2.8); ctx.stroke(); break; }
    case "cogumelo": { const l = Math.sin(t * 10 + e.sem) * 4; traco(-5, 10, -6 + l, 19, 4.5, "#f5e6d0"); traco(5, 10, 6 - l, 19, 4.5, "#f5e6d0"); elip(0, 6, 10, 12, "#fff0dc", 1.8); olhosFofos(2, 6, 3.2, 1);
      ctx.fillStyle = lgv(-18, 0, "#ff6a5a", "#c2362f"); ctx.beginPath(); ctx.ellipse(0, -3, 21, 16, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = RIM; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = "#fff"; for (const [x, y] of [[-10, -10], [5, -14], [13, -6]]) { ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill(); } break; }
    case "abelha": { const b = Math.sin(t * 40) * 8; ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.strokeStyle = RIM; ctx.lineWidth = 1.5; for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 6, -12 - b * 0.3, 7, 12 + b * 0.5, k * 0.6, 0, 7); ctx.fill(); ctx.stroke(); }
      bola(0, 0, 17, 12.5, "#ffe05a", "#e0a020"); ctx.fillStyle = "#3a2a14"; ctx.fillRect(-4, -11, 3.5, 22); ctx.fillRect(4, -9, 3.5, 18); olhosFofos(9, -2, 3, 1); poly([[-17, 0], [-25, 3], [-17, 4]], "#3a2a14"); break; }
    case "espinho": { const g = ctx.createRadialGradient(0, 2, 2, 0, 2, 22); g.addColorStop(0, "#c58aff"); g.addColorStop(1, "#6a2fb8"); ctx.fillStyle = g; ctx.strokeStyle = RIM; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8, r = i % 2 ? 13 : 22; ctx.lineTo(Math.cos(a) * r, 2 + Math.sin(a) * r * 0.9); } ctx.closePath(); ctx.fill(); ctx.stroke(); olhosFofos(1, 1, 4, 0, "#400"); traco(-4, 10, 5, 10, 2, "#400"); break; }
  }
  ctx.restore();
}
function poly(pts, cor, lw = 2) { ctx.fillStyle = cor; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); if (lw) { ctx.strokeStyle = RIM; ctx.lineWidth = lw; ctx.stroke(); } }

/* ---------- chefões ---------- */
function desenharBoss(b, t) {
  const f = b.flash > 0 || (b.inv > 0 && Math.floor(t * 20) % 2), bob = Math.sin(t * 4); const k = b.tipo;
  ctx.save(); if (k !== "sombrio") sombra(b.x, b.y + b.h / 2, b.w * 0.6); ctx.translate(b.x, b.y); if (b.dir > 0 && k !== "sombrio") ctx.scale(-1, 1); if (f) ctx.globalAlpha = 0.65;
  if (k === "rei") {
    const sq = b.solo ? 1 + bob * 0.04 : 0.82; bola(0, 12, 62 / sq, 46 * sq, "#9bf27a", "#3fae3a", 3); olhosFofos(10, -4, 10, 1, "#2a1a4a");
    ctx.strokeStyle = "#8a2a4a"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(12, 22, 15, 0.2, 2.9); ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(-24, -10, 9, 15, -0.5, 0, 7); ctx.fill();
    poly([[-26, -30], [-30, -60], [-14, -44], [0, -66], [14, -44], [30, -60], [26, -30]], lgv(-66, -30, "#ffe27a", "#e0a020"), 2.5); for (const x of [-18, 0, 18]) { ctx.fillStyle = "#ff4d7a"; ctx.beginPath(); ctx.arc(x, -40, 3.4, 0, 7); ctx.fill(); }
  } else if (k === "caranguejo") {
    const m = Math.sin(t * 6) * 6; for (const s of [-1, 1]) { traco(s * 30, 14, s * 54, 30 + m * s, 5, "#d6452f"); traco(s * 22, 22, s * 40, 40 - m * s, 5, "#d6452f"); }
    for (const s of [-1, 1]) { traco(s * 34, -6, s * 60, -26 + m * s, 8, "#e8573a"); ctx.save(); ctx.translate(s * 64, -32 + m * s); bola(0, 0, 18, 14, "#ff7a5a", "#c2362f", 2.5); ctx.fillStyle = "#17112a"; ctx.beginPath(); ctx.moveTo(s * 4, -2); ctx.lineTo(s * 20, -4); ctx.lineTo(s * 8, 5); ctx.fill(); ctx.restore(); }
    bola(0, 6, 52, 36, "#ff7a5a", "#b8281f", 3); traco(-10, -22, -14, -42, 3, "#e8573a"); traco(10, -22, 14, -42, 3, "#e8573a"); elip(-14, -45, 7, 7, "#fff", 1.5); elip(14, -45, 7, 7, "#fff", 1.5);
    ctx.fillStyle = "#17112a"; ctx.beginPath(); ctx.arc(-13, -44, 3, 0, 7); ctx.arc(15, -44, 3, 0, 7); ctx.fill(); ctx.strokeStyle = "#7a1810"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 12, 14, 0.3, 2.8); ctx.stroke();
  } else if (k === "yeti") {
    const am = Math.sin(t * 5) * 4; for (const s of [-1, 1]) traco(s * 36, -8, s * 56, 12 + am * s, 14, "#f4fbff"); bola(0, 4, 50, 56, "#ffffff", "#bcd4ee", 3);
    elip(0, -12, 26, 24, "#7ac8f5", 2); olhosFofos(3, -16, 8, 1, "#102040"); ctx.strokeStyle = "#102040"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(3, -4, 8, 0.3, 2.8); ctx.stroke();
    for (const s of [-1, 1]) { poly([[s * 30, -48], [s * 40, -70], [s * 20, -52]], "#7ac8f5", 2); poly([[s * 10, 52], [s * 26, 60], [s * 8, 62]], "#ffffff", 2); }
  } else {
    const s = 56 + bob * 3; brilho(0, 0, 130, "#b44aff", 0.35); for (const q of [-1, 1]) poly([[q * 26, -36], [q * 50, -62], [q * 42, -88], [q * 12, -44]], "#2a1250", 2.5);
    ctx.save(); coracaoPath(s); ctx.fillStyle = lgv(-s, s, "#9a3fe0", "#3a1070"); ctx.fill(); ctx.strokeStyle = RIM; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    olhosFofos(0, -8, 12, 0, "#ff3a6a"); brilho(-12, -8, 22, "#ff3a6a", 0.5); brilho(12, -8, 22, "#ff3a6a", 0.5); poly([[-26, 14], [0, 34], [26, 14], [0, 24]], "#fff", 2.5);
  }
  ctx.restore();
}

/* ---------- mundos (cenários em camadas com paralaxe) ---------- */
const MUNDOS = [
  { nome: "Campina", ceu: ["#68c4f5", "#e6f7ff"], far: "#a4d8c0", mid: "#7cc77f", near: "#4faa5a", topo: "#78dc5c", terra: ["#c8924e", "#8a5a2b"], part: "#e8ff9a", agua: ["#5cc0f0", "#2a80c8"], estilo: "arvore" },
  { nome: "Praia", ceu: ["#46c0f0", "#fff1c8"], far: "#8fd6e8", mid: "#f4d88c", near: "#e6c070", topo: "#fbe8aa", terra: ["#ecc888", "#b88a44"], part: "#ffffff", agua: ["#40d0e8", "#1a78c0"], estilo: "palmeira" },
  { nome: "Neve", ceu: ["#86aee6", "#eef6ff"], far: "#c4d8f2", mid: "#e4eefb", near: "#cfe0f4", topo: "#ffffff", terra: ["#bcd2ec", "#7f9fc8"], part: "#ffffff", agua: ["#9ad8ff", "#3a88d0"], estilo: "pinheiro" },
  { nome: "Céu Rosa", ceu: ["#ff8fd0", "#ffeaf6"], far: "#f6b8f0", mid: "#ffd0f2", near: "#ffb0de", topo: "#fff4fb", terra: ["#ffcae6", "#e08fc4"], part: "#ff9ad0", agua: null, estilo: "nuvem" }
];
const mundos = {}, TW = 960;
function montarMundo(i) {
  const m = MUNDOS[i], R = rng(i * 101 + 9), mk = (w) => { const c = document.createElement("canvas"); c.width = w; c.height = H; return c; };
  const sky = mk(W), x = sky.getContext("2d");
  let g = x.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, m.ceu[0]); g.addColorStop(1, m.ceu[1]); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const sg = x.createRadialGradient(470, 70, 6, 470, 70, 200); sg.addColorStop(0, i === 3 ? "rgba(255,240,250,.95)" : "rgba(255,250,210,.95)"); sg.addColorStop(0.25, "rgba(255,245,200,.35)"); sg.addColorStop(1, "rgba(255,245,200,0)"); x.fillStyle = sg; x.fillRect(0, 0, W, H);
  x.fillStyle = i === 3 ? "#fff6fb" : "#fffbe0"; x.beginPath(); x.arc(470, 70, 24, 0, 7); x.fill();
  if (i === 3) { x.fillStyle = "#fff"; for (let k = 0; k < 40; k++) { x.globalAlpha = 0.4 + R() * 0.5; x.fillRect(R() * W, R() * 220, 2, 2); } x.globalAlpha = 1; }
  const far = mk(TW), fx = far.getContext("2d"), mid = mk(TW), mx = mid.getContext("2d");
  const camada = (c, base, amp, k1, cor0, cor1) => { const gr = c.createLinearGradient(0, base - amp * 1.5, 0, 330); gr.addColorStop(0, cor0); gr.addColorStop(1, cor1); c.fillStyle = gr; c.beginPath(); c.moveTo(0, H); for (let px = 0; px <= TW; px += 8) { const a = (px / TW) * 6.2832; c.lineTo(px, base - amp * (0.5 + 0.5 * Math.sin(a * k1 + i)) - amp * 0.35 * Math.sin(a * k1 * 2 + 1.7 * i)); } c.lineTo(TW, H); c.fill(); };
  camada(fx, 200, 90, 2, m.far, "rgba(255,255,255,.55)"); if (i === 2) { fx.fillStyle = "rgba(255,255,255,.85)"; for (const px of [130, 520, 820]) { fx.beginPath(); fx.moveTo(px - 36, 130); fx.lineTo(px, 96); fx.lineTo(px + 36, 130); fx.fill(); } }
  camada(mx, 250, 50, 3, m.mid, m.near);
  const prop = (c, px, py, tam, tipo) => {
    for (const ox of [0, -TW, TW]) { const xx = px + ox; if (xx < -80 || xx > TW + 80) continue; c.save(); c.translate(xx, py); c.scale(tam, tam);
      if (tipo === "arvore") { c.fillStyle = "#7a4a22"; c.fillRect(-4, -26, 8, 30); const gr = c.createRadialGradient(-8, -50, 4, 0, -40, 34); gr.addColorStop(0, "#8cf06a"); gr.addColorStop(1, "#2c8a40"); c.fillStyle = gr; c.beginPath(); c.arc(0, -42, 22, 0, 7); c.arc(-15, -30, 15, 0, 7); c.arc(15, -30, 15, 0, 7); c.fill(); }
      else if (tipo === "palmeira") { c.strokeStyle = "#a8743a"; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 4); c.quadraticCurveTo(10, -30, 4, -58); c.stroke(); c.fillStyle = "#3fbf5a"; for (let l = 0; l < 6; l++) { c.save(); c.translate(4, -58); c.rotate(-2.4 + l * 0.9); c.beginPath(); c.ellipse(16, 0, 22, 6, 0, 0, 7); c.fill(); c.restore(); } }
      else if (tipo === "pinheiro") { for (let l = 0; l < 3; l++) { c.fillStyle = l % 2 ? "#2f7a58" : "#3f9a6a"; c.beginPath(); c.moveTo(0, -64 + l * 16); c.lineTo(20 + l * 4, -28 + l * 16); c.lineTo(-20 - l * 4, -28 + l * 16); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(0, -64 + l * 16); c.lineTo(8, -52 + l * 16); c.lineTo(-8, -52 + l * 16); c.fill(); } c.fillStyle = "#6a4a2a"; c.fillRect(-3, -2, 6, 8); }
      else { c.fillStyle = "rgba(255,255,255,.95)"; c.beginPath(); c.arc(0, -16, 18, 0, 7); c.arc(20, -12, 14, 0, 7); c.arc(-20, -10, 13, 0, 7); c.fill(); c.fillStyle = "#ff8ad0"; c.save(); c.translate(0, -50); c.scale(0.6, 0.6); c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(-24, -10, -12, -26, 0, -12); c.bezierCurveTo(12, -26, 24, -10, 0, 8); c.fill(); c.restore(); }
      c.restore(); }
  };
  for (let k = 0; k < 11; k++) prop(mx, R() * TW, 300 + R() * 6, 0.7 + R() * 0.45, m.estilo);
  const terra = mk(128), tx = terra.getContext("2d"); terra.height = 128;
  g = tx.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, m.terra[0]); g.addColorStop(1, m.terra[1]); tx.fillStyle = g; tx.fillRect(0, 0, 128, 128);
  tx.fillStyle = "rgba(0,0,0,.12)"; for (let k = 0; k < 16; k++) { tx.beginPath(); tx.ellipse(R() * 128, 14 + R() * 110, 4 + R() * 7, 3 + R() * 4, 0, 0, 7); tx.fill(); } tx.fillStyle = "rgba(255,255,255,.14)"; for (let k = 0; k < 14; k++) { tx.beginPath(); tx.arc(R() * 128, 14 + R() * 110, 1.8 + R() * 2.4, 0, 7); tx.fill(); }
  return { sky, far, mid, terra: ctx.createPattern(terra, "repeat"), nuvens: Array.from({ length: 5 }, (_, k) => ({ x: k * 200, y: 30 + R() * 90, s: 0.7 + R() * 0.7, v: 6 + R() * 8 })), pts: Array.from({ length: 40 }, () => ({ x: R() * W, y: R() * H, v: 8 + R() * 22, r: 1 + R() * 2.2, f: R() * 6 })), m };
}
function desenharFundo(mi, cam, t, dt) {
  const w = (mundos[mi] = mundos[mi] || montarMundo(mi)), m = w.m;
  ctx.drawImage(w.sky, 0, 0);
  for (const c of w.nuvens) { c.x = (c.x + c.v * dt) % (W + 260); const cx = c.x - 130; ctx.save(); ctx.translate(cx, c.y); ctx.scale(c.s, c.s); ctx.fillStyle = "rgba(255,255,255,.82)"; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.arc(24, 6, 17, 0, 7); ctx.arc(-24, 7, 15, 0, 7); ctx.arc(8, -9, 17, 0, 7); ctx.fill(); ctx.restore(); }
  const tile = (img, f) => { const o = -(((cam * f) % TW) + TW) % TW; ctx.drawImage(img, o, 0); ctx.drawImage(img, o + TW, 0); };
  tile(w.far, 0.12); tile(w.mid, 0.3);
  return w;
}
function particulasAmbiente(w, t, dt, cam) {
  const m = w.m;
  for (const p of w.pts) { p.y += (m.part === "#ffffff" && mundoNeve(m) ? p.v * 1.4 : p.v * 0.45) * dt; p.x += Math.sin(t + p.f) * 14 * dt - (cam ? 0 : 0); if (p.y > H) { p.y = -4; p.x = Math.random() * W; }
    ctx.globalAlpha = 0.75; ctx.fillStyle = m.part; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
}
const mundoNeve = (m) => m.nome === "Neve";
let vinheta = null;
function criarVinheta() { vinheta = document.createElement("canvas"); vinheta.width = W; vinheta.height = H; const c = vinheta.getContext("2d"); const g = c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.66); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(30,10,60,.38)"); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function acabamento() { ctx.globalCompositeOperation = "soft-light"; ctx.fillStyle = "rgba(255,210,240,.22)"; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = "source-over"; ctx.drawImage(vinheta, 0, 0); }

/* =====================================================
   🏃 6) FASES DE PLATAFORMA
   ===================================================== */
let L = null, pl = null, cam = 0, BOSS = null, projs = [], tFase = 0;
const POOL = [["slime", "cogumelo"], ["slime", "cogumelo", "abelha"], ["slime", "abelha", "espinho"], ["abelha", "espinho", "cogumelo"]];
const TAM = { slime: [34, 30], cogumelo: [38, 42], abelha: [36, 28], espinho: [40, 38] };

function gerarNivel(i) {
  const n = i + 1, R = rng(i * 977 + 13), mundo = Math.floor(i / 5), bk = BOSS_FASE[n] || null, pool = POOL[mundo];
  const Lv = { n, i, mundo, boss: bk, chunks: [], plats: [], inim: [], estrelas: [], cora: [], props: [], cp: null, fim: null, w: 0 };
  const estr = (x, y) => Lv.estrelas.push({ x, y, got: false }), pe = MUNDOS[mundo].estilo;
  if (bk) { Lv.w = W; Lv.chunks.push({ x0: -60, x1: W + 60, top: 290 }); Lv.plats.push({ x: 90, y: 200, w: 90 }, { x: W - 180, y: 200, w: 90 }); estr(135, 172); estr(W - 135, 172); Lv.cp = { x: 60, y: 290, on: true };
    for (const px of [30, 590]) Lv.props.push({ x: px, y: 290, tipo: pe, s: 1 }); }
  else {
    const total = 2300 + n * 90; let x = 360, top = 290; Lv.chunks.push({ x0: -60, x1: 360, top });
    for (const px of [40, 200, 320]) Lv.props.push({ x: px, y: 290, tipo: pe, s: 0.8 + R() * 0.3 });
    while (x < total) {
      const gap = R() < 0.78 ? Math.round(68 + R() * (14 + n * 0.8)) : 0, gx = x;
      if (gap) { const gt = top, gc = gx + gap / 2; if (R() < 0.62) { Lv.plats.push({ x: gc - 48, y: gt - 82, w: 96 }); estr(gc - 24, gt - 112); estr(gc + 24, gt - 112); } else { estr(gc - 30, gt - 90); estr(gc, gt - 112); estr(gc + 30, gt - 90); } }
      x += gap; top = limitar(top + [-40, 0, 0, 40][Math.floor(R() * 4)], 230, 292);
      const len = Math.round(210 + R() * 190), c = { x0: x, x1: x + len, top }; Lv.chunks.push(c);
      for (let k = 0; k < 4; k++) estr(c.x0 + 40 + k * 36, top - 34);
      if (len > 250) { const ne = R() < 0.8 ? 1 + (n > 8 && R() < 0.5 ? 1 : 0) : 0; for (let q = 0; q < ne; q++) { const tipo = pool[Math.floor(R() * pool.length)], ex = c.x0 + 70 + R() * (len - 140), voa = tipo === "abelha", [ew, eh] = TAM[tipo];
        Lv.inim.push({ tipo, x: ex, y: voa ? top - 100 - R() * 30 : top - eh / 2, y0: voa ? top - 100 - R() * 30 : 0, w: ew, h: eh, voa, dir: R() < 0.5 ? -1 : 1, x0: voa ? ex - 90 : c.x0 + 24, x1: voa ? ex + 90 : c.x1 - 24, sem: R() * 6, flash: 0, vel: (tipo === "cogumelo" ? 62 : tipo === "espinho" ? 0 : 48) * Math.min(1.3, 1 + n * 0.015) * CONFIG.dificuldade }); } }
      if (R() < 0.3 && len > 260) { const py = top - 100, px = c.x0 + 60 + R() * (len - 200); Lv.plats.push({ x: px, y: py, w: 90 }); for (let k = 0; k < 3; k++) estr(px + 18 + k * 26, py - 30); if (R() < 0.5) Lv.cora.push({ x: px + 45, y: py - 30, got: false }); }
      for (let k = 0; k < 2; k++) Lv.props.push({ x: c.x0 + 20 + R() * (len - 40), y: top, tipo: pe, s: 0.7 + R() * 0.45 });
      x += len;
    }
    Lv.w = x + 20; const last = Lv.chunks[Lv.chunks.length - 1]; last.x1 = Lv.w + 60; Lv.fim = { x: Lv.w - 90, y: last.top, on: true };
    const mc = Lv.chunks.find((c) => c.x0 > total * 0.5); Lv.cp = { x: mc.x0 + 60, y: mc.top, on: false };
    Lv.cora.push({ x: mc.x0 + 120, y: mc.top - 40, got: false });
  }
  return Lv;
}
const topoEm = (x) => { for (const c of L.chunks) if (x >= c.x0 && x <= c.x1) return c.top; return null; };

function criarBossObj(k) {
  const idx = [5, 10, 15, 20].indexOf(L.n), def = { rei: [120, 96], caranguejo: [130, 84], yeti: [108, 118], sombrio: [112, 112] }[k], hp = BAL.bossVida[idx];
  BOSS = { tipo: k, x: 460, y: k === "sombrio" ? 150 : 290 - def[1] / 2, w: def[0], h: def[1], hp, max: hp, inv: 0, flash: 0, dir: -1, solo: true, vx: 0, vy: 0, estado: "espera", t: 1.4, t2: 2, morto: false };
}
function iniciarPlat(i) {
  L = gerarNivel(i); projs = []; part = []; cam = 0; tFase = 0; BOSS = null; faseAtual = i;
  const c0 = L.chunks[0];
  pl = { x: 70, feet: c0.top, vx: 0, vy: 0, dir: 1, solo: true, hp: S.hpMax, inv: 0.8, sw: 0, cdAt: 0, coy: 0, buf: 0, y: 0, w: 18, h: 48, rx: 70, rf: c0.top };
  pl.y = pl.feet - 24; if (L.boss) criarBossObj(L.boss);
}
function ferirPlayer(d = 1, de = 1) {
  if (pl.inv > 0) return; pl.hp -= d; pl.inv = BAL.inv; pl.vy = -320; pl.vx = -pl.dir * 200 * de; pl.solo = false; sacudir = 7; burst(pl.x, pl.feet - 26, "#ff6a8a", 16, 220, 3);
  if (pl.hp <= 0) morrer();
}
let reviv = false;
async function morrer() {
  if (reviv) return; reviv = true; rodando = false; await esperar(400); await banner("Ops! 💔\nTente de novo!", 1400);
  const c = L.cp && L.cp.on ? L.cp : { x: 70, y: L.chunks[0].top }; pl.x = c.x; pl.feet = c.y; pl.vx = pl.vy = 0; pl.hp = S.hpMax; pl.inv = 1.5; projs = []; cam = Math.max(0, c.x - W * 0.4); reviv = false; comecarLoop();
}
function caiu() {
  pl.hp--; sacudir = 6; if (pl.hp <= 0) return morrer();
  const c = L.cp && L.cp.on ? L.cp : { x: 70, y: L.chunks[0].top }; let rx = c.x, ry = c.y;
  const ult = L.chunks.filter((k) => k.x1 < pl.x && k.x1 > 0).pop(); if (!L.boss && ult && (!c.on || ult.x0 > c.x)) { rx = ult.x1 - 40; ry = ult.top; }
  pl.x = rx; pl.feet = ry; pl.vx = pl.vy = 0; pl.inv = 1.6; burst(pl.x, pl.feet - 20, "#8fd4ff", 16, 200, 3);
}
const caixaPl = () => ({ x: pl.x, y: pl.feet - 24, w: 16, h: 46 });
const bate = (a, b, k = 1) => Math.abs(a.x - b.x) < ((a.w + b.w) / 2) * k && Math.abs(a.y - b.y) < ((a.h + b.h) / 2) * k;

function atualizarPlat(dt) {
  tFase += dt; const p = pl;
  p.inv -= dt; p.cdAt -= dt; p.sw -= dt; p.buf -= dt;
  const mx = Math.abs(ctrl.mx) > 0.2 ? ctrl.mx : 0; if (mx) p.dir = mx > 0 ? 1 : -1;
  const alvo = mx * BAL.vel * CONFIG_VEL(), k = Math.min(1, (p.solo ? 16 : 9) * dt); p.vx += (alvo - p.vx) * k;
  if (ctrl.pulou) { ctrl.pulou = false; p.buf = 0.12; }
  if (p.solo) p.coy = 0.1; else p.coy -= dt;
  if (p.buf > 0 && p.coy > 0) { p.vy = -BAL.pulo; p.buf = 0; p.coy = 0; p.solo = false; burst(p.x, p.feet, "rgba(255,255,255,.8)", 6, 90, 2.4, 0); }
  if (!ctrl.pular && p.vy < -260) p.vy = -260;
  p.vy = Math.min(900, p.vy + (p.vy > 0 ? BAL.gravQueda : BAL.grav) * dt);
  if (ctrl.atacou) { ctrl.atacou = false; if (p.cdAt <= 0) { p.sw = 0.25; p.cdAt = 0.34; golpe(); } }
  p.x += p.vx * dt; const sx = L.arena ? [14, W - 14] : [12, L.w + 40]; p.x = limitar(p.x, sx[0], sx[1]);
  for (const c of L.chunks) if (p.x + 8 > c.x0 && p.x - 8 < c.x1 && p.feet > c.top + 6) { if (p.x < (c.x0 + c.x1) / 2) p.x = c.x0 - 8; else p.x = c.x1 + 8; p.vx = 0; }
  const pf = p.feet; p.feet += p.vy * dt; p.solo = false;
  if (p.vy >= 0) {
    for (const c of L.chunks) if (p.x + 6 > c.x0 && p.x - 6 < c.x1 && pf <= c.top + 8 && p.feet >= c.top) { p.feet = c.top; p.vy = 0; p.solo = true; }
    for (const q of L.plats) if (p.x + 6 > q.x && p.x - 6 < q.x + q.w && pf <= q.y + 4 && p.feet >= q.y) { p.feet = q.y; p.vy = 0; p.solo = true; }
  } else for (const q of L.plats) { /* plataformas só de cima */ }
  if (p.feet > H + 70) caiu();
  p.y = p.feet - 24;
  if (p.solo && Math.abs(p.vx) > 120 && Math.random() < 0.2) burst(p.x - p.dir * 6, p.feet - 1, "rgba(255,255,255,.55)", 1, 40, 3, -50);

  for (const e of L.inim) {
    if (e.morto) continue; e.flash -= dt;
    if (e.tipo === "abelha") { e.x += e.dir * 70 * CONFIG_VEL() * dt; if (e.x < e.x0 || e.x > e.x1) e.dir *= -1; e.y = e.y0 + Math.sin(tFase * 3 + e.sem) * 22; }
    else if (e.vel) { e.x += e.dir * e.vel * dt; if (e.x < e.x0 || e.x > e.x1) e.dir *= -1; }
    if (bate(caixaPl(), e, 0.9)) {
      if (e.tipo !== "espinho" && p.vy > 60 && p.feet < e.y + 6) { matar(e); p.vy = -470; p.solo = false; }
      else if (p.inv <= 0) ferirPlayer(1, e.dir);
    }
  }
  if (BOSS) atualizarBoss(dt);
  for (const b of projs) { b.vy += (b.g || 0) * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (bate(caixaPl(), { x: b.x, y: b.y, w: b.r * 1.6, h: b.r * 1.6 })) { if (p.inv <= 0) ferirPlayer(1); b.fim = true; } if (b.y > H + 40 || b.x < -60 || b.x > L.w + 60 || b.y < -60) b.fim = true; }
  projs = projs.filter((b) => !b.fim);
  for (const s of L.estrelas) if (!s.got && Math.abs(s.x - p.x) < 20 && Math.abs(s.y - (p.feet - 24)) < 30) { s.got = true; S.estrelas++; burst(s.x, s.y, "#ffe27a", 8, 130, 2.4, 0); }
  for (const c of L.cora) if (!c.got && Math.abs(c.x - p.x) < 22 && Math.abs(c.y - (p.feet - 24)) < 30 && p.hp < S.hpMax) { c.got = true; p.hp = Math.min(S.hpMax, p.hp + 1); burst(c.x, c.y, "#ff6b8b", 14, 170, 3); }
  if (L.cp && !L.cp.on && p.x > L.cp.x) { L.cp.on = true; burst(L.cp.x, L.cp.y - 30, "#8fd4ff", 22, 220, 3); aviso("🚩 Checkpoint!"); }
  if (L.fim && L.fim.on && Math.abs(p.x - L.fim.x) < 26 && p.feet >= L.fim.y - 70 && !L.acabou) { L.acabou = true; venceuNivel(); }
  const alvoC = limitar(p.x - W * 0.4 + p.dir * 40, 0, Math.max(0, L.w - W)); cam += (alvoC - cam) * Math.min(1, 6 * dt);
  atualizarParticulas(dt);
}
const CONFIG_VEL = () => Math.min(1.25, CONFIG.dificuldade);
function matar(e) { e.morto = true; burst(e.x, e.y, "#ffe27a", 14, 200, 3); sacudir = 3; L.estrelas.push({ x: e.x, y: e.y - 6, got: false }); }
function golpe() {
  const p = pl, bx = { x: p.x + p.dir * 32, y: p.feet - 26, w: 70, h: 62 };
  for (const e of L.inim) if (!e.morto && bate(bx, e)) matar(e);
  projs = projs.filter((b) => { if (bate(bx, { x: b.x, y: b.y, w: b.r * 2, h: b.r * 2 })) { burst(b.x, b.y, "#fff", 6, 120, 2); return false; } return true; });
  if (BOSS && !BOSS.morto && bate(bx, BOSS, 0.9)) acertarBoss();
}
function acertarBoss() {
  if (BOSS.inv > 0) return; BOSS.hp--; BOSS.inv = 0.9; BOSS.flash = 0.12; sacudir = 8; burst(BOSS.x, BOSS.y, "#ffd36b", 20, 260, 4);
  if (BOSS.hp <= 0) { BOSS.morto = true; sacudir = 16; burst(BOSS.x, BOSS.y, "#ff9ad0", 80, 360, 5); burst(BOSS.x, BOSS.y, "#ffe27a", 60, 300, 4); projs = []; L.inim = []; L.fim = { x: W - 80, y: 290, on: true }; L.fimSurgiu = tFase; aviso("🏁 Chefão derrotado! Vá até a bandeira"); }
}
function atualizarBoss(dt) {
  const b = BOSS, p = pl; if (b.morto) return; b.inv -= dt; b.flash -= dt; b.t -= dt; b.t2 -= dt; b.dir = p.x < b.x ? -1 : 1;
  const raiva = b.hp <= b.max / 2 ? 0.8 : 1, d = Math.max(0.8, CONFIG.dificuldade);
  if (b.tipo === "rei") {
    b.vy += BAL.grav * dt; b.y += b.vy * dt; b.x = limitar(b.x + b.vx * dt, 70, W - 70); const fl = 290 - b.h / 2;
    if (b.y >= fl) { b.y = fl; if (!b.solo) { b.solo = true; b.vx = 0; sacudir = 6; burst(b.x, 290, "#9bf27a", 18, 200, 3); if (L.inim.filter((e) => !e.morto).length < 2) L.inim.push({ tipo: "slime", x: b.x + (b.dir > 0 ? -60 : 60), y: 275, w: 34, h: 30, voa: false, dir: -b.dir, x0: 30, x1: W - 30, sem: 0, flash: 0, vel: 70 }); } b.vy = 0; } else b.solo = false;
    if (b.solo && b.t <= 0) { b.vy = -600; b.vx = (p.x - b.x) * 0.9; b.t = 1.5 * raiva / d; }
  } else if (b.tipo === "caranguejo") {
    b.x += b.dir2 === undefined ? 0 : 0; b.sx = b.sx || 1; b.x += b.sx * 90 / raiva * 0.9 * dt; if (b.x < 150) b.sx = 1; if (b.x > W - 100) b.sx = -1;
    if (b.t2 <= 0) { b.t2 = 2 * raiva / d; for (const q of [-1, 1]) projs.push({ x: b.x, y: b.y - 30, vx: (p.x - b.x) * 0.5 + q * 50, vy: -330, g: 700, r: 10, cor: "#8fd4ff" }); }
  } else if (b.tipo === "yeti") {
    if (b.estado === "espera") { b.x += (W - 130 - b.x) * 2 * dt; if (b.t2 <= 0) { b.t2 = 1.9 * raiva / d; projs.push({ x: b.x - 40, y: b.y - 20, vx: -(150 + Math.random() * 60), vy: -250, g: 600, r: 11, cor: "#ffffff" }); } if (b.t <= 0) { b.estado = "recua"; b.t = 0.6; } }
    else if (b.estado === "recua") { b.y -= 0; if (b.t <= 0) { b.estado = "carga"; b.vx = (p.x < b.x ? -1 : 1) * 330; b.t = 2.2; } }
    else if (b.estado === "carga") { b.x += b.vx * dt; if (b.x < 80 || b.x > W - 80) { b.x = limitar(b.x, 80, W - 80); b.vx = 0; b.estado = "tonto"; b.t = 1.4; sacudir = 8; } }
    else if (b.estado === "tonto" && b.t <= 0) { b.estado = "espera"; b.t = 3.2; }
  } else {
    b.x = W / 2 + Math.sin(tFase * 0.7) * 190; b.y = 150 + Math.sin(tFase * 1.3) * 34;
    if (b.t2 <= 0) { b.t2 = 2.2 * raiva / d; const k = 8, off = Math.random() * 6; for (let q = 0; q < k; q++) { const a = off + (q * 6.283) / k; projs.push({ x: b.x, y: b.y, vx: Math.cos(a) * 125, vy: Math.sin(a) * 125, r: 8, cor: "#ff5a9a" }); } }
    if (b.t <= 0) { b.t = 6 / d; if (L.inim.filter((e) => !e.morto).length < 2) for (const s of [-1, 1]) L.inim.push({ tipo: "abelha", x: b.x + s * 40, y: b.y, y0: b.y + 40, w: 36, h: 28, voa: true, dir: s, x0: 40, x1: W - 40, sem: 0, flash: 0, vel: 1 }); }
  }
  const c = { x: pl.x, y: pl.feet - 24, w: 16, h: 46 };
  if (bate(c, b, 0.85)) { if (pl.vy > 60 && pl.feet < b.y - b.h / 2 + 22 && b.tipo !== "sombrio") { acertarBoss(); pl.vy = -520; pl.solo = false; } else if (b.tipo === "sombrio" && pl.vy > 60 && pl.feet < b.y) { acertarBoss(); pl.vy = -520; } else if (pl.inv <= 0) ferirPlayer(1, b.dir); }
}

function desenharProp(p) {
  ctx.save(); ctx.translate(p.x, p.y); ctx.scale(p.s, p.s);
  if (p.tipo === "arvore") { ctx.fillStyle = "#8a5a2b"; ctx.fillRect(-4, -26, 8, 28); const g = ctx.createRadialGradient(-8, -52, 4, 0, -42, 34); g.addColorStop(0, "#9af572"); g.addColorStop(1, "#2f9244"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -44, 22, 0, 7); ctx.arc(-15, -32, 15, 0, 7); ctx.arc(15, -32, 15, 0, 7); ctx.fill(); ctx.fillStyle = "#ff8aa8"; for (const [x, y] of [[-8, -46], [10, -38], [2, -54]]) { ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); } }
  else if (p.tipo === "palmeira") { ctx.strokeStyle = "#b07a3c"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 2); ctx.quadraticCurveTo(10, -30, 4, -58); ctx.stroke(); for (let l = 0; l < 6; l++) { ctx.save(); ctx.translate(4, -58); ctx.rotate(-2.4 + l * 0.9 + Math.sin(tFase * 2 + l) * 0.06); ctx.fillStyle = l % 2 ? "#3fbf5a" : "#58d672"; ctx.beginPath(); ctx.ellipse(16, 0, 22, 6, 0, 0, 7); ctx.fill(); ctx.restore(); } elip(8, -52, 4, 4, "#8a5a2b", 0); }
  else if (p.tipo === "pinheiro") { for (let l = 0; l < 3; l++) { ctx.fillStyle = l % 2 ? "#2f7a58" : "#3f9a6a"; ctx.beginPath(); ctx.moveTo(0, -64 + l * 16); ctx.lineTo(20 + l * 4, -28 + l * 16); ctx.lineTo(-20 - l * 4, -28 + l * 16); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(0, -64 + l * 16); ctx.lineTo(8, -52 + l * 16); ctx.lineTo(-8, -52 + l * 16); ctx.fill(); } ctx.fillStyle = "#6a4a2a"; ctx.fillRect(-3, -2, 6, 8); }
  else { ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.beginPath(); ctx.arc(0, -14, 15, 0, 7); ctx.arc(16, -10, 11, 0, 7); ctx.arc(-16, -9, 10, 0, 7); ctx.fill(); coracao(0, -38 + Math.sin(tFase * 2 + p.x) * 3, 7, "#ff9ac8", "#e0509a"); }
  ctx.restore();
}
function bandeira(x, y, cor, grande, t) {
  const h = grande ? 76 : 54; sombra(x, y, 14); traco(x, y, x, y - h, 4, "#e8e8f0"); elip(x, y - h, 4, 4, "#ffd36b", 1.2);
  ctx.fillStyle = lgh(x, x + 36, cor[0], cor[1]); ctx.strokeStyle = RIM; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 2, y - h + 2); for (let k = 0; k <= 10; k++) ctx.lineTo(x + 2 + k * 3.6, y - h + 2 + Math.sin(t * 5 + k * 0.7) * 3); for (let k = 10; k >= 0; k--) ctx.lineTo(x + 2 + k * 3.6, y - h + 26 + Math.sin(t * 5 + k * 0.7) * 3); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (grande) { coracao(x + 20, y - h + 14, 7, "#fff", "#ffd0e0"); brilho(x, y - h * 0.5, 60, "#ff9ac8", 0.35 + Math.sin(t * 3) * 0.1); }
}
function plataforma(q, m, w) {
  sombra(q.x + q.w / 2, q.y + 30, q.w * 0.5, 0.12); ctx.fillStyle = lgv(q.y, q.y + 18, m.terra[0], m.terra[1]); rr(q.x, q.y, q.w, 18, 7); ctx.fill(); ctx.strokeStyle = RIM; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = m.topo; rr(q.x - 2, q.y - 3, q.w + 4, 10, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.35)"; rr(q.x + 6, q.y - 1, q.w - 12, 2.6, 1.3); ctx.fill();
}
function desenharNivel() {
  const m = MUNDOS[L.mundo], t = tFase, w = desenharFundo(L.mundo, cam, t, DT);
  particulasAmbiente(w, t, DT, cam);
  if (m.agua) { ctx.fillStyle = lgv(H - 50, H, m.agua[0], m.agua[1]); ctx.beginPath(); ctx.moveTo(0, H); for (let px = 0; px <= W; px += 16) ctx.lineTo(px, H - 40 + Math.sin(px * 0.05 + t * 2) * 4); ctx.lineTo(W, H); ctx.fill(); }
  ctx.save(); if (sacudir > 0.2) ctx.translate(rnd(-1, 1) * sacudir, rnd(-1, 1) * sacudir); ctx.translate(-Math.round(cam), 0);
  const x0 = cam - 60, x1 = cam + W + 60;
  for (const p of L.props) if (p.x > x0 && p.x < x1) desenharProp(p);
  for (const c of L.chunks) {
    if (c.x1 < x0 || c.x0 > x1) continue; const ww = c.x1 - c.x0;
    ctx.fillStyle = w.terra; ctx.fillRect(c.x0, c.top, ww, H - c.top + 10); const sh = ctx.createLinearGradient(0, c.top, 0, c.top + 40); sh.addColorStop(0, "rgba(0,0,0,.28)"); sh.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = sh; ctx.fillRect(c.x0, c.top, ww, 40);
    for (const ex of [c.x0, c.x1 - 8]) { ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(ex, c.top, 8, H - c.top + 10); }
    ctx.fillStyle = m.topo; ctx.beginPath(); ctx.moveTo(c.x0 - 3, c.top + 8); for (let px = c.x0; px <= c.x1; px += 14) ctx.lineTo(px, c.top - 4 + Math.sin(px * 0.31) * 2); ctx.lineTo(c.x1 + 3, c.top + 8); for (let px = c.x1; px >= c.x0; px -= 14) ctx.lineTo(px, c.top + 8 + (Math.sin(px * 0.45) + 1) * 3); ctx.fill(); ctx.strokeStyle = RIM; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(c.x0 + 2, c.top - 3, ww - 4, 2.4);
  }
  for (const q of L.plats) if (q.x + q.w > x0 && q.x < x1) plataforma(q, m, w);
  for (const s of L.estrelas) if (!s.got && s.x > x0 && s.x < x1) { brilho(s.x, s.y, 20, "#ffe27a", 0.45); estrela(s.x, s.y + Math.sin(t * 4 + s.x) * 2, 9, "#ffd34a", Math.sin(t * 2 + s.x) * 0.2); }
  for (const c of L.cora) if (!c.got) { brilho(c.x, c.y, 26, "#ff6b8b", 0.5); coracao(c.x, c.y + Math.sin(t * 4) * 3, 10 + Math.sin(t * 6) * 1.2); }
  if (L.cp) bandeira(L.cp.x, L.cp.y, L.cp.on ? ["#5ad0ff", "#2a7ae0"] : ["#9aa6c0", "#6a7690"], false, t);
  if (L.fim && L.fim.on) bandeira(L.fim.x, L.fim.y, ["#ff6b8b", "#d6254a"], true, t);
  for (const e of L.inim) if (!e.morto && e.x > x0 - 50 && e.x < x1 + 50) desenharInimigo(e, t, L.mundo);
  if (BOSS && !BOSS.morto) desenharBoss(BOSS, t);
  if (!(pl.inv > 0 && Math.floor(t * 18) % 2)) desenharHeroi(pl, t);
  for (const b of projs) { brilho(b.x, b.y, b.r * 3, b.cor, 0.5); bola(b.x, b.y, b.r, b.r, "#fff", b.cor, 1.6); }
  desenharParticulas(); ctx.restore();
  if (pl.inv > BAL.inv - 0.15) { ctx.fillStyle = "rgba(255,40,80,.2)"; ctx.fillRect(0, 0, W, H); }
  if (BOSS && !BOSS.morto) { ctx.fillStyle = "rgba(30,14,50,.8)"; rr(W / 2 - 142, H - 26, 284, 16, 8); ctx.fill(); ctx.fillStyle = lgh(W / 2 - 138, W / 2 + 138, "#ff6b8b", "#d6254a"); rr(W / 2 - 138, H - 22, 276 * Math.max(0, BOSS.hp / BOSS.max), 8, 4); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = "800 11px Nunito"; ctx.textAlign = "center"; ctx.fillText(NOMES_BOSS[BOSS.tipo], W / 2, H - 31); }
  acabamento();
}

/* =====================================================
   🌴 7) MINIGAMES ESTILO CRASH BANDICOOT (corrida em 3D)
   ===================================================== */
let R = null;
const HOR = 118, ZP = 70, DMAX = 1000;
const TEMAS = {
  selva:  { ceu: ["#79d4ff", "#e2f8c8"], grama: ["#5fc44c", "#48a83a"], estrada: ["#ecd08e", "#d8b274"], longe: "#6fbf8a", lava: false },
  deserto:{ ceu: ["#ffb061", "#ffeab4"], grama: ["#f4ca74", "#eab85a"], estrada: ["#d6955e", "#c48450"], longe: "#e0a06a", lava: false },
  vulcao: { ceu: ["#2a0a22", "#e8642a"], grama: ["#3e1c1c", "#2e1212"], estrada: ["#78423e", "#66332f"], longe: "#4a1a1a", lava: true },
  neve:   { ceu: ["#9ec6f2", "#f0f7ff"], grama: ["#ffffff", "#e2eefb"], estrada: ["#cfe3f6", "#b9d3ee"], longe: "#c4d8f2", lava: false }
};
function criarRunner(idx) {
  const tema = MG[idx], r = rng(idx * 313 + 5), comp = 2800, obst = [];
  let z = 420;
  while (z < comp - 260) {
    const p = r(), lane = Math.floor(r() * 3), out = (lane + 1 + Math.floor(r() * 2)) % 3;
    if (p < 0.28) obst.push({ z, lane, tipo: r() < 0.5 ? "tronco" : "tnt" }), [0, 1, 2].filter((l) => l !== lane).forEach((l, k) => k === 0 && [0, 1, 2, 3].forEach((q) => obst.push({ z: z - 40 + q * 36, lane: out, tipo: "fruta" })));
    else if (p < 0.48) { obst.push({ z, lane, tipo: "buraco" }); if (r() < 0.5) obst.push({ z, lane: (lane + 1) % 3, tipo: "buraco" }); }
    else if (p < 0.7) { obst.push({ z, lane, tipo: "caixa" }); if (r() < 0.5) obst.push({ z, lane: (lane + 2) % 3, tipo: "caixa" }); [0, 1, 2].forEach((q) => obst.push({ z: z - 90 + q * 40, lane: out, tipo: "fruta" })); }
    else [0, 1, 2, 3, 4].forEach((q) => obst.push({ z: z - 80 + q * 38, lane, tipo: "fruta" }));
    z += 170 + r() * 80;
  }
  R = { idx, tema: TEMAS[tema.tema], nome: tema.nome, tn: tema.tema, pedra: tema.pedra, t: 0, z: 0, speed: 350, alvo: 1, lx: 1, y: 0, vy: 0, spin: 0, cdSpin: 0, vidas: 3, inv: 0, frutas: 0, obst, comp, fim: false, gap: 3, latch: false, tropeco: 0, dec: Array.from({ length: 60 }, () => r()) };
  part = [];
}
function atualizarRunner(dt) {
  const s = R; s.t += dt; s.inv -= dt; s.cdSpin -= dt; s.spin -= dt; s.tropeco -= dt;
  s.speed = (350 + (s.z / s.comp) * 190) * (s.tropeco > 0 ? 0.6 : 1) * Math.min(1.2, CONFIG.dificuldade);
  s.z += s.speed * dt;
  const mx = ctrl.mx; if (Math.abs(mx) > 0.55 && !s.latch) { s.alvo = limitar(s.alvo + (mx > 0 ? 1 : -1), 0, 2); s.latch = true; } if (Math.abs(mx) < 0.3) s.latch = false;
  s.lx += (s.alvo - s.lx) * Math.min(1, 13 * dt);
  if (ctrl.pulou) { ctrl.pulou = false; if (s.y <= 0.5) { s.vy = 520; burst(W / 2 + (s.lx - 1) * 110, 330, "rgba(255,255,255,.7)", 6, 80, 2.4, 0); } }
  if (s.y > 0 || s.vy > 0) { s.vy -= 1650 * dt; s.y = Math.max(0, s.y + s.vy * dt); if (s.y === 0 && s.vy < 0) s.vy = 0; }
  if (ctrl.atacou) { ctrl.atacou = false; if (s.cdSpin <= 0) { s.spin = 0.4; s.cdSpin = 0.55; } }
  if (s.pedra) { s.gap = Math.min(3, s.gap + 0.12 * dt); }
  for (const o of s.obst) {
    if (o.feito) continue; const d = o.z - s.z; if (d > ZP + 26) continue; if (d < ZP - 30) { o.feito = true; continue; }
    if (Math.abs(s.lx - o.lane) > 0.55) continue;
    const px = W / 2 + (s.lx - 1) * 110, py = 318;
    if (o.tipo === "fruta") { o.feito = true; s.frutas++; burst(px, py - 30, "#ffb347", 8, 140, 2.6, 200); }
    else if (o.tipo === "caixa") { o.feito = true; s.frutas += 3; burst(px, py - 20, "#e8b060", 22, 240, 3.4); sacudir = 3; }
    else if (o.tipo === "tronco" && s.spin > 0) { o.feito = true; burst(px, py - 14, "#a8743a", 16, 220, 3); }
    else if ((o.tipo === "tronco" || o.tipo === "tnt") && s.y < 36 || o.tipo === "buraco" && s.y < 14) { o.feito = true; if (s.inv <= 0) bater(); }
  }
  atualizarParticulas(dt);
  if (!s.fim && (s.z >= s.comp || s.vidas <= 0 || (s.pedra && s.gap <= 0))) { s.fim = true; fimRunner(s.z >= s.comp); }
}
function bater() { R.vidas--; R.inv = 1.4; R.tropeco = 0.8; sacudir = 9; if (R.pedra) R.gap -= 1; burst(W / 2 + (R.lx - 1) * 110, 300, "#ff6b8b", 18, 240, 3); }

const pj = (d) => { const sc = 1 / (1 + d / 170); return { sc, y: HOR + (H + 40 - HOR) * sc }; };
const hwAt = (sc) => 34 + 214 * sc;
const laneX = (lane, sc) => W / 2 + (lane - 1) * hwAt(sc) * 0.62;
function spriteMG(o, sc, x, y, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sc * 1.15, sc * 1.15);
  if (o.tipo === "fruta") { brilho(0, -16, 26, "#ffb347", 0.5); bola(0, -14 + Math.sin(t * 6 + o.z) * 2, 9, 10, "#ffcf6a", "#e0501c", 1.6); ctx.fillStyle = "#3fbf5a"; ctx.beginPath(); ctx.ellipse(4, -27, 6, 3, -0.6, 0, 7); ctx.fill(); }
  else if (o.tipo === "caixa") { ctx.fillStyle = lgh(-22, 22, "#f2c27a", "#c98a3a"); rr(-22, -44, 44, 44, 5); ctx.fill(); ctx.strokeStyle = "#6a4018"; ctx.lineWidth = 3; ctx.stroke(); traco(-22, -44, 22, 0, 3, "#8a5a24"); traco(22, -44, -22, 0, 3, "#8a5a24"); estrela(0, -22, 9, "#ffe27a"); }
  else if (o.tipo === "tronco") { ctx.fillStyle = lgv(-26, 0, "#c48a4a", "#7a4a22"); rr(-46, -26, 92, 26, 12); ctx.fill(); ctx.strokeStyle = "#4a2810"; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = "#e8c088"; ctx.beginPath(); ctx.ellipse(-44, -13, 7, 12, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  else if (o.tipo === "tnt") { ctx.fillStyle = lgh(-22, 22, "#ff6a5a", "#b8281f"); rr(-22, -42, 44, 42, 5); ctx.fill(); ctx.strokeStyle = "#5a0f0a"; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = "#fff"; ctx.font = "800 15px Nunito"; ctx.textAlign = "center"; ctx.fillText("TNT", 0, -16); brilho(0, -46, 14, "#ffe08a", 0.6); }
  else if (o.tipo === "buraco") { ctx.fillStyle = R.tema.lava ? "#ff6a1a" : "#1a1030"; ctx.beginPath(); ctx.ellipse(0, -4, 56, 12, 0, 0, 7); ctx.fill(); ctx.strokeStyle = RIM; ctx.lineWidth = 3; ctx.stroke(); if (R.tema.lava) brilho(0, -6, 64, "#ff8a2a", 0.6); }
  ctx.restore();
}
function heroiCostas(x, y, sc, t, s) {
  ctx.save(); ctx.translate(x, y - s.y * 0.55); ctx.scale(sc * 1.35, sc * 1.35); sombra(0, s.y * 0.55 + 2, 24, 0.3);
  const c = Math.sin(t * 20) * 8, pul = s.y > 2, spin = s.spin > 0;
  if (spin) { ctx.rotate(Math.sin(t * 40) * 0.1); ctx.scale(Math.cos(t * 38) * 0.7 + 0.3, 1); }
  ctx.fillStyle = lgv(-52, 0, "#c9a8ff", "#7b52d8"); ctx.strokeStyle = RIM; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-14, -46); ctx.quadraticCurveTo(-20, -20, -16 + c * 0.2, 0); ctx.lineTo(16 + c * 0.2, 0); ctx.quadraticCurveTo(20, -20, 14, -46); ctx.closePath(); ctx.fill(); ctx.stroke(); estrela(0, -26, 6, "#ffd36b");
  traco(-5, -14, -6 + (pul ? 0 : c), 0 - (pul ? 4 : 0), 6, "#3a3fa8"); traco(5, -14, 6 - (pul ? 0 : c), 0 - (pul ? 2 : 0), 6, "#4a52c8"); elip(-6 + (pul ? 0 : c), 2, 6.5, 3.6, "#d8dcff", 1.5); elip(6 - (pul ? 0 : c), 2, 6.5, 3.6, "#f4f6ff", 1.5);
  traco(-12, -52, 14, -22, 3, "#a8742e");
  for (const k of [-1, 1]) { let bx = k * 8, by = -50; for (let j = 0; j < 5; j++) { by += 4.6; bx += k * Math.sin(t * 8 + j) * 1.4; elip(bx, by, 3.2 - j * 0.2, 3.4 - j * 0.2, "#14101e", 0); } elip(bx, by + 3, 2.4, 2.4, "#ff8ad4", 1); }
  elip(0, -58, 12, 12.4, "#17112a", 1.8); traco(-9, -62, 9, -62, 2.6, "#ff8ad4"); ctx.save(); ctx.translate(0, -63); estrelaPath(4); ctx.fillStyle = "#ffd36b"; ctx.fill(); ctx.restore();
  if (spin) { ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = "rgba(190,230,255,.8)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, -28, 46, 14, 0, 0, 7); ctx.stroke(); ctx.globalCompositeOperation = "source-over"; }
  ctx.restore();
}
function desenharRunner() {
  const s = R, t = s.t, T = s.tema;
  ctx.save(); if (sacudir > 0.2) ctx.translate(rnd(-1, 1) * sacudir, rnd(-1, 1) * sacudir);
  ctx.fillStyle = lgv(0, HOR + 20, T.ceu[0], T.ceu[1]); ctx.fillRect(-10, -10, W + 20, HOR + 40);
  const sg = ctx.createRadialGradient(W * 0.72, 70, 4, W * 0.72, 70, 130); sg.addColorStop(0, "rgba(255,250,210,.95)"); sg.addColorStop(1, "rgba(255,250,210,0)"); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, HOR + 20);
  ctx.fillStyle = T.longe; ctx.beginPath(); ctx.moveTo(-10, HOR + 4); for (let px = -10; px <= W + 10; px += 10) ctx.lineTo(px, HOR - 28 - Math.sin(px * 0.017 + s.idx) * 22 - Math.sin(px * 0.05) * 8); ctx.lineTo(W + 10, HOR + 4); ctx.fill();
  if (T.lava) brilho(W * 0.5, HOR - 10, 220, "#ff6a1a", 0.35);
  for (let d = DMAX, k = 0; d > 0; d -= 22, k++) {
    const a = pj(d), b = pj(d - 22), par = Math.floor((s.z + d) / 90) % 2;
    ctx.fillStyle = par ? T.grama[0] : T.grama[1]; ctx.fillRect(-10, b.y - 0.5, W + 20, a.y - b.y + 1.5);
    const hwa = hwAt(a.sc), hwb = hwAt(b.sc); ctx.fillStyle = par ? T.estrada[0] : T.estrada[1]; ctx.beginPath(); ctx.moveTo(W / 2 - hwa, a.y); ctx.lineTo(W / 2 + hwa, a.y); ctx.lineTo(W / 2 + hwb, b.y); ctx.lineTo(W / 2 - hwb, b.y); ctx.fill();
    ctx.fillStyle = par ? "#fff" : "#ff6a6a"; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(W / 2 + sd * hwa, a.y); ctx.lineTo(W / 2 + sd * (hwa + 14 * a.sc), a.y); ctx.lineTo(W / 2 + sd * (hwb + 14 * b.sc), b.y); ctx.lineTo(W / 2 + sd * hwb, b.y); ctx.fill(); }
  }
  const fog = ctx.createLinearGradient(0, HOR, 0, HOR + 70); fog.addColorStop(0, T.ceu[1]); fog.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = fog; ctx.globalAlpha = 0.7; ctx.fillRect(0, HOR - 4, W, 74); ctx.globalAlpha = 1;
  const itens = [];
  for (let k = Math.floor(s.z / 150); k < Math.floor((s.z + DMAX) / 150) + 1; k++) { const d = k * 150 - s.z; if (d < 4 || d > DMAX) continue; for (const sd of [-1, 1]) itens.push({ d, deco: true, sd, k, v: s.dec[(k * 2 + (sd > 0 ? 1 : 0)) % 60] }); }
  for (const o of s.obst) if (!o.feito) { const d = o.z - s.z; if (d > 0 && d < DMAX) itens.push({ d, o }); }
  itens.push({ d: ZP, heroi: true }); itens.sort((a, b) => b.d - a.d);
  for (const it of itens) {
    const { sc, y } = pj(it.d);
    if (it.heroi) { heroiCostas(W / 2 + (s.lx - 1) * hwAt(sc) * 0.62, y, sc, t, s); continue; }
    if (it.deco) { const x = W / 2 + it.sd * (hwAt(sc) + 70 * sc + it.v * 60 * sc); ctx.save(); ctx.translate(x, y); ctx.scale(sc * 1.5, sc * 1.5); const tn = s.tn;
      if (tn === "selva") { ctx.fillStyle = "#7a4a22"; ctx.fillRect(-4, -60, 8, 60); for (let l = 0; l < 6; l++) { ctx.save(); ctx.translate(0, -60); ctx.rotate(-2.6 + l * 1.0); ctx.fillStyle = l % 2 ? "#2f9a4a" : "#46c062"; ctx.beginPath(); ctx.ellipse(20, 0, 26, 7, 0, 0, 7); ctx.fill(); ctx.restore(); } }
      else if (tn === "deserto") { ctx.fillStyle = lgh(-8, 8, "#5fc26a", "#2f8a44"); rr(-8, -56, 16, 56, 8); ctx.fill(); rr(-24, -38, 10, 26, 5); ctx.fill(); rr(14, -44, 10, 28, 5); ctx.fill(); }
      else if (tn === "vulcao") { ctx.fillStyle = "#2a1414"; ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-6, -72); ctx.lineTo(8, -50); ctx.lineTo(22, 0); ctx.fill(); brilho(0, -40, 40, "#ff7a2a", 0.4); }
      else { for (let l = 0; l < 3; l++) { ctx.fillStyle = l % 2 ? "#2f7a58" : "#3f9a6a"; ctx.beginPath(); ctx.moveTo(0, -78 + l * 18); ctx.lineTo(22 + l * 5, -34 + l * 18); ctx.lineTo(-22 - l * 5, -34 + l * 18); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(0, -78 + l * 18); ctx.lineTo(9, -64 + l * 18); ctx.lineTo(-9, -64 + l * 18); ctx.fill(); } }
      ctx.restore(); continue; }
    spriteMG(it.o, sc, laneX(it.o.lane, sc), y, t);
  }
  desenharParticulas();
  if (s.pedra) { const r = 78 + (3 - s.gap) * 34, cy = H + 74 - (3 - s.gap) * 10, g = ctx.createRadialGradient(W / 2 - r * 0.3, cy - r * 0.4, 8, W / 2, cy, r); g.addColorStop(0, "#c9b8a0"); g.addColorStop(1, "#5a4a3a"); ctx.fillStyle = g; ctx.strokeStyle = "rgba(20,10,10,.6)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(W / 2, cy, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.save(); ctx.translate(W / 2, cy); ctx.rotate(t * 5); ctx.strokeStyle = "rgba(40,25,15,.55)"; ctx.lineWidth = 4; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(k * 1.7) * r * 0.9, Math.sin(k * 1.7) * r * 0.9); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
  ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 2; for (let k = 0; k < 8; k++) { const a = k * 0.8 + s.t, rr0 = 120 + ((s.t * 400 + k * 60) % 200); ctx.beginPath(); ctx.moveTo(W / 2 + Math.cos(a) * rr0, HOR + 60 + Math.sin(a) * rr0 * 0.4); ctx.lineTo(W / 2 + Math.cos(a) * (rr0 + 40), HOR + 60 + Math.sin(a) * (rr0 + 40) * 0.4); ctx.stroke(); } ctx.globalCompositeOperation = "source-over";
  if (s.inv > 1.2) { ctx.fillStyle = "rgba(255,40,80,.2)"; ctx.fillRect(0, 0, W, H); }
  ctx.fillStyle = "rgba(30,14,50,.75)"; rr(W / 2 - 120, 8, 240, 14, 7); ctx.fill(); ctx.fillStyle = lgh(W / 2 - 116, W / 2 + 116, "#8fd4ff", "#ff9ad0"); rr(W / 2 - 116, 11, 232 * Math.min(1, s.z / s.comp), 8, 4); ctx.fill();
  if (s.pedra) { ctx.fillStyle = "#fff"; ctx.font = "800 11px Nunito"; ctx.textAlign = "center"; ctx.fillText("🪨 A pedra está " + (s.gap < 1.5 ? "PERTO!" : "atrás de você"), W / 2, 38); }
  acabamento();
}

/* =====================================================
   🧭 8) FLUXO, HUD, PERGUNTAS E CONTROLES
   ===================================================== */
const memo = {};
const setTxt = (id, v) => { if (memo[id] !== v) { memo[id] = v; $(id).textContent = v; } };
let avisoT = 0;
function aviso(txt) { const el = $("aviso"); el.textContent = txt; el.classList.add("mostrar"); clearTimeout(avisoT); avisoT = setTimeout(() => el.classList.remove("mostrar"), 1900); }
function hud() {
  if (modo === "runner") { setTxt("h-vida", "❤️".repeat(Math.max(0, R.vidas)) + "🖤".repeat(Math.max(0, 3 - R.vidas))); setTxt("h-fase", "🍎 " + R.frutas); setTxt("h-estrelas", R.nome); return; }
  let v = ""; for (let i = 0; i < S.hpMax; i++) v += i < pl.hp ? "❤️" : "🖤";
  setTxt("h-vida", v); setTxt("h-fase", `Fase ${L.n}/${TOTAL}`); setTxt("h-estrelas", `⭐ ${S.estrelas}`);
}
function loop(t) {
  if (!rodando) return;
  DT = Math.min(0.033, (t - ultimo) / 1000); ultimo = t;
  if (modo === "plat") { atualizarPlat(DT); if (!rodando) return; desenharNivel(); } else { atualizarRunner(DT); if (!rodando) return; desenharRunner(); }
  hud(); raf = requestAnimationFrame(loop);
}
function comecarLoop() { rodando = true; ultimo = performance.now(); raf = requestAnimationFrame(loop); }
function zerar() { ctrl.pular = ctrl.pulou = ctrl.atacar = ctrl.atacou = false; }

async function iniciarNivel(i, dica = "") {
  cancelAnimationFrame(raf); rodando = false; modo = "plat"; zerar(); iniciarPlat(i); trocarTela("tela-jogo"); hud(); desenharNivel();
  const f = FASES[i], boss = BOSS_FASE[i + 1];
  await banner(`${dica ? dica + "\n\n" : ""}Fase ${i + 1} · ${MUNDOS[Math.floor(i / 5)].nome}\n${f.nome}${boss ? "\n⚠️ CHEFÃO ⚠️" : ""}`, dica ? 2800 : 2000);
  comecarLoop();
}
async function venceuNivel() {
  rodando = false; await esperar(300); await banner(`Fase ${L.n} vencida! 🎉`, 1300);
  qi = 0; trocarTela("tela-bilhete"); $("coracao").hidden = false; $("bilhete").hidden = true;
}
async function iniciarRunner(idx) {
  cancelAnimationFrame(raf); rodando = false; modo = "runner"; zerar(); ctrl.mx = 0; criarRunner(idx); trocarTela("tela-jogo"); hud(); desenharRunner();
  await banner(`🎁 BÔNUS!\n${MG[idx].nome}\nArraste ◀ ▶ para trocar de pista\nPule os obstáculos e junte frutas!`, 3600); comecarLoop();
}
async function fimRunner(win) {
  rodando = false; const fr = R.frutas, ganhou = fr >= BAL.frutasParaBonus && S.hpMax < BAL.vidaMax; S.frutas += fr; if (ganhou) S.hpMax++; S.mg[R.idx] = true; salvar(); await esperar(500);
  await banner(`${win ? "Chegou ao fim! 🏁" : "Quase! 😅"}\n🍎 ${fr} frutas${ganhou ? "\n+1 ❤️ de vida máxima!" : fr >= BAL.frutasParaBonus ? "" : "\n(" + BAL.frutasParaBonus + " frutas dão +1 ❤️)"}`, 2800);
  iniciarNivel(S.prog);
}

/* ---------- coração e perguntas ---------- */
let qi = 0;
function abrirBilhete() {
  const F = FASES[faseAtual], q = F.perguntas[qi], multi = F.perguntas.length > 1, nn = String(faseAtual + 1).padStart(2, "0");
  $("coracao").hidden = true; $("bilhete").hidden = false; $("prog-q").textContent = `Fase ${faseAtual + 1} · pergunta ${qi + 1} de ${F.perguntas.length}`;
  $("pergunta").textContent = q.pergunta; $("feedback").textContent = ""; $("feedback").className = "feedback";
  mostrarFoto("foto-box", "foto", q.foto || `fase${nn}.jpg`);
  const box = $("opcoes"); box.innerHTML = ""; $("texto-box").hidden = !q.texto;
  if (q.texto) { $("resp-texto").value = ""; setTimeout(() => $("resp-texto").focus(), 50); return; }
  (q.embaralhar ? embaralhar(q.opcoes) : q.opcoes).forEach((o) => { const b = document.createElement("button"); b.className = "opcao"; b.textContent = o.t; b.addEventListener("click", () => resolver(b, o.ok, o.msg)); box.appendChild(b); });
}
async function resolver(btn, ok, msg) {
  const F = FASES[faseAtual], fb = $("feedback");
  document.querySelectorAll(".opcao").forEach((b) => (b.disabled = true)); $("resp-ok").disabled = true;
  if (btn) btn.classList.add(ok ? "certa" : "errada");
  fb.textContent = msg || (ok ? "Certo! 💘" : "Ops! 💔 Tente de novo"); fb.classList.add(ok ? "ok" : "erro");
  await esperar(ok ? 1500 : 2200); $("resp-ok").disabled = false;
  if (ok) { qi++; return qi >= F.perguntas.length ? concluirFase() : abrirBilhete(); }
  const m = CONFIG.modoErro;
  if (m === "tentar") return abrirBilhete();
  if (m === "reiniciar" && F.perguntas.length > 1) { qi = 0; await banner("Errou! 💔\nVolta pro começo das perguntas desta fase", 2200); return abrirBilhete(); }
  if (m === "refazer") { await banner("Errou! 💔\nRefaça a fase para tentar de novo", 2200); return iniciarNivel(faseAtual); }
  abrirBilhete();
}
function responderTexto() { const q = FASES[faseAtual].perguntas[qi], v = norm($("resp-texto").value); if (!v) return; const ok = q.aceitas.some((a) => v.includes(a)); resolver(null, ok, ok ? "Siiim! Essa é a nossa música 🎶💖" : "Hmm... não é essa não 😜"); }
async function concluirFase() {
  S.prog = Math.max(S.prog, faseAtual + 1); salvar();
  if (S.prog >= TOTAL) return vitoria();
  const mg = MINIGAME_APOS[S.prog];
  if (mg !== undefined) { await banner("🚩 Fase concluída!\nCheckpoint salvo", 1600); return iniciarRunner(mg); }
  iniciarNivel(S.prog, "🚩 Checkpoint salvo!");
}
function vitoria() {
  modo = "fim"; $("fim-titulo").textContent = CONFIG.tituloFinal; $("fim-texto").textContent = CONFIG.textoFinal; $("fim-stats").textContent = `⭐ ${S.estrelas} estrelas · 🍎 ${S.frutas} frutas · ❤️ ${S.hpMax} corações`;
  mostrarFoto("foto-final-box", "foto-final", CONFIG.fotoFinal); trocarTela("tela-fim");
  const em = ["💖", "💘", "💕", "❤️", "💗", "⭐"];
  for (let i = 0; i < 46; i++) { const c = document.createElement("span"); c.className = "coracao"; c.textContent = em[i % 6]; c.style.left = Math.random() * 100 + "vw"; c.style.fontSize = 18 + Math.random() * 26 + "px"; c.style.animationDuration = 3 + Math.random() * 3 + "s"; c.style.animationDelay = Math.random() * 2 + "s"; document.body.appendChild(c); setTimeout(() => c.remove(), 8000); }
}

/* ---------- controles: joystick dinâmico + botões + teclado ---------- */
function configurarControles() {
  const zl = $("zona-esq"), sl = $("stick-l"), kl = sl.firstElementChild, Rr = 50; let pt = null, o = { x: 0, y: 0 };
  const mv = (e) => { let dx = e.clientX - o.x, dy = e.clientY - o.y; const m = Math.hypot(dx, dy); if (m > Rr) { dx = (dx / m) * Rr; dy = (dy / m) * Rr; } kl.style.transform = `translate(${dx}px,${dy}px)`; const f = Math.hypot(dx, dy) / Rr; ctrl.mx = f < 0.15 ? 0 : dx / Rr; ctrl.my = f < 0.15 ? 0 : dy / Rr; };
  zl.addEventListener("pointerdown", (e) => { e.preventDefault(); pt = e.pointerId; zl.setPointerCapture(pt); o = { x: e.clientX, y: e.clientY }; sl.style.left = o.x - 60 + "px"; sl.style.top = o.y - 60 + "px"; sl.classList.add("ativo"); mv(e); });
  zl.addEventListener("pointermove", (e) => { if (e.pointerId === pt) mv(e); });
  const solta = () => { pt = null; sl.classList.remove("ativo"); kl.style.transform = ""; ctrl.mx = ctrl.my = 0; };
  ["pointerup", "pointercancel"].forEach((v) => zl.addEventListener(v, solta));
  const botao = (id, on, off) => { const b = $(id); b.addEventListener("pointerdown", (e) => { e.preventDefault(); on(); b.classList.add("ativo"); }); ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, () => { off(); b.classList.remove("ativo"); })); b.addEventListener("contextmenu", (e) => e.preventDefault()); };
  botao("b-pular", () => { ctrl.pular = ctrl.pulou = true; }, () => { ctrl.pular = false; });
  botao("b-atacar", () => { ctrl.atacar = ctrl.atacou = true; }, () => { ctrl.atacar = false; });
  const T = {}, tecla = (e, v) => {
    const k = e.key.toLowerCase(), m = { arrowleft: "l", a: "l", arrowright: "r", d: "r" }[k];
    if (m) { T[m] = v; e.preventDefault(); if (pt === null) ctrl.mx = (T.r ? 1 : 0) - (T.l ? 1 : 0); }
    if (k === " " || k === "arrowup" || k === "w") { e.preventDefault(); ctrl.pular = v; if (v && !e.repeat) ctrl.pulou = true; }
    if (k === "j" || k === "k" || k === "x") { ctrl.atacar = v; if (v && !e.repeat) ctrl.atacou = true; }
  };
  addEventListener("keydown", (e) => { if (document.activeElement && document.activeElement.tagName === "INPUT") return; tecla(e, true); }); addEventListener("keyup", (e) => tecla(e, false));
}

/* ---------- eventos ---------- */
$("btn-som").addEventListener("click", alternarSom);
$("coracao").addEventListener("click", abrirBilhete);
$("resp-ok").addEventListener("click", responderTexto);
$("resp-texto").addEventListener("keydown", (e) => { if (e.key === "Enter") responderTexto(); });
const DICA = "Joystick à esquerda para andar\nPular e Atacar à direita\nPule em cima dos monstros!";
$("btn-comecar").addEventListener("click", () => { tocarMusica(); tentarTelaCheia(); const d = carregar(); S = d ? Object.assign(novoEstado(), d) : novoEstado(); iniciarNivel(Math.min(TOTAL - 1, S.prog), d ? "Bem-vinda de volta! 💖" : DICA); });
$("btn-reiniciar").addEventListener("click", () => { tocarMusica(); tentarTelaCheia(); try { localStorage.removeItem(CHAVE); } catch (e) {} S = novoEstado(); iniciarNivel(0, DICA); });
$("btn-jogar-de-novo").addEventListener("click", () => { try { localStorage.removeItem(CHAVE); } catch (e) {} S = novoEstado(); telaInicial(); trocarTela("tela-inicio"); });
criarVinheta(); configurarControles(); telaInicial();