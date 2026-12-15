/* ===========================================================================
   Logica do site. Voce normalmente nao precisa mexer aqui -- o conteudo
   mora em js/content.js e as fotos em js/photos.js.
   =========================================================================== */
(function () {
  "use strict";

  var P      = window.PERFIL || {};
  var PT     = window.PT || {};
  var PHOTOS = window.PHOTOS || [];
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* -- idade: ano atual menos o ano de nascimento ------------------------- */
  var IDADE = new Date().getFullYear() - (window.ANO_NASCIMENTO || 2000);

  /* -- guarda o texto original em ingles antes de qualquer troca ---------- */
  var EN = {};
  $$("[data-i18n]").forEach(function (el) {
    EN[el.getAttribute("data-i18n")] = el.innerHTML;
  });

  function aplicarIdade(html) {
    return String(html).replace(/\{idade\}/g, '<span data-age>' + IDADE + "</span>");
  }

  /* -- troca de idioma ---------------------------------------------------- */
  var idioma = "en";

  function definirIdioma(lang) {
    idioma = lang === "pt" ? "pt" : "en";
    var dic = idioma === "pt" ? PT : EN;

    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      // elementos criados por JS ainda nao tinham base em ingles: guarda agora
      if (!Object.prototype.hasOwnProperty.call(EN, k)) EN[k] = el.innerHTML;
      var v = Object.prototype.hasOwnProperty.call(dic, k) ? dic[k] : EN[k];
      if (v != null) el.innerHTML = aplicarIdade(v);
    });

    // qualquer {idade} que tenha sobrado no HTML estatico
    $$("[data-age]").forEach(function (el) { el.textContent = IDADE; });

    document.documentElement.lang = idioma === "pt" ? "pt-BR" : "en";
    var botao = $("#lang");
    if (botao) {
      botao.innerHTML = idioma === "pt"
        ? '<span class="lang__on">PT</span><span class="lang__sep">/</span><span class="lang__off">EN</span>'
        : '<span class="lang__on">EN</span><span class="lang__sep">/</span><span class="lang__off">PT</span>';
    }
    montarTalks();
    try { localStorage.setItem("lang", idioma); } catch (e) {}
  }

  /* -- certificados ------------------------------------------------------- */
  function montarCerts() {
    var ul = $("#certs-list");
    if (!ul || !P.certificacoes) return;
    ul.innerHTML = P.certificacoes.map(function (c) {
      return '<li><a href="' + c.url + '" target="_blank" rel="noopener noreferrer">' +
             '<p class="cert__issuer">' + c.emissor + "</p>" +
             '<h3 class="cert__name">' + c.nome + "</h3>" +
             '<p class="cert__go" data-i18n="certs.verify">Verify</p>' +
             "</a></li>";
    }).join("");
  }

  /* -- videos ------------------------------------------------------------- */
  function montarTalks() {
    var ul = $("#talks-list");
    if (!ul || !P.videos) return;
    ul.innerHTML = P.videos.map(function (v) {
      var titulo = idioma === "pt" ? v.pt : v.en;
      var sub    = idioma === "pt" ? v.ptSub : v.enSub;
      return '<li><a href="https://www.youtube.com/watch?v=' + v.id + '" ' +
             'target="_blank" rel="noopener noreferrer">' +
             '<div class="talk__shot">' +
               '<img loading="lazy" width="480" height="270" alt="" ' +
                 'src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg">' +
               '<span class="talk__play" aria-hidden="true"><span></span></span>' +
             "</div>" +
             '<p class="talk__t">' + titulo + "</p>" +
             '<p class="talk__d">' + sub + "</p>" +
             "</a></li>";
    }).join("");
  }

  /* -- redes -------------------------------------------------------------- */
  function montarSocial() {
    var ul = $("#social");
    if (!ul) return;
    var itens = [
      ["HackerOne", P.hackerone], ["GitHub", P.github],
      ["LinkedIn", P.linkedin],   ["X", P.twitter]
    ].filter(function (i) { return i[1]; });
    ul.innerHTML = itens.map(function (i) {
      return '<li><a href="' + i[1] + '" target="_blank" rel="noopener noreferrer">' + i[0] + "</a></li>";
    }).join("");
    var mail = $("#mail");
    if (mail && P.email) { mail.href = "mailto:" + P.email; mail.textContent = P.email; }
    var lb = $("#lb-link");
    if (lb && P.leaderboard) lb.href = P.leaderboard;
  }

  /* -- crossfade do topo --------------------------------------------------- */
  function montarHero() {
    var palco = $("#heroStage");
    if (!palco || !PHOTOS.length) return;

    var escolhidas = (P.heroPhotos || [])
      .map(function (n) { return PHOTOS[n - 1]; })
      .filter(Boolean);
    if (escolhidas.length < 2) escolhidas = PHOTOS.slice();

    // o primeiro quadro ja esta no HTML (pre-carregado); so alinhamos a lista
    escolhidas = escolhidas.filter(function (f) { return f.src !== PHOTOS[0].src; });
    escolhidas.unshift(PHOTOS[0]);

    if (escolhidas.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Os quadros seguintes so entram depois que a pagina terminou de carregar,
    // pra nao disputar banda com a primeira foto (que e o LCP).
    var jaLigou = false;
    function ligarRotacao() {
      if (jaLigou) return;            // load pode disparar mais de uma vez
      jaLigou = true;

      var quadros = [palco.firstElementChild];

      // Cada foto so entra no DOM (e so e baixada) quando esta prestes a
      // aparecer. Quem fica 10 segundos na pagina baixa 3 fotos, nao 15.
      function quadro(i) {
        if (quadros[i]) return quadros[i];
        var d = document.createElement("div");
        d.className = "hero__frame";
        d.style.backgroundImage = "url(/" + escolhidas[i].src + ")";
        palco.appendChild(d);
        quadros[i] = d;
        return d;
      }

      var total = escolhidas.length, n = 0;
      quadro(1);                      // adianta a proxima

      setInterval(function () {
        if (document.hidden) return;  // aba em segundo plano nao gasta banda
        quadros[n].classList.remove("is-on");
        n = (n + 1) % total;
        quadro(n).classList.add("is-on");
        quadro((n + 1) % total);
      }, 3500);
    }

    var adiar = function () { setTimeout(ligarRotacao, 1200); };
    if (document.readyState === "complete") adiar();
    else window.addEventListener("load", adiar);
  }

  /* -- nav: sombra ao rolar + secao ativa ---------------------------------- */
  function montarNav() {
    var nav = $("#nav");
    var links = $$(".nav__links a");
    var secoes = links.map(function (a) { return $(a.getAttribute("href")); });

    var aoRolar = function () {
      if (nav) nav.classList.toggle("is-stuck", window.scrollY > 12);
      var y = window.scrollY + 140, ativo = -1;
      secoes.forEach(function (s, i) { if (s && s.offsetTop <= y) ativo = i; });
      links.forEach(function (a, i) { a.classList.toggle("is-here", i === ativo); });
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();
  }

  /* -- entrada suave das secoes -------------------------------------------- */
  function montarRise() {
    if (!("IntersectionObserver" in window)) return;
    var alvos = $$(".sec .wrap > *, .stat");
    alvos.forEach(function (el, i) {
      el.setAttribute("data-rise", "");
      el.style.transitionDelay = (Math.min(i % 6, 5) * 45) + "ms";
    });
    var obs = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    alvos.forEach(function (el) { obs.observe(el); });
  }

  /* -- start ---------------------------------------------------------------- */
  var ano = $("#year");
  if (ano) ano.textContent = new Date().getFullYear();

  montarCerts();
  montarSocial();
  montarHero();
  montarNav();

  var salvo = null;
  try { salvo = localStorage.getItem("lang"); } catch (e) {}
  var inicial = salvo || ((navigator.language || "en").toLowerCase().indexOf("pt") === 0 ? "pt" : "en");
  definirIdioma(inicial);

  var botao = $("#lang");
  if (botao) botao.addEventListener("click", function () {
    definirIdioma(idioma === "en" ? "pt" : "en");
  });

  montarRise();
})();
