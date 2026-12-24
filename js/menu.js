/* Minga Social · menú «Causas» desplegable (15 dic 2026).
   Lo usan todas las páginas.
   Necesita js/datos/areas.js cargado antes. Busca en .nav el enlace que termina en #/temas
   y le cuelga un panel con cada causa y sus desafíos (un desafío puede repetirse en varias causas).
   La ruta a la portada ('', './' o '../') se toma de ese mismo enlace. */
(function(){
  var AREAS = window.AREAS || [], LISTA = window.TEMAS_LISTA || [];
  if (!AREAS.length) return;
  var base = '';
  var COL = {coral:'#F0503A', azul:'#2F6BE0', helecho:'#70B865', lila:'#B8A4F2', rosado:'#F9A8C9', durazno:'#FFC2A8', negro:'#151515', oscuro:'#123F2B'};
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  var css = '' +
    '.mc-wrap{position:relative; display:flex; align-items:center}' +
    '.mc-wrap>a{display:inline-flex; align-items:center; gap:6px}' +
    '.mc-wrap>a::after{content:""; width:7px; height:7px; border-right:2px solid currentColor; border-bottom:2px solid currentColor; transform:translateY(-2px) rotate(45deg); transition:transform .2s}' +
    '.mc-wrap.abierto>a::after{transform:translateY(1px) rotate(-135deg)}' +
    '.mc-panel{position:fixed; left:0; right:0; top:var(--mc-top,64px); z-index:60; background:#FBF6EC; border-top:1px solid #e4dccb; border-bottom:1px solid #e4dccb; box-shadow:0 24px 48px -24px rgba(21,21,21,.25); max-height:calc(100svh - var(--mc-top,64px)); overflow:auto; overscroll-behavior:contain; opacity:0; visibility:hidden; transform:translateY(-6px); transition:opacity .18s, transform .18s, visibility 0s .18s}' +
    '.mc-wrap.abierto .mc-panel{opacity:1; visibility:visible; transform:none; transition:opacity .18s, transform .18s}' +
    '.mc-in{max-width:1240px; margin:0 auto; padding:28px clamp(16px,4vw,40px) 32px}' +
    '.mc-grid{display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:26px clamp(20px,2.6vw,36px)}' +
    '.mc-causa{min-width:0}' +
    '.mc-causa a{white-space:normal !important}' +
    '.mc-causa>a.mc-t{display:flex; align-items:center; gap:9px; padding:0 0 9px !important; margin-bottom:8px; border-bottom:1px solid #e4dccb !important; font:400 19px/1.1 Anton,Archivo,sans-serif !important; text-transform:uppercase; letter-spacing:.01em; color:#151515}' +
    '.mc-causa>a.mc-t:hover{border-bottom-color:#151515 !important}' +
    '.mc-punto{width:11px; height:11px; border-radius:50%; flex:none}' +
    '.mc-causa ul{list-style:none; margin:0; padding:0}' +
    '.mc-causa li a{display:block; padding:5px 0 !important; border:0 !important; font:500 15px/1.35 Archivo,system-ui,sans-serif !important; color:#3d3a35}' +
    '.mc-causa li a:hover{color:#151515; text-decoration:underline; text-underline-offset:3px}' +
    '.mc-sub{margin:10px 0 2px; font:700 11px/1 Archivo,system-ui,sans-serif; letter-spacing:.08em; text-transform:uppercase; color:#6f695e}' +
    '.mc-otros li a{color:#6f695e !important; font-size:14px !important; padding:3px 0 !important}' +
    '.mc-prep{margin:4px 0 0; font:500 13px/1.35 Archivo,system-ui,sans-serif; color:#6f695e}' +
    '.mc-pie{margin-top:24px; padding-top:16px; border-top:1px solid #e4dccb}' +
    '.mc-pie a{font:700 15px/1 Archivo,system-ui,sans-serif !important; border:0 !important; padding:0 !important; color:#151515}' +
        '@media (max-width:760px){.mc-causa>a.mc-t{font-size:17px !important}}' +
    '@media (max-width:600px){.mc-grid{grid-template-columns:1fr}}' +
    '@media (prefers-reduced-motion:reduce){.mc-panel,.mc-wrap>a::after{transition:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function panelHTML(){
    return '<div class="mc-in"><div class="mc-grid">' + AREAS.map(function(a){
      var ts = LISTA.filter(function(t){ return t.areas.indexOf(a.id) > -1; });
      var prin = ts.filter(function(t){ return t.areas[0] === a.id; }), otros = ts.filter(function(t){ return t.areas[0] !== a.id; });
      function lis(l){ return l.map(function(t){ return '<li><a href="' + base + (t.listo ? 'desafio/' + (t.archivo || t.id) + '.html' : '#/tema/' + t.id) + '">' + esc(t.n) + '</a></li>'; }).join(''); } /* directo a la página: pasar por la portada demora */
      return '<div class="mc-causa"><a class="mc-t" href="' + base + '#/area/' + a.id + '"><span class="mc-punto" style="background:' + (COL[a.c] || '#151515') + '"></span>' + esc(a.n) + '</a>' +
        '<ul>' + lis(prin) + '</ul></div>';
    }).join('') + '</div><div class="mc-pie"><a href="' + base + '#/temas">Ver todas las causas →</a></div></div>';
  }

  function montar(){
    var link = document.querySelector('.nav a[href$="#/temas"]');
    if (!link || link.parentNode.classList.contains('mc-wrap')) return;
    base = link.getAttribute('href').replace('#/temas', '');
    var wrap = document.createElement('div'); wrap.className = 'mc-wrap';
    link.parentNode.insertBefore(wrap, link); wrap.appendChild(link);
    var panel = document.createElement('div'); panel.className = 'mc-panel'; panel.id = 'menu-causas'; panel.innerHTML = panelHTML();
    wrap.appendChild(panel);
    link.setAttribute('aria-expanded', 'false'); link.setAttribute('aria-controls', 'menu-causas');
    var barra = link.closest('header') || document.body, t;
    function ubicar(){ document.documentElement.style.setProperty('--mc-top', Math.max(0, Math.round(barra.getBoundingClientRect().bottom)) + 'px'); } /* el panel va pegado a la barra */
    function seguir(){ if (wrap.classList.contains('abierto')) ubicar(); }
    function abrir(){ clearTimeout(t); ubicar(); wrap.classList.add('abierto'); link.setAttribute('aria-expanded', 'true'); }
    function cerrar(){ clearTimeout(t); wrap.classList.remove('abierto'); link.setAttribute('aria-expanded', 'false'); }
    var finoPuntero = window.matchMedia('(hover:hover) and (pointer:fine)');
    wrap.addEventListener('mouseenter', function(){ if (finoPuntero.matches) abrir(); });
    wrap.addEventListener('mouseleave', function(){ if (finoPuntero.matches) t = setTimeout(cerrar, 140); });
    link.addEventListener('click', function(e){
      if (finoPuntero.matches && wrap.classList.contains('abierto')) { cerrar(); return; } /* en escritorio, el clic lleva a la página de causas */
      if (!finoPuntero.matches) { e.preventDefault(); wrap.classList.contains('abierto') ? cerrar() : abrir(); }
    });
    link.addEventListener('keydown', function(e){ if (e.key === 'ArrowDown') { e.preventDefault(); abrir(); var f = panel.querySelector('a'); if (f) f.focus(); } });
    wrap.addEventListener('focusout', function(e){ if (!wrap.contains(e.relatedTarget)) cerrar(); });
    panel.addEventListener('click', function(e){ if (e.target.closest('a')) cerrar(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && wrap.classList.contains('abierto')) { cerrar(); link.focus(); } });
    document.addEventListener('click', function(e){ if (!wrap.contains(e.target)) cerrar(); });
    window.addEventListener('scroll', seguir, {passive:true}); window.addEventListener('resize', seguir);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
