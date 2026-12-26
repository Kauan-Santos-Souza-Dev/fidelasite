/* Candeeiro | contato, menu e cenas de rolagem. Sem bibliotecas. */
(function () {
  "use strict";

  var raiz = document.documentElement;
  function um(s, r) { return (r || document).querySelector(s); }
  function todos(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function limita(n) { return n < 0 ? 0 : n > 1 ? 1 : n; }

  /* ---------- WhatsApp: número do config.js, mensagem do <body> ---------- */
  var numero = String((window.FIDELA_CONFIG || {}).whatsapp || "").replace(/\D/g, "");
  if (numero) {
    var link = "https://wa.me/" + numero + "?text=" + encodeURIComponent(document.body.getAttribute("data-mensagem") || "");
    todos("[data-zap]").forEach(function (a) {
      a.href = link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
  }

  /* ---------- Dia de hoje no horário ---------- */
  var hoje = String(new Date().getDay());
  todos("[data-dias]").forEach(function (l) {
    l.classList.toggle("hoje", l.getAttribute("data-dias").split(",").indexOf(hoje) > -1);
  });

  /* ---------- Menu no celular ---------- */
  var cabeca = um("[data-cabeca]");
  var botao = um(".abre-menu");
  var menu = um("#menu");
  var resto = [um("main"), um(".rodape")];
  function abre(sim) {
    botao.setAttribute("aria-expanded", String(sim));
    botao.textContent = sim ? "Fechar" : "Menu";
    menu.classList.toggle("aberto", sim);
    raiz.style.overflow = sim ? "hidden" : "";
    resto.forEach(function (e) { e.inert = sim; });
  }
  botao.addEventListener("click", function () { abre(botao.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) { abre(false); } });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("aberto")) { abre(false); botao.focus(); }
  });
  window.matchMedia("(min-width: 900px)").addEventListener("change", function () { abre(false); });

  /* ---------- Cenas ---------- */
  var topo = um(".topo");
  var topoTexto = um(".topo-texto");
  var servicos = um(".servicos");
  var itens = todos("[data-servico]");
  var lampadas = todos(".lampadas svg");
  var frase = um("[data-palavras]");
  var luzes = todos("[data-luz]");
  var fundos = todos("[data-fundo]").map(function (e) { return e.classList.contains("quadro") ? e : e.firstElementChild; });
  var ultimoY = window.scrollY;

  // cada palavra vira uma luz que acende
  if (raiz.classList.contains("anima")) {
    var palavras = frase.textContent.trim().split(/\s+/);
    frase.textContent = "";
    palavras.forEach(function (p, i) {
      var s = document.createElement("span");
      s.textContent = p;
      s.style.setProperty("--i", i);
      frase.append(s, " ");
    });
    frase.style.setProperty("--n", palavras.length);
  }

  function poe(e, nome, v) {
    v = v.toFixed(4);
    if (e["_" + nome] !== v) { e["_" + nome] = v; e.style.setProperty(nome, v); }
  }

  // avanço de uma cena presa, de 0 a 1. Usa a altura do palco (lvh), que não muda com a barra do navegador
  function avanco(cena) {
    var r = cena.getBoundingClientRect();
    return { p: limita(-r.top / (r.height - cena.firstElementChild.offsetHeight)), perto: r.bottom > -200 && r.top < window.innerHeight + 200 };
  }

  function cenaServicos(p) {
    var parte = 1 / itens.length;
    var troca = 0.055; // trecho em que uma luz apaga e, depois, a outra acende
    itens.forEach(function (item, i) {
      var ini = i * parte, fim = ini + parte;
      var entra = i === 0 ? 1 : limita((p - ini) / troca);
      var sai = i === itens.length - 1 ? 1 : limita((fim - p) / troca);
      var v = Math.min(entra, sai);
      poe(item, "--v", v);
      poe(item, "--l", limita((p - ini) / parte));
      poe(item, "--t", entra < 1 ? 1 - entra : sai - 1);
      item.style.visibility = v > 0 ? "visible" : "hidden";
      poe(lampadas[i], "--v", v);
    });
  }

  function desenha() {
    pedido = false;
    var y = window.scrollY;
    var vh = topo.firstElementChild.offsetHeight; // lvh: não muda com a barra do navegador

    if (Math.abs(y - ultimoY) > 6 || y < 8) {
      cabeca.classList.toggle("some", y > ultimoY && y > 80);
      cabeca.classList.toggle("rolou", y > 80);
      ultimoY = y;
    }
    if (!raiz.classList.contains("anima")) { return; }

    // primeiro lê todas as posições, depois escreve
    var a = avanco(topo), b = avanco(servicos);
    var rf = frase.getBoundingClientRect();
    var rl = luzes.map(function (e) { return e.getBoundingClientRect(); });
    // posição sem o próprio deslocamento da profundidade, para o cálculo não se realimentar
    var rp = fundos.map(function (e) {
      var pai = e.offsetParent.getBoundingClientRect();
      return { topo: pai.top + e.offsetTop, alto: e.offsetHeight };
    });

    if (a.perto) { poe(topo, "--p", a.p); topoTexto.classList.toggle("saiu", a.p > 0.27); }
    if (b.perto) { cenaServicos(b.p); }
    poe(frase, "--p", limita((vh * 0.9 - rf.top) / (vh * 0.55)));
    luzes.forEach(function (e, i) { poe(e, "--p", limita((vh * 0.75 - rl[i].top) / (vh * 0.6))); });
    fundos.forEach(function (e, i) {
      var r = rp[i];
      if (r.topo + r.alto > -300 && r.topo < vh + 300) { poe(e, "--f", Math.max(-1, Math.min(1, (r.topo + r.alto / 2 - vh / 2) / vh))); }
    });
  }

  var pedido = false;
  function pede() { if (!pedido) { pedido = true; requestAnimationFrame(desenha); } }

  window.addEventListener("scroll", pede, { passive: true });
  window.addEventListener("resize", pede);
  window.addEventListener("load", pede);

  // se a pessoa pedir menos movimento com a página aberta, as cenas se desfazem
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", function (e) {
    if (e.matches) { raiz.classList.remove("anima"); }
  });

  /* ---------- Detalhes que acontecem uma vez ---------- */
  if ("IntersectionObserver" in window) {
    var olho = new IntersectionObserver(function (vistos) {
      vistos.forEach(function (v) {
        if (v.isIntersecting) { v.target.classList.add("viu"); olho.unobserve(v.target); }
      });
    }, { threshold: 0.25 });
    todos("[data-ver]").forEach(function (e) { olho.observe(e); });
  } else {
    todos("[data-ver]").forEach(function (e) { e.classList.add("viu"); });
  }

  desenha();
})();
