// Broad compatibility: ES5 syntax, no Maps/Sets, no template strings, no <dialog>
(function(){
  var WORDS = [
    "silêncio","superfície","voz","verdade","peso","amor","amanhã","memória","pele","água","luz","sombra","intervalo","fresta","respirar","casa","nome","invisível","mudança","dicionário"
  ];

  var DEFINITIONS = {
    "verdade": ["a luz que não pede licença para ferir, mas ilumina mesmo assim."],
    "peso": ["a memória a puxar o corpo para o chão que ele ainda não reconheceu."],
    "silêncio": ["existe uma língua / que só o silêncio entende","há dias em que o corpo / é apenas a casa / onde o silêncio mora"],
    "superfície": ["toco a superfície da água / e descubro que era a minha pele"],
    "respirar": ["aprendi a respirar / no espaço entre o nome / e aquilo que sou"],
    "luz": ["um livro para quem aprendeu a habitar o intervalo entre o que se mostra e o que se cala."],
    "intervalo": ["às vezes o que nos salva / é só conseguir permanecer"],
    "casa": ["vivi tanto tempo / à beira de mim / que quase aprendi a chamar isso de casa"],
    "nome": ["não é que eu não queira dizer / é que a palavra chega sempre / um pouco depois"]
  };

  var LINKS = [
    ["silêncio","superfície"],["silêncio","voz"],["superfície","pele"],["água","superfície"],["luz","sombra"],["memória","peso"],["intervalo","fresta"],["respirar","nome"],["casa","nome"],["invisível","luz"]
  ];

  function qs(sel, root){ return (root||document).querySelector(sel); }
  function qsa(sel, root){ return Array.prototype.slice.call((root||document).querySelectorAll(sel)); }

  // If external data file is present, prefer it
  if (window.SS_DATA) {
    if (window.SS_DATA.words && window.SS_DATA.words.length) WORDS = window.SS_DATA.words;
    if (window.SS_DATA.definitions) DEFINITIONS = window.SS_DATA.definitions;
    if (window.SS_DATA.links && window.SS_DATA.links.length) LINKS = window.SS_DATA.links;
  }

  var state = {
    nodes: {}, positions: {}, indices: {},
    selectedWord: null, defIndex: 0, angleOffset: 0
  };

  function createSpiralPositions(words, w, h, angleOffset){
    var cx = w/2, cy = h/2;
    // 2.5x larger spacing to avoid overlaps
    var a = 20, b = 28;
    var angleStep = Math.PI * (3 - Math.sqrt(5));
    var margin = 20;
    var maxR = Math.min(w,h)/2 - margin;
    var positions = {};
    var theta = angleOffset || 0;
    for (var i=0;i<words.length;i++){
      var r = Math.min(a + b * Math.sqrt(i), maxR);
      var x = cx + r * Math.cos(theta);
      var y = cy + r * Math.sin(theta);
      positions[words[i]] = { x:x, y:y };
      theta += angleStep;
    }
    return positions;
  }

  function drawFilaments(svg, positions){
    svg.innerHTML = "";
    var ns = "http://www.w3.org/2000/svg";
    var w = svg.clientWidth || svg.parentElement.clientWidth;
    var h = svg.clientHeight || svg.parentElement.clientHeight;
    svg.setAttribute("viewBox", "0 0 "+w+" "+h);
    svg.setAttribute("width", String(w));
    svg.setAttribute("height", String(h));
    for (var i=0;i<LINKS.length;i++){
      var a = LINKS[i][0], b = LINKS[i][1];
      if (!positions[a] || !positions[b]) continue;
      var p1 = positions[a], p2 = positions[b];
      var line = document.createElementNS(ns, "line");
      line.setAttribute("x1", String(p1.x));
      line.setAttribute("y1", String(p1.y));
      line.setAttribute("x2", String(p2.x));
      line.setAttribute("y2", String(p2.y));
      line.setAttribute("stroke", "rgba(255,255,255,0.08)");
      line.setAttribute("stroke-width", "1");
      svg.appendChild(line);
    }
  }

  function placeWords(container, positions, words){
    container.innerHTML = "";
    for (var i=0;i<words.length;i++){
      var w = words[i];
      var pos = positions[w]; if (!pos) continue;
      var el = document.createElement("button");
      el.className = "word";
      el.appendChild(document.createTextNode(w));
      el.style.left = Math.round(pos.x) + "px";
      el.style.top = Math.round(pos.y) + "px";
      el.setAttribute("data-word", w);
      el.setAttribute("tabindex", "0");
      el.addEventListener("click", (function(word){ return function(){ openDefinition(word); }; })(w));
      el.addEventListener("keydown", function(e){
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDefinition(this.getAttribute("data-word")); }
      });
      container.appendChild(el);
      state.nodes[w] = el; state.indices[w] = i;
    }
  }

  function openDefinition(word){
    state.selectedWord = word;
    state.defIndex = 0;
    var list = DEFINITIONS[word] || ["Janela para um fragmento: o resto fica entre capas."];
    qs("#def-word").textContent = word;
    qs("#def-text").textContent = list[state.defIndex % list.length];
    qs("#definition").classList.remove("is-hidden");
  }

  function nextDefinition(){
    var word = state.selectedWord; if (!word) return;
    var list = DEFINITIONS[word] || [];
    if (list.length > 1){
      state.defIndex = (state.defIndex + 1) % list.length;
      qs("#def-text").textContent = list[state.defIndex];
      return;
    }
    // Fallback: if only one fragment exists for this word, jump to another word's fragment
    var keys = Object.keys(DEFINITIONS).filter(function(k){ return (DEFINITIONS[k] && DEFINITIONS[k].length); });
    if (keys.length === 0) return;
    // choose a different word if possible
    var pool = keys.filter(function(k){ return k !== word; });
    var pickFrom = pool.length ? pool : keys;
    var nextWord = pickFrom[Math.floor(Math.random() * pickFrom.length)];
    state.selectedWord = nextWord;
    state.defIndex = 0;
    qs("#def-word").textContent = nextWord;
    qs("#def-text").textContent = DEFINITIONS[nextWord][0];
  }

  function closeDefinition(){
    qs("#definition").classList.add("is-hidden");
  }

  function switchView(view){
    var spiral = qs("#view-spiral");
    var movements = qs("#view-movements");
    var tabs = qsa(".tab");
    if (view === "spiral"){ spiral.classList.remove("is-hidden"); movements.classList.add("is-hidden"); }
    else { movements.classList.remove("is-hidden"); spiral.classList.add("is-hidden"); }
    for (var i=0;i<tabs.length;i++){
      var isActive = tabs[i].getAttribute("data-view") === view;
      if (isActive) tabs[i].classList.add("is-active"); else tabs[i].classList.remove("is-active");
      tabs[i].setAttribute("aria-pressed", String(isActive));
    }
  }

  function togglePublishers(open){
    var sheet = qs("#publishers-sheet");
    var btn = qs("#publishers-btn");
    var willOpen = (typeof open === "boolean") ? open : sheet.classList.contains("is-hidden");
    if (willOpen){
      sheet.classList.remove("is-hidden");
      btn.setAttribute("aria-expanded", "true");
      var sc = qs("#sheet-close"); if (sc) sc.focus();
    } else {
      sheet.classList.add("is-hidden");
      btn.setAttribute("aria-expanded", "false");
      btn.focus();
    }
  }

  function init(){
    var wrap = document.querySelector(".spiral-wrap");
    var wordsEl = document.getElementById("words");
    var svg = document.getElementById("filaments");

    function sizeSpiral(){
      var header = document.querySelector('.site-header');
      var hint = document.querySelector('.hint');
      var hH = header ? header.offsetHeight : 0;
      var hHint = hint ? hint.offsetHeight : 0;
      var avail = window.innerHeight - hH - hHint - 24; // keep a little breathing
      if (avail < 420) avail = 420;
      wrap.style.height = avail + 'px';
    }

    function layout(){
      sizeSpiral();
      state.positions = createSpiralPositions(WORDS, wrap.clientWidth, wrap.clientHeight, state.angleOffset);
      placeWords(wordsEl, state.positions, WORDS);
      drawFilaments(svg, state.positions);
    }

    layout();
    window.addEventListener("resize", function(){ layout(); });

    var tabs = qsa(".tab");
    for (var i=0;i<tabs.length;i++){
      (function(btn){ btn.addEventListener("click", function(){ switchView(btn.getAttribute("data-view")); }); })(tabs[i]);
    }

    var dc = document.getElementById("def-close"); if (dc) dc.addEventListener("click", closeDefinition);
    var dn = document.getElementById("def-next"); if (dn) dn.addEventListener("click", nextDefinition);
    qs("#definition").addEventListener("click", function(e){ if (e.target === this) closeDefinition(); });

    var pubBtn = qs("#publishers-btn");
    pubBtn.addEventListener("click", function(){ togglePublishers(true); });
    qs("#sheet-close").addEventListener("click", function(){ togglePublishers(false); });
    qs("#publishers-sheet").addEventListener("click", function(e){ if (e.target === this) togglePublishers(false); });

    // Mailto setup (uses SS_DATA.email if provided)
    var mailto = qs('#mailto-manuscrito');
    if (mailto){
      var email = (window.SS_DATA && window.SS_DATA.email) ? window.SS_DATA.email : 'sergiobatalha79+tomasnazario@gmail.com';
      var subject = 'Pedido de manuscrito — Superfícies Soltas em Mim';
      var body = 'Olá,%0A%0AGostaria de receber o manuscrito completo de “Superfícies Soltas em Mim”.%0A%0AMelhor,%0A';
      var href = 'mailto:' + encodeURIComponent(email) + '?subject=' + encodeURIComponent(subject) + '&body=' + body;
      mailto.setAttribute('href', href);
    }

    document.addEventListener("keydown", function(e){
      if (e.key === "-") { e.preventDefault(); togglePublishers(); }
      if (e.key === "Escape") { togglePublishers(false); closeDefinition(); }
    });

    // Cover zoom modal
    var coverImg = qsa('.cover-img');
    for (var ci=0; ci<coverImg.length; ci++){
      coverImg[ci].style.cursor = 'zoom-in';
      coverImg[ci].addEventListener('click', function(){ qs('#cover-modal').classList.remove('is-hidden'); });
    }
    qs('#cover-modal').addEventListener('click', function(e){ if (e.target === this) this.classList.add('is-hidden'); });

    // Spiral rotation: wheel + mouse/touch drag
    wrap.addEventListener("wheel", function(e){ e.preventDefault(); state.angleOffset += (e.deltaY > 0 ? 1 : -1) * 0.06; layout(); });

    var dragging = false, lastX = 0;
    wrap.addEventListener("mousedown", function(e){ dragging = true; lastX = e.clientX; });
    window.addEventListener("mousemove", function(e){ if (!dragging) return; var dx = e.clientX - lastX; lastX = e.clientX; state.angleOffset += dx * 0.01; layout(); });
    window.addEventListener("mouseup", function(){ dragging = false; });

    wrap.addEventListener("touchstart", function(e){ if (!e.touches || !e.touches.length) return; dragging = true; lastX = e.touches[0].clientX; }, { passive: true });
    window.addEventListener("touchmove", function(e){ if (!dragging || !e.touches || !e.touches.length) return; var dx = e.touches[0].clientX - lastX; lastX = e.touches[0].clientX; state.angleOffset += dx * 0.01; layout(); }, { passive: true });
    window.addEventListener("touchend", function(){ dragging = false; }, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
