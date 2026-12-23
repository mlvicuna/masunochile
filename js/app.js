/* Minga Social · web-minga
   Una sola página con rutas por hash, para que funcione abierta con doble clic y en GitHub Pages.
   #/                inicio
   #/temas           todas las áreas y temas
   #/tema/<id>       tema
   #/area/<id>       área
   #/noticias        noticias (filtro ?tema=)
   #/noticia/<id>    noticia
   #/buscar?q=       buscador
   #/minga           ¿Qué es una minga? (18 dic 2026) */
(function(){
  'use strict';
  var D = window.TEMA_DATA || {};
  var AREAS = window.AREAS || [];
  var LISTA = window.TEMAS_LISTA || [];
  var NOTICIAS = (window.NOTICIAS || []).slice().sort(function(a,b){ return a.iso < b.iso ? 1 : -1; });
  var main = document.getElementById('principal');
  var barraHoy = document.getElementById('barraHoy');
  var observadores = [];

  /* ---------- utilidades ---------- */
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function norm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''); }
  var MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function fecha(iso){ var p = iso.split('-'); return (+p[2]) + ' de ' + MESES[+p[1]-1] + ' de ' + p[0]; }
  var ALIAS_T = window.ALIAS_TEMA || {}, ALIAS_A = window.ALIAS_AREA || {};
  function area(id){ id = ALIAS_A[id] || id; return AREAS.find(function(a){ return a.id === id; }); }
  function tema(id){ id = ALIAS_T[id] || id; return LISTA.find(function(t){ return t.id === id; }); }
  /* desafíos reescritos como artículo: se abren en desafio/<archivo>.html (11 dic 2026) */
  var PAGINAS = {
    'animales':'animales','agua-residuos':'agua-residuos','incendios':'incendios','seguridad-barrio':'seguridad-barrio','reinsercion':'reinsercion','violencia':'violencia','calle-vivienda':'calle-vivienda','fin-de-mes':'fin-de-mes','buen-trato-trabajo':'buen-trato','trato-digno':'discapacidad','neurodivergencias':'neurodivergencias','adicciones':'adicciones','duelo':'duelo','donacion':'donacion','ninos-hospitalizados':'ninos-hospitalizados','alimentacion':'alimentacion','cohesion':'cohesion','migrantes':'migrantes','indigenas':'indigenas','trastornos-alimentarios':'trastornos-alimentarios','soledad-mayores':'soledad','edadismo':'edadismo','salud-mental-jovenes':'salud-mental-jovenes','primera-infancia':'primera-infancia','proteccion-infancia':'proteccion-infancia','pantallas':'pantallas','convivencia-escolar':'convivencia-escolar','proyecto-de-vida':'proyecto-de-vida','brecha-digital':'brecha-digital','proteccion-mayores':'proteccion-mayores','riesgos-adolescencia':'riesgos-adolescencia','pobreza-infantil':'pobreza-infantil','nivelacion':'nivelacion','leer-comprender':'leer-comprender','cuidar-a-quien-cuida':'cuidar-a-quien-cuida','redes-de-cuidado':'redes-de-cuidado','violencia-colegios':'violencia-colegios','estigma':'estigma','suicidio':'suicidio','empleo':'empleo','emprendedores':'emprendedores'};
  function listo(id){ return !!D[id] || !!PAGINAS[id]; }
  function colorTema(id){ var d = D[id]; if (d && d.color) return d.color; var t = tema(id); return t ? area(t.areas[0]).c : 'coral'; }
  /* 23 dic 2026: las noticias con evidencia (formato nuevo) son las que se muestran en el inicio y en «Más noticias».
     Las anteriores siguen en la lista completa, en el buscador y en sus enlaces. */
  var VIGENTES = NOTICIAS.filter(function(n){ return n.evidencia; });
  if (VIGENTES.length < 4) VIGENTES = NOTICIAS;
  function noticiasDe(id){ return NOTICIAS.filter(function(n){ return n.temas.indexOf(id) > -1; }); }
  function dominio(u){ try { return new URL(u).hostname.replace(/^www\./,''); } catch(e){ return u; } }

  var ICO = {
    flecha: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    play: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l7 4-7 4z"/></svg>',
    libro: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1.5h3.2c.5 0 .8.3.8.8V9c0-.4-.3-.7-.8-.7H1zM9 1.5H5.8c-.5 0-.8.3-.8.8V9c0-.4.3-.7.8-.7H9z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4M9 11h6M9 14.5h6M9 18h4"/></svg>',
    informe: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4M9.5 18v-3M12 18v-6M14.5 18v-4.5"/></svg>',
    guia: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h14v17H5z"/><path d="M8 8.5l1.5 1.5L12 7.5M8 14l1.5 1.5L12 13M14 9h2.5M14 14.5h2.5"/></svg>',
    columna: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20.5l3.5-.8L19 8.2 15.8 5 4.3 16.5z"/><path d="M13.8 7l3.2 3.2"/></svg>',
    tomo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 5c3-1 6.5-1 9.5 1 3-2 6.5-2 9.5-1v14c-3-1-6.5-1-9.5 1-3-2-6.5-2-9.5-1z"/><path d="M12 6v14"/></svg>',
    lupa: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>'
  };

  /* ---------- estado de acciones (se guarda solo en este navegador) ---------- */
  function hechas(id){ try { return JSON.parse(localStorage.getItem('minga-hoy-' + id)) || []; } catch(e){ return []; } }
  function guardar(id, arr){ try { localStorage.setItem('minga-hoy-' + id, JSON.stringify(arr)); } catch(e){} }

  /* ---------- piezas ---------- */
  function etiquetas(ids){
    return '<ul class="etiquetas">' + ids.map(function(id){
      var t = tema(id); if (!t) return '';
      return '<li><span class="etiqueta c-' + colorTema(id) + '">' + esc(t.n) + '</span></li>';
    }).join('') + '</ul>';
  }
  function tarjetaNoticia(n){
    return '<a class="noticia" href="#/noticia/' + n.id + '">' +
      '<div class="noticia-img"><img src="' + esc(n.img) + '" alt="" loading="lazy"></div>' +
      '<p class="noticia-fecha">' + fecha(n.iso) + '</p>' +
      '<h3>' + esc(n.t) + '</h3>' +
      '<p class="noticia-gancho">' + esc(n.gancho) + '</p>' +
      etiquetas(n.temas) + '</a>';
  }
  function fotosDe(id){ return (window.FOTOS && window.FOTOS[id]) || []; }
  function foto(f, cls, carga){ return f ? '<img class="' + cls + '" src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" style="object-position:' + esc(f.pos) + '" loading="' + (carga || 'lazy') + '" decoding="async">' : ''; }
  function baldosa(id){
    var t = tema(id), d = D[id];
    var a = d.hoy[0];
    return '<a class="baldosa c-' + colorTema(id) + '" href="#/tema/' + id + '">' +
      foto(fotosDe(id)[0], 'baldosa-foto') +
      '<h3>' + esc(t.n) + '</h3>' +
      '<p class="baldosa-accion"><small>Empieza hoy · ' + esc(a.tiempo) + '</small>' + esc(a.t) + '</p>' +
      '<span class="baldosa-ir">Ver el desafío ' + ICO.flecha + '</span></a>';
  }
  function tedSlug(u){ return (String(u).match(/ted\.com\/talks\/([^?/#]+)/) || [])[1]; }
  function ytId(u){ return (String(u).match(/(?:youtu\.be\/|[?&]v=|embed\/)([\w-]{11})/) || [])[1]; }
  function vimeoId(u){ return (String(u).match(/vimeo\.com\/(?:video\/)?(\d+)/) || [])[1]; }
  function tarjetaVideo(v){
    var src = tedSlug(v.url) ? 'https://embed.ted.com/talks/' + tedSlug(v.url) + '?language=es'
            : ytId(v.url) ? 'https://www.youtube-nocookie.com/embed/' + ytId(v.url) + '?rel=0'
            : vimeoId(v.url) ? 'https://player.vimeo.com/video/' + vimeoId(v.url) + '?dnt=1' : '';
    return '<article class="video">' +
      (src ? '<div class="video-marco"><iframe src="' + esc(src) + '" title="' + esc(v.t) + '" loading="lazy" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>' : '') +
      '<p class="recurso-meta"><span><span class="ico">' + ICO.play + '</span>' + esc(v.donde) + '</span><span>' + esc(v.quien) + '</span>' + (v.dur ? '<span>' + esc(v.dur) + '</span>' : '') + '</p>' +
      '<h4><a href="' + esc(v.url) + '" target="_blank" rel="noopener">' + esc(v.t) + '</a></h4><p>' + esc(v.r) + '</p></article>';
  }
  function claseLectura(tipo){
    var t = norm(tipo);
    if (/libro/.test(t)) return ['tomo', 'Libro', 'azul'];
    if (/informe|reporte|encuesta|evaluaci|resumen/.test(t)) return ['informe', 'Informe', 'lila'];
    if (/guia|manual|sitio/.test(t)) return ['guia', 'Guía', 'helecho'];
    if (/columna/.test(t)) return ['columna', 'Columna', 'rosado'];
    return ['doc', 'Estudio', 'durazno'];
  }
  function tarjetaLectura(l){
    var k = claseLectura(l.tipo);
    return '<a class="lectura" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
      '<span class="lectura-tapa c-' + k[2] + '" aria-hidden="true">' + ICO[k[0]] + '<b>' + k[1] + '</b></span>' +
      '<span class="lectura-txt"><span class="recurso-meta"><span>' + esc(l.tipo) + '</span>' + (l.anio && l.anio !== '—' ? '<span>' + esc(l.anio) + '</span>' : '') + '</span>' +
      '<strong>' + esc(l.t) + '</strong><small>' + esc(l.autor) + '</small><span class="lectura-r">' + esc(l.r) + '</span></span></a>';
  }
  function logoOrg(o){
    var dom = dominio(o.url), ini = o.n.replace(/^(Fundación|Corporación|Servicio( de)?|Programa)\s+/i,'').charAt(0);
    return '<span class="org-logo" data-ini="' + esc(ini) + '"><img src="https://www.google.com/s2/favicons?domain=' + encodeURIComponent(dom) + '&sz=64" alt="" loading="lazy" onerror="this.parentNode.textContent=this.parentNode.dataset.ini"></span>';
  }

  /* ======================================================
     INICIO
     ====================================================== */
  function destacados(){
    var orden = [];
    NOTICIAS.slice().sort(function(x,y){ return x.iso < y.iso ? 1 : -1; }).forEach(function(n){
      n.temas.forEach(function(t){ if (listo(t) && orden.indexOf(t) < 0) orden.push(t); });
    });
    LISTA.forEach(function(t){ if (listo(t.id) && orden.indexOf(t.id) < 0) orden.push(t.id); });
    return orden.slice(0, 3);
  }
  /* portada: fotos de la web anterior, con una frase junto al pulgar */
  var HERO = [
    {id:'1721245446685-89c2c80b8b95', w:1000, h:667, cara:[.58,.42], mano:[.545,.25], txt:'Ellos ya se sumaron.', alt:'Una mujer y un hombre sonríen con el pulgar arriba en el campo, con cerros detrás'},
    {id:'1634089916298-9fa27180526c', w:1000, h:667, cara:[.48,.3], mano:[.64,.2], txt:'Ella ya se sumó.', alt:'Una mujer mayor sonríe con los dos pulgares arriba'},
    {id:'1662945812236-604cdf61cf8e', w:1000, h:1490, cara:[.5,.42], mano:[.6,.33], txt:'Él ya se sumó.', alt:'Un joven en el pasto levanta el pulgar'},
    {id:'1778098678756-e761c9df9938', w:1200, h:800, cara:[.51,.47], mano:[.559,.43], txt:'Él ya se sumó.', alt:'Un vecino arriba del techo de una casa, con una pala, levanta el pulgar'},
    {id:'1755549476789-4672eb1a6229', w:1000, h:1500, cara:[.51,.36], mano:[.5,.1], txt:'Él ya se sumó.', alt:'Un hombre con gorra sonríe y levanta el pulgar'}
  ];
  function srcHero(f, w){ return 'https://images.unsplash.com/photo-' + f.id + '?w=' + w + '&q=75&auto=format&fit=crop'; }
  function destacados(){
    var orden = [];
    NOTICIAS.slice().sort(function(x,y){ return x.iso < y.iso ? 1 : -1; }).forEach(function(n){
      n.temas.forEach(function(t){ if (listo(t) && orden.indexOf(t) < 0) orden.push(t); });
    });
    LISTA.forEach(function(t){ if (listo(t.id) && orden.indexOf(t.id) < 0) orden.push(t.id); });
    return orden;
  }
  /* botón «Esto me importa. ¿Qué puedo hacer?» (igual al de las páginas de desafío). En el inicio lleva a la sección «¿Qué puedo hacer?» de la noticia. */
  /* destino del botón: la parte «¿Qué puedo hacer?» (#p3) del primer desafío ya escrito de la noticia, igual que el botón de esa página.
     Si ninguno de sus desafíos está escrito todavía, la sección «¿Qué puedo hacer?» de la propia noticia. */
  function destinoQueHacer(n, enLaNoticia){
    if (n.evidencia) return enLaNoticia ? '#que-hacer' : '#/noticia/' + n.id + '?ir=que-hacer';
    var x = n.temas.filter(function(t){ return PAGINAS[ALIAS_T[t] || t]; })[0];
    if (x) return 'desafio/' + PAGINAS[ALIAS_T[x] || x] + '.html#p3';
    return enLaNoticia ? '#que-hacer' : '#/noticia/' + n.id + '?ir=que-hacer';
  }
  function botonQueHacer(href){
    return '<p class="i2-ir"><a href="' + href + '"><span class="i2-ir-txt"><em>Esto me importa.</em><b>¿Qué puedo hacer?</b></span><span class="i2-ir-f" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg></span></a></p>';
  }
  function vistaInicio(){
    /* 18 dic 2026: abre con las noticias del último día (la principal grande y las demás al lado), una cinta con las anteriores y después las causas */
    var ns = VIGENTES.slice(), dia = ns.length ? ns[0].iso : '';
    var delDia = ns.filter(function(n){ return n.iso === dia; });
    var lado = delDia.slice(1, 4); ns.forEach(function(n){ if (lado.length < 3 && n.iso !== dia) lado.push(n); });
    var cinta = ns.filter(function(n){ return delDia.indexOf(n) < 0 && lado.indexOf(n) < 0; }).slice(0, 12);
    function causaDe(n){ var t = tema(n.temas[0]); return t ? area(t.areas[0]) : null; }
    function desafio(n){ var t = tema(n.temas[0]); return t ? '<a class="i2-dp" href="#/tema/' + t.id + '"><small>Desafío</small><b>' + esc(t.n) + '</b><span aria-hidden="true">→</span></a>' : ''; }
    var p = delDia[0];
    var cp = p && causaDe(p);
    /* la noticia y su desafío son dos enlaces distintos: el desafío lleva directo a su página */
    var principal = p ? '<article class="i2-hp i2-a-' + (cp ? cp.c : 'coral') + '"><a class="i2-hp-a" href="#/noticia/' + p.id + '">' +
      '<span class="i2-hp-img"><img src="' + esc(p.img) + '" alt=""' + (p.pos ? ' style="object-position:' + esc(p.pos) + '"' : '') + ' loading="eager"><span class="i2-hp-causa">' + esc(cp ? cp.n : '') + '</span></span>' +
      '<span class="i2-hp-txt"><h2 id="hoyTit">' + esc(p.t) + '</h2><span class="i2-hp-g">' + esc(p.gancho) + '</span>' +
      '</span></a><div class="i2-hp-acc">' + botonQueHacer(destinoQueHacer(p)) + desafio(p) + '</div></article>' : '';
    var col = '<div class="i2-hl"><p class="i2-hl-t">' + 'Más noticias' + '</p>' + lado.map(function(n){
      var c = causaDe(n);
      return '<a class="i2-hl-n" href="#/noticia/' + n.id + '"><img src="' + esc(n.img) + '" alt="" loading="lazy"><span><i class="i2-a-' + (c ? c.c : 'coral') + '">' + esc(c ? c.n : '') + '</i><b>' + esc(n.t) + '</b></span></a>';
    }).join('') + '<a class="i2-hl-todas" href="#/noticias">Todas las noticias</a></div>';
    var tira = cinta.map(function(n){ return '<a href="#/noticia/' + n.id + '">' + esc(n.t) + '</a><span aria-hidden="true">+1</span>'; }).join('');
    var htmlCinta = cinta.length ? '<nav class="i2-cinta" aria-label="Noticias anteriores"><div class="i2-cinta-in">' + tira + '<span class="i2-cinta-dup" aria-hidden="true">' + tira.replace(/<a /g, '<a tabindex="-1" ') + '</span></div></nav>' : '';
    return window.INICIO_HTML.replace('<!--LO_ULTIMO-->', '<div class="i2-hoy-grid">' + principal + col + '</div>').replace('<!--CINTA-->', htmlCinta);
  }
  function vistaMinga(){ return window.MINGA_HTML || vistaNoEncontrada(); }
  function activarInicio(){
    var box = document.getElementById('smMedia'); if (!box) return;
    var like = document.getElementById('smLike'), imgs = [].slice.call(box.querySelectorAll('.i2-sm-img')), dots = [].slice.call(document.querySelectorAll('#smPuntos button')), i = Math.floor(Math.random() * imgs.length);
    imgs.forEach(function(im, k){ im.classList.toggle('i2-on', k === i); if (k === i) im.loading = 'eager'; });
    dots.forEach(function(d, k){ d.classList.toggle('i2-on', k === i); });
    function ubicar(){
      var im = imgs[i], W = box.clientWidth, H = box.clientHeight, w = +im.dataset.w, h = +im.dataset.h;
      var c = im.dataset.cara.split(',').map(Number), m = im.dataset.mano.split(',').map(Number);
      var sc = Math.max(W / w, H / h), rw = w * sc, rh = h * sc, ox = (W - rw) * c[0], oy = (H - rh) * c[1];
      var x = ox + m[0] * rw, y = oy + m[1] * rh;
      like.querySelector('em').textContent = im.dataset.txt;
      like.classList.toggle('i2-izq', x + like.offsetWidth + 40 > W);
      like.style.left = x + 'px'; like.style.top = Math.max(like.offsetHeight + 30, y) + 'px';
    }
    function ir(n){
      like.classList.remove('i2-on');
      setTimeout(function(){
        imgs[i].classList.remove('i2-on'); i = (n + imgs.length) % imgs.length; imgs[i].classList.add('i2-on');
        dots.forEach(function(d, j){ d.classList.toggle('i2-on', j === i); }); ubicar();
        setTimeout(function(){ like.classList.add('i2-on'); }, 600);
      }, 300);
    }
    dots.forEach(function(d, j){ d.onclick = function(){ ir(j); reiniciar(); }; });
    var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function reiniciar(){
      clearInterval(window.__smT);
      if (!quieto) window.__smT = setInterval(function(){
        if (!document.getElementById('smMedia')) { clearInterval(window.__smT); return; }
        if (!document.hidden) ir(i + 1);
      }, 6000);
    }
    ubicar(); setTimeout(function(){ like.classList.add('i2-on'); }, 500); reiniciar();
    window.__smU = ubicar;
    if (!window.__smRZ){ window.__smRZ = true; addEventListener('resize', function(){ if (document.getElementById('smMedia') && window.__smU) window.__smU(); }, {passive:true}); }
  }
  function panelHoy(id){
    var t = tema(id); if (!t) return '';
    var a = D[t.id].hoy[0];
    return '<aside class="portada-hoy" aria-labelledby="ph-t"><h2 id="ph-t">Para partir ahora</h2>' +
      '<p class="ph-accion"><span class="accion-tiempo">' + esc(a.tiempo) + '</span>' + esc(a.t) + '</p>' +
      '<p class="ph-tema">Del desafío ' + esc(t.n.toLowerCase()) + '.</p>' +
      '<a class="ph-ir" href="#/tema/' + t.id + '">Ver las tres acciones ' + ICO.flecha + '</a>' +
      '<a class="ph-mas" href="#areas">O mira otros desafíos</a></aside>';
  }
  function fotoArea(id){
    var f = window.FOTOS_AREA && window.FOTOS_AREA[id];
    if (f) return f;
    var t = LISTA.find(function(x){ return x.areas[0] === id && listo(x.id); }) || LISTA.find(function(x){ return x.areas.indexOf(id) > -1 && listo(x.id); });
    return t ? (fotosDe(t.id)[1] || fotosDe(t.id)[0]) : null;
  }
  function tarjetaArea(a){
    return '<a class="area-foto c-' + a.c + '" href="#/area/' + a.id + '">' + foto(fotoArea(a.id), 'area-foto-img') + '<span class="area-foto-n">' + esc(a.n) + '</span></a>';
  }
  function tarjetaDesafio(t, a){
    var f = fotosDe(t.id)[0], ok = listo(t.id);
    return '<a class="area-foto desafio-foto c-' + (ok ? colorTema(t.id) : a.c) + '" href="#/tema/' + t.id + '">' + (f ? foto(f, 'area-foto-img') : '<span class="area-foto-img"></span>') +
      '<span class="area-foto-n">' + esc(t.n) + (ok ? '' : '<small>En preparación</small>') + '</span></a>';
  }
  function areasHTML(){
    return '<div class="areas">' + AREAS.map(function(a){
      var ts = LISTA.filter(function(t){ return t.areas.indexOf(a.id) > -1; });
      ts.sort(function(x,y){ return (listo(y.id)?1:0) - (listo(x.id)?1:0); });
      return '<article class="area c-' + a.c + '"><div class="area-cab"><span class="area-punto"></span><h3><a href="#/area/' + a.id + '">' + esc(a.n) + '</a></h3></div>' +
        '<p class="area-frase">' + esc(a.frase) + '</p><ul>' + ts.map(function(t){
          return listo(t.id) ? '<li><a href="#/tema/' + t.id + '">' + esc(t.n) + '<em>Listo</em></a></li>'
                             : '<li><a href="#/tema/' + t.id + '" style="color:#6f695e;font-weight:500">' + esc(t.n) + '<em>En preparación</em></a></li>';
        }).join('') + '</ul></article>';
    }).join('') + '</div>';
  }
  function vistaTemas(){
    return '<section class="portada envoltura" style="padding-bottom:8px"><h1 class="titulo">Causas</h1></section>' +
      '<section class="envoltura" style="padding-bottom:96px"><div class="areas-fotos">' + AREAS.map(tarjetaArea).join('') + '</div></section>';
  }
  /* organizaciones de una causa: se reparten entre sus desafíos, sin repetir sitio, hasta 9 (15 dic 2026) */
  function orgsCausaHTML(ts){
    var OD = window.ORGS_DESAFIOS || {}, listas = ts.map(function(t){
      return (OD[t.id] || (D[t.id] && D[t.id].orgs) || []).map(function(o){ return {n:o.n, url:o.url, dom:o.dom || dominio(o.url)}; });
    }), vistos = {}, out = [], i = 0, quedan = true;
    while (out.length < 9 && quedan){
      quedan = false;
      listas.forEach(function(l){ if (i < l.length){ quedan = true; var o = l[i]; if (out.length < 9 && !vistos[o.dom]){ vistos[o.dom] = 1; out.push(o); } } });
      i++;
    }
    var buscar = '<a class="oc-todas" href="organizaciones.html">Busca más organizaciones por región y comuna ' + ICO.flecha + '</a>';
    return '<section class="envoltura area-orgs"><div class="al-cab"><h2 class="titulo-2">Organizaciones que ya están en esto</h2></div>' +
      (out.length ? '<div class="oc-grid">' + out.map(function(o){
        return '<a class="oc" href="' + esc(o.url) + '" target="_blank" rel="noopener">' + logoOrg({n:o.n, url:'https://' + o.dom}) + '<span class="oc-txt"><span class="oc-n">' + esc(o.n) + '</span><span class="oc-d">' + esc(o.dom) + '</span></span></a>';
      }).join('') + '</div>' : '') + buscar + '</section>';
  }
  function vistaArea(id){
    var a = area(id); if (!a) return vistaNoEncontrada();
    var ts = LISTA.filter(function(t){ return t.areas.indexOf(id) > -1; });
    var listos = ts.filter(function(t){ return listo(t.id); });
    var prep = ts.filter(function(t){ return !listo(t.id); });
    var ns = NOTICIAS.filter(function(n){ return n.temas.some(function(x){ return ts.some(function(t){ return t.id === x; }); }); });
    var f = fotoArea(id);
    function n2(i){ return (i < 9 ? '0' : '') + (i + 1); }
    return '<section class="area-cab-foto c-' + a.c + '"><div class="area-cab-txt"><nav class="migas-area" aria-label="Estás en"><a href="#/temas">Causas</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(a.n) + '</span></nav><h1 class="titulo">' + esc(a.n) + '</h1><p class="bajada">' + esc(a.frase) + '</p></div>' +
        (f ? '<div class="area-cab-img">' + foto(f, '', 'eager') + '</div>' : '') + '</section>' +
      (a.intro ? '<section class="envoltura area-intro"><p>' + esc(a.intro) + '</p></section>' : '') +
      (function(){
        var prin = ts.filter(function(t){ return t.areas[0] === id; }), otros = ts.filter(function(t){ return t.areas[0] !== id; });
        function filas(l){ return '<ol class="al-filas">' + l.map(function(t, i){
          return '<li><a class="al-fila" href="#/tema/' + t.id + '"><span class="al-num">' + n2(i) + '</span><span class="al-txt"><span class="al-n">' + esc(t.n) + '</span>' +
            (t.d ? '<span class="al-d">' + esc(t.d) + '</span>' : '') + '</span><span class="al-ir">' + ICO.flecha + '</span></a></li>'; }).join('') + '</ol>'; }
        return '<section class="envoltura area-lista c-' + a.c + '"><div class="al-cab"><h2 class="titulo-2">Desafíos</h2><span class="al-cuenta">' + prin.length + '</span></div>' + filas(prin) +
          (otros.length ? '<div class="al-cab al-cab-2"><h2 class="titulo-2">También tocan esta causa</h2><span class="al-cuenta">' + otros.length + '</span></div>' + filas(otros) : '') + '</section>';
      })() +
      orgsCausaHTML(ts) +
      (ns.length ? '<section class="bloque envoltura"><div class="bloque-cab"><h2 class="titulo-2">Noticias de esta causa</h2></div><div class="noticias">' + ns.map(tarjetaNoticia).join('') + '</div></section>' : '');
  }
  function vistaTema(id){
    var t = tema(id); if (!t) return vistaNoEncontrada();
    var d = D[id];
    if (!d) return vistaPreparacion(t);
    var c = colorTema(id);
    var ns = noticiasDe(id);
    var hs = hechas(id);
    var idx = [];

    var migas = migasTema(t);

    var R = (window.REFLEXION || {})[id] || {};
    var f0 = fotosDe(id)[R.foto || 0];
    var otras = fotosDe(id).filter(function(f){ return f !== f0; });

    var apertura = '<section class="apertura" aria-labelledby="tema-t"><div class="apertura-in">' + migas +
      '<h1 class="apertura-titulo" id="tema-t">' + esc(t.n) + '</h1>' +
      '<div class="escena">' + (R.escena || [d.bajada]).map(function(p){ return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '</div>' + (f0 ? '<figure class="apertura-foto">' + foto(f0, '', 'eager') + '</figure>' : '') + '</section>';

    var dato = '<section class="dato-central" aria-label="Lo que está pasando"><div class="dato-in c-' + c + '"><p class="dato-n">' + esc(d.cifra.n) + '</p>' +
      '<div><p class="dato-t">' + esc(d.cifra.t) + '</p><p class="dato-f">' + esc(d.cifra.f) + '</p></div></div>' +
      '<p class="dato-importa">' + esc(d.importa) + '</p></section>';

    var pausa = R.cita ? '<section class="pausa" aria-label="Para pensar"><figure><blockquote><p>' + esc(R.cita.t) + '</p></blockquote>' +
      '<figcaption>' + esc(R.cita.quien) + (R.cita.obra ? ', <cite>' + esc(R.cita.obra) + '</cite>' : '') + '</figcaption></figure></section>' : '';

    var hoy = '<section class="hoy llamado' + (hs.length === d.hoy.length ? ' completa' : '') + '" id="hoy" aria-labelledby="hoy-t"><div class="llamado-in">' +
      '<h2 id="hoy-t">' + esc(R.llamado || 'Te necesitan.') + '</h2>' +
      (R.quien ? '<p class="llamado-quien">' + esc(R.quien) + '</p>' : '') +
      '<p class="llamado-suma">' + esc(window.REFLEXION_SUMA || '') + '</p>' +
      '<h3 class="paso-t">Tu primer paso</h3>' +
      '<p class="hoy-sub">Tres cosas concretas, con respaldo, de la más simple a la que pide un poco más. Márcalas cuando las hagas.</p>' +
      '<ol class="hoy-lista">' + d.hoy.map(function(a, i){
        var on = hs.indexOf(i) > -1;
        return '<li class="accion' + (on ? ' hecha' : '') + '"><label class="accion-fila"><input type="checkbox" data-i="' + i + '"' + (on ? ' checked' : '') + '>' +
          '<span class="check">' + ICO.check + '</span><span class="accion-t"><span class="accion-tiempo">' + esc(a.tiempo) + '</span>' + esc(a.t) + '</span></label>' +
          '<p class="accion-d">' + esc(a.d) + '</p></li>';
      }).join('') + '</ol>' +
      '<div class="hoy-logro" role="status"><p>Lo hiciste. Ya eres parte. Si quieres seguir, más abajo hay formas de ayudar para esta semana, este mes y para sumarte a una organización.</p></div>' +
      '<div class="hoy-pie"><p class="hoy-estado" id="hoyEstado"></p><a class="pildora" href="#mas">¿Quieres hacer más?</a></div>' +
    '</div></section>';

    var ayuda = d.ayuda ? '<aside class="ayuda" aria-label="Ayuda inmediata"><div class="envoltura"><p class="ayuda-t">Si necesitas ayuda ahora</p><ul>' +
      d.ayuda.map(function(x){ return '<li><a href="tel:' + x.n.replace(/\D/g,'') + '">' + esc(x.n) + '</a><span><b>' + esc(x.t) + '</b>. ' + esc(x.d) + '</span></li>'; }).join('') + '</ul></div></aside>' : '';


    var caps = d.capitulos.map(function(cp, i){
      idx.push({id: cp.id, t: cp.titulo});
      return '<section class="capitulo c-' + c + '" id="' + cp.id + '"><div class="capitulo-cab"><span class="parte" aria-hidden="true">' + (i+1) + '</span><h2>' + esc(cp.titulo) + '</h2></div>' +
        cp.bloques.map(bloque).join('') + '</section>' +
        ((i === 0 || i === 2) && otras[i ? 1 : 0] ? '<figure class="foto-cap">' + foto(otras[i ? 1 : 0], '') + '</figure>' : '');
    }).join('');
    idx.push(null);
    idx.push({id:'mas', t:'¿Quieres hacer más?'});
    if (d.orgs) idx.push({id:'organizaciones', t:'Organizaciones'});
    idx.push({id:'profundizar', t:'Para profundizar'});
    idx.push({id:'dudas', t:'Dudas frecuentes'});
    if (ns.length) idx.push({id:'noticias', t:'Noticias relacionadas'});

    var indice = '<nav class="indice" aria-label="Índice del desafío"><p class="indice-t">En este desafío</p><ol>' + idx.map(function(x){
      return x ? '<li><a href="#' + x.id + '" data-ancla="' + x.id + '">' + esc(x.t) + '</a></li>' : '<li class="sep" aria-hidden="true"></li>';
    }).join('') + '</ol></nav>';

    var niveles = ['Esta semana','Este mes','Súmate'];
    var mas = '<section class="seccion mas" id="mas"><div class="envoltura"><div class="seccion-cab"><h2 class="titulo-2">¿Quieres hacer más?</h2><p>Acciones con evidencia de que ayudan, ordenadas de menos a más compromiso.</p></div>' +
      '<div class="niveles">' + niveles.map(function(nv){
        var xs = d.mas.filter(function(m){ return m.nivel === nv; }); if (!xs.length) return '';
        return '<div class="nivel"><h3 class="nivel-t">' + nv + '</h3>' + xs.map(function(m){
          return '<article><h3>' + esc(m.t) + '</h3><p>' + esc(m.d) + '</p>' + (m.link ? '<a href="' + esc(m.link) + '" target="_blank" rel="noopener">' + esc(m.linkT || dominio(m.link)) + '</a>' : '') + '</article>';
        }).join('') + '</div>';
      }).join('') + '</div></div></section>';

    var orgs = d.orgs ? '<section class="seccion" id="organizaciones"><div class="envoltura"><div class="seccion-cab"><h2 class="titulo-2">Organizaciones que ya trabajan en esto</h2><p>Minga Social no intermedia: entra directo a su sitio para sumarte o informarte.</p></div><div class="orgs">' +
      d.orgs.map(function(o){ return '<a class="org" href="' + esc(o.url) + '" target="_blank" rel="noopener">' + logoOrg(o) + '<div><h3>' + esc(o.n) + '</h3><p>' + esc(o.d) + '</p><span class="org-url">' + esc(dominio(o.url)) + '</span></div></a>'; }).join('') +
      '</div></div></section>' : '';

    var prof = '<section class="seccion profundizar" id="profundizar"><div class="envoltura"><div class="seccion-cab"><h2 class="titulo-2">Para profundizar</h2><p>Charlas, estudios y libros para entender mejor el desafío. Cada uno con una reseña breve.</p></div>' +
      ((d.videos||[]).length ? '<h3 class="prof-t">Para ver</h3><div class="videos">' + d.videos.map(tarjetaVideo).join('') + '</div>' : '') +
      ((d.lecturas||[]).length ? '<h3 class="prof-t">Para leer</h3><div class="lecturas">' + d.lecturas.map(tarjetaLectura).join('') + '</div>' : '') +
      '</div></section>';

    var dudas = '<section class="seccion dudas" id="dudas"><div class="envoltura"><h2 class="titulo-2">Dudas frecuentes</h2><div class="faq">' +
      d.faq.map(function(f){ return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('') + '</div></div></section>';

    var rel = ns.length ? '<section class="seccion relacionadas" id="noticias"><div class="envoltura"><div class="seccion-cab"><h2 class="titulo-2">Noticias relacionadas</h2><p>Todas las noticias de Minga Social que tocan este desafío, de la más reciente a la más antigua.</p></div><div class="noticias">' + ns.map(tarjetaNoticia).join('') + '</div></div></section>' : '';

    var fuentes = '<section class="fuentes envoltura"><details><summary>Fuentes de este desafío (' + d.fuentes.length + ')</summary><ol>' +
      d.fuentes.map(function(f){ return '<li><a href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(f.t) + '</a></li>'; }).join('') +
      '</ol><p class="nota-fuentes">Las cifras llevan su fuente en el texto. Si encuentras un error, avísanos.</p></details></section>';

    return '<div class="entra">' + apertura + '</div>' + ayuda + dato + pausa + hoy +
      '<div class="entender envoltura"><h2 class="titulo-2">Para entenderlo mejor</h2></div>' +
      '<div class="envoltura cuerpo">' + indice + '<div>' + caps + '</div></div>' +
      mas + orgs + prof + dudas + rel + fuentes;
  }

  function bloque(b){
    if (b.p) return '<p>' + esc(b.p) + '</p>';
    if (b.lista) return '<ul>' + b.lista.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    if (b.cifra) return '<figure class="dato c-' + (b.cifra.c || 'negro') + '"><span class="n">' + esc(b.cifra.n) + '</span><p class="t">' + esc(b.cifra.t) + '</p><p class="f">' + esc(b.cifra.f) + '</p></figure>';
    if (b.cita) return '<figure class="cita"><blockquote>' + esc(b.cita.t) + '</blockquote><figcaption><b>' + esc(b.cita.quien) + '</b>, ' + esc(b.cita.cargo) + (b.cita.cuando ? ' (' + esc(b.cita.cuando) + ')' : '') + '</figcaption></figure>';
    return '';
  }

  function migasTema(t){
    var a = area(t.areas[0]);
    return '<nav class="migas-area migas-tema" aria-label="Estás en"><a href="#/temas">Causas</a><span aria-hidden="true">›</span><a href="#/area/' + a.id + '">' + esc(a.n) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(t.n) + '</span></nav>';
  }
  function vistaPreparacion(t){
    var a = area(t.areas[0]); var ns = noticiasDe(t.id);
    return '<section class="ficha-tema c-' + a.c + '" style="min-height:0"><div class="envoltura" style="padding:0">' +
      migasTema(t) +
      '<h1 class="titulo">' + esc(t.n) + '</h1><p class="bajada">Estamos preparando este desafío a fondo, con lo que puedes hacer tú y la evidencia que lo respalda.</p></div></section>' +
      (ns.length ? '<section class="bloque envoltura"><div class="bloque-cab"><h2 class="titulo-2">Mientras tanto, empieza por aquí</h2><p>Cada noticia trae algo que puedes hacer hoy.</p></div><div class="noticias">' + ns.map(tarjetaNoticia).join('') + '</div></section>'
        : '<section class="prep envoltura"><p>Mientras tanto, revisa los desafíos que ya están listos.</p><a class="pildora llena" href="#/">Ver desafíos listos</a></section>');
  }

  /* ======================================================
     NOTICIAS
     ====================================================== */
  function causasDeNoticia(n){ var cs = []; n.temas.forEach(function(id){ var t = tema(id); if (t) t.areas.forEach(function(a){ if (cs.indexOf(a) < 0) cs.push(a); }); }); return cs; }
  function vistaNoticias(q){
    var causas = AREAS.filter(function(a){ return NOTICIAS.some(function(n){ return causasDeNoticia(n).indexOf(a.id) > -1; }); });
    return '<section class="portada envoltura" style="padding-bottom:28px"><h1 class="titulo">Noticias</h1><p class="bajada">Cada noticia lleva a uno o más desafíos, y en cada desafío está lo que puedes hacer.</p></section>' +
      '<section class="envoltura" style="padding-bottom:96px">' +
        '<form class="buscador-noticias" id="fNot" role="search" onsubmit="return false">' +
          '<label>Causa<select id="fNotCausa"><option value="">Todas las causas</option>' + causas.map(function(a){ return '<option value="' + a.id + '"' + (q.causa === a.id ? ' selected' : '') + '>' + esc(a.n) + '</option>'; }).join('') + '</select></label>' +
          '<label>Palabra o desafío<input id="fNotQ" type="search" autocomplete="off" placeholder="Ej.: soledad, colegio, cuidadoras" value="' + esc(q.q || '') + '"></label>' +
        '</form>' +
        '<p class="buscador-cuenta" id="fNotCuenta" aria-live="polite"></p>' +
        '<div class="noticias" id="fNotLista">' + NOTICIAS.map(function(n){
          var texto = norm([n.t, n.gancho].concat(n.tags || []).concat(n.temas.map(function(id){ var t = tema(id); return t ? t.n : ''; })).join(' '));
          return tarjetaNoticia(n).replace('<a class="noticia"', '<a class="noticia" data-causas="' + causasDeNoticia(n).join(' ') + '" data-texto="' + esc(texto) + '"');
        }).join('') + '</div>' +
        '<p class="buscador-vacio" id="fNotVacio" hidden>No hay noticias con esa búsqueda. Prueba con otra palabra o con otra causa.</p>' +
      '</section>';
  }
  function activarNoticias(){
    var sel = document.getElementById('fNotCausa'), inp = document.getElementById('fNotQ'), cuenta = document.getElementById('fNotCuenta'), vacio = document.getElementById('fNotVacio'), tm;
    var tarjetas = [].slice.call(document.querySelectorAll('#fNotLista .noticia'));
    function pintar(){
      var c = sel.value, pal = norm(inp.value).trim().split(/\s+/).filter(Boolean), n = 0;
      tarjetas.forEach(function(el){
        var ok = (!c || (' ' + el.dataset.causas + ' ').indexOf(' ' + c + ' ') > -1) && pal.every(function(w){ return el.dataset.texto.indexOf(w) > -1; });
        el.hidden = !ok; if (ok) n++;
      });
      cuenta.textContent = (c || pal.length) ? n + (n === 1 ? ' noticia' : ' noticias') : NOTICIAS.length + ' noticias';
      vacio.hidden = n > 0;
      var h = '#/noticias' + ((c || inp.value) ? '?' + [c ? 'causa=' + c : '', inp.value ? 'q=' + encodeURIComponent(inp.value) : ''].filter(Boolean).join('&') : '');
      if (location.hash !== h) history.replaceState(null, '', h);
    }
    sel.onchange = pintar; inp.oninput = function(){ clearTimeout(tm); tm = setTimeout(pintar, 150); };
    pintar();
  }
  function vistaNoticia(id){
    /* 18 dic 2026: página de noticia con el diseño del nuevo inicio. Orden: causa y fecha, título, gancho,
       «Haz esto hoy», foto, «Qué pasó» en párrafos, los desafíos (los escritos con foto y su primera acción) y más noticias. */
    var n = NOTICIAS.find(function(x){ return x.id === id; }); if (!n) return vistaNoEncontrada();
    var t0 = tema(n.temas[0]), c0 = t0 ? area(t0.areas[0]) : null;
    var frases = String(n.que).split(/(?<=[.»”])\s+(?=[A-ZÁÉÍÓÚÑ«“¿¡])/), parrafos = [], buf = '';
    frases.forEach(function(f){ buf = buf ? buf + ' ' + f : f; if (buf.length > 200){ parrafos.push(buf); buf = ''; } });
    if (buf) parrafos.push(buf);
    function desafio(x, k){
      var t = tema(x); if (!t) return '';
      var c = colorTema(x), acc = (window.ACCIONES || []).find(function(a){ return a.tema === t.id; });
      if (listo(x)) return '<a class="i2-nd i2-a-' + c + '" href="#/tema/' + x + '">' + foto(fotosDe(x)[0], 'i2-nd-foto') +
        '<span class="i2-nd-txt"><small>Es parte del desafío</small><b>' + esc(t.n) + '</b><span class="i2-nd-d">' + esc(n.puente && !k ? n.puente : t.d) + '</span>' +
        (acc && !n.evidencia ? '<span class="i2-nd-acc"><i>Otra cosa que puedes hacer</i>' + esc(acc.t) + '</span>' : '') +
        '<span class="i2-nd-ir">Ver el desafío <span aria-hidden="true">→</span></span></span></a>';
      return '<a class="i2-hd" href="#/tema/' + x + '"><small>Es parte del desafío</small><b>' + esc(t.n) + '</b><span class="i2-hd-f" aria-hidden="true">→</span><span class="i2-hd-p">Pronto lo explicamos a fondo; mientras, ahí están las noticias que lo tocan.</span></a>';
    }
    /* formato del 23 dic 2026: qué pasó, por qué te importa, qué puedes hacer hoy con la evidencia que lo respalda, y el desafío */
    function cuerpoNuevo(){
      var e = n.evidencia;
      function enlace(f){ return '<a href="' + esc(f.u) + '" target="_blank" rel="noopener">' + esc(f.n) + '</a>'; }
      return '<div class="i2-col i2-nn-txt"><h2 class="i2-kick">Qué pasó</h2><p>' + esc(n.que) + '</p>' +
        (n.fuente ? '<p class="i2-nn-fuente">Fuente: ' + enlace(n.fuente) + '</p>' : '') +
        '<h2 class="i2-kick">Por qué te importa</h2><p>' + esc(n.importa) + '</p></div>' +
        '<section class="i2-col i2-nn-hacer" id="que-hacer"><h2>¿Qué puedes hacer hoy?</h2>' +
          '<p class="i2-nn-accion">' + esc(n.hoy) + '</p><p>' + esc(n.como) + '</p>' +
          '<div class="i2-nn-ev"><h3>Por qué sirve</h3><p>' + esc(e.t) + '</p><p>' + esc(e.limite) + '</p><p class="i2-nn-fuente">Estudio: ' + enlace(e) + '</p></div></section>' +
        '<section class="i2-ancho i2-nn-des"><h2>Si quieres hacer más</h2><div class="i2-nn-des-l">' + n.temas.map(desafio).join('') + '</div></section>';
    }
    var otras = VIGENTES.filter(function(x){ return x.id !== n.id && x.temas.some(function(t){ return n.temas.indexOf(t) > -1; }); });
    VIGENTES.forEach(function(x){ if (otras.length < 3 && x.id !== n.id && otras.indexOf(x) < 0) otras.push(x); });
    otras = otras.slice(0, 3);
    return '<article class="ini2 i2-nota">' +
      '<header class="i2-ancho i2-nn-cab"><div><p class="i2-nn-meta">' + (c0 ? '<span class="i2-nn-causa i2-a-' + c0.c + '">' + esc(c0.n) + '</span>' : '') + '<span>' + fecha(n.iso) + '</span></p>' +
        '<h1>' + esc(n.t) + '</h1><p class="i2-nn-g">' + esc(n.gancho) + '</p>' +
        botonQueHacer(destinoQueHacer(n, true)) + '</div>' +
        '<figure class="i2-nn-foto"><img src="' + esc(n.img) + '" alt=""></figure></header>' +
      (n.evidencia ? cuerpoNuevo() :
      '<div class="i2-col i2-nn-txt"><p class="i2-kick">Qué pasó</p><p>' + esc(parrafos[0] || '') + '</p>' +
        (parrafos.length > 1 ? '<details class="i2-nn-mas-txt"><summary><span class="i2-lm-a">Leer más</span><span class="i2-lm-c">Leer menos</span></summary>' + parrafos.slice(1).map(function(x){ return '<p>' + esc(x) + '</p>'; }).join('') + '</details>' : '') + '</div>' +
      '<section class="i2-ancho i2-nn-des" id="que-hacer"><h2>¿Qué puedo hacer?</h2>' +
        '<p class="i2-hp-hoy i2-nn-hoy"><b>Empieza hoy</b>' + esc(n.hoy) + '</p>' +
        '<p class="i2-nn-des-int">¿Quieres hacer más? Esta noticia es parte de ' + (n.temas.length > 1 ? 'estos desafíos' : 'este desafío') + ', y ahí encuentras otras formas de ayudar.</p>' +
        '<div class="i2-nn-des-l">' + n.temas.map(desafio).join('') + '</div></section>') +
      (otras.length ? '<section class="i2-ancho i2-nn-mas"><h2>Más noticias</h2><div class="i2-nts">' + otras.map(function(x){
        var t = tema(x.temas[0]);
        return '<a class="i2-nt" href="#/noticia/' + x.id + '"><img src="' + esc(x.img) + '" alt="" loading="lazy"><p class="i2-f">' + fecha(x.iso) + '</p><h3>' + esc(x.t) + '</h3><p>' + esc(x.gancho) + '</p>' + (t ? '<p class="i2-d">' + esc(t.n) + '</p>' : '') + '</a>';
      }).join('') + '</div><p class="i2-todas"><a href="#/noticias">Todas las noticias</a></p></section>' : '') +
      '</article>';
  }


  /* ======================================================
     BUSCADOR
     ====================================================== */
  var INDICE = null;
  /* palabras con que la gente busca un desafío y que no están en su nombre */
  var SINONIMOS = {'violencia-colegios':['Acoso escolar, bullying'], 'pantallas':['Celular, ciberacoso, ciberbullying'], 'proyecto-de-vida':['Mentoría']};
  function armarIndice(){
    INDICE = [];
    /* Lo que se busca de cada desafío sale de su página actual (nombre, descripción, acciones y organizaciones), no de los textos antiguos de js/temas. */
    LISTA.forEach(function(t){
      var txt = [t.n, t.d].concat(
        (window.ACCIONES || []).filter(function(a){ return a.tema === t.id; }).map(function(a){ return a.t + '. ' + a.r; }),
        ((window.ORGS_DESAFIOS || {})[t.id] || []).map(function(o){ return o.n + (o.d ? '. ' + o.d : ''); }),
        SINONIMOS[t.id] || []).join(' ');
      INDICE.push({tipo:'tema', id:t.id, t:t.n, txt:txt, resumen:t.d, url:'#/tema/' + t.id});
    });
    NOTICIAS.forEach(function(n){ INDICE.push({tipo:'noticia', id:n.id, t:n.t, txt:n.t + ' ' + n.gancho + ' ' + n.que + ' ' + n.hoy, resumen:n.gancho, url:'#/noticia/' + n.id}); });
  }
  function fragmento(txt, q){
    var nt = norm(txt), i = nt.indexOf(q); if (i < 0) return '';
    var a = Math.max(0, i - 70), b = Math.min(txt.length, i + q.length + 110);
    return (a ? '…' : '') + esc(txt.slice(a, i)) + '<mark>' + esc(txt.slice(i, i + q.length)) + '</mark>' + esc(txt.slice(i + q.length, b)) + (b < txt.length ? '…' : '');
  }
  function buscar(q){
    if (!INDICE) armarIndice();
    var nq = norm(q).trim(); if (nq.length < 2) return null;
    var palabras = nq.split(/\s+/);
    return INDICE.map(function(r){
      var nt = norm(r.txt), nti = norm(r.t);
      if (!palabras.every(function(p){ return nt.indexOf(p) > -1; })) return null;
      var score = palabras.reduce(function(s,p){ return s + (nti.indexOf(p) > -1 ? 10 : 0) + (nt.split(p).length - 1); }, 0);
      return {r:r, s:score, frag: fragmento(r.txt.replace(/\s+/g,' '), palabras[0])};
    }).filter(Boolean).sort(function(a,b){ return b.s - a.s; });
  }
  function vistaBuscar(q){
    var v = q.q || '';
    return '<section class="buscador envoltura"><h1 class="titulo">Buscar</h1>' +
      '<label class="campo-buscar">' + ICO.lupa + '<span class="oculto">Buscar en desafíos y noticias</span><input id="q" type="search" autocomplete="off" placeholder="Soledad, bullying, acogida…" value="' + esc(v) + '"></label></section>' +
      '<section class="resultados envoltura" id="resultados" aria-live="polite"></section>';
  }
  function pintarResultados(q){
    var cont = document.getElementById('resultados'); if (!cont) return;
    var rs = buscar(q);
    if (rs === null){
      cont.innerHTML = '<p class="vacio">Busca por desafío, palabra o lugar. Prueba con:</p><div class="sugerencias">' +
        ['familia de acogida','soledad','bullying','leer en voz alta','celular','mentoría'].map(function(s){ return '<button class="filtro" type="button" data-sug="' + s + '">' + s + '</button>'; }).join('') + '</div>';
      return;
    }
    if (!rs.length){ cont.innerHTML = '<p class="vacio">No encontramos «' + esc(q) + '». Prueba con una palabra más corta o revisa la lista de desafíos.</p><a class="pildora" href="#/temas">Ver todos los desafíos</a>'; return; }
    var ts = rs.filter(function(x){ return x.r.tipo === 'tema'; }), ns = rs.filter(function(x){ return x.r.tipo === 'noticia'; });
    function grupo(t, xs){ return xs.length ? '<div class="res-grupo"><h2>' + t + ' (' + xs.length + ')</h2>' + xs.map(function(x){ return '<a class="res" href="' + x.r.url + '"><h3>' + esc(x.r.t) + '</h3><p>' + (x.frag || esc(x.r.resumen)) + '</p></a>'; }).join('') + '</div>' : ''; }
    cont.innerHTML = grupo('Desafíos', ts) + grupo('Noticias', ns);
  }

  function vistaNoEncontrada(){
    return '<section class="prep envoltura"><h1 class="titulo">No está aquí</h1><p>La página que buscas no existe o cambió de dirección.</p><a class="pildora llena" href="#/">Ir al inicio</a></section>';
  }

  /* ======================================================
     ROUTER
     ====================================================== */
  function ruta(){
    var h = location.hash.replace(/^#/, '') || '/';
    if (h.charAt(0) !== '/') return null; // ancla interna
    var partes = h.split('?'), p = partes[0].split('/').filter(Boolean), q = {};
    (partes[1] || '').split('&').forEach(function(kv){ if (!kv) return; var x = kv.split('='); q[decodeURIComponent(x[0])] = decodeURIComponent((x[1] || '').replace(/\+/g,' ')); });
    return {p:p, q:q};
  }
  function render(){
    var r = ruta(); if (!r) return;
    observadores.forEach(function(o){ o.disconnect(); }); observadores = [];
    barraHoy.hidden = true; barraHoy.classList.remove('visible');
    var html, sec = r.p[0] || '', nav = '';
    if (!sec) html = vistaInicio();
    else if (sec === 'minga'){ html = vistaMinga(); nav = 'minga'; }
    else if (sec === 'temas'){ html = vistaTemas(); nav = 'temas'; }
    else if (sec === 'tema' && ALIAS_T[r.p[1]]) { location.replace('#/tema/' + ALIAS_T[r.p[1]]); return; }
    else if (sec === 'area' && ALIAS_A[r.p[1]]) { location.replace('#/area/' + ALIAS_A[r.p[1]]); return; }
    else if (sec === 'tema' && PAGINAS[r.p[1]]) { location.replace('desafio/' + PAGINAS[r.p[1]] + '.html'); return; }
    else if (sec === 'tema') { html = vistaTema(r.p[1]); nav = 'temas'; }
    else if (sec === 'area') { html = vistaArea(r.p[1]); nav = 'temas'; }
    else if (sec === 'noticias'){ html = vistaNoticias(r.q); nav = 'noticias'; }
    else if (sec === 'noticia'){ html = vistaNoticia(r.p[1]); nav = 'noticias'; }
    else if (sec === 'buscar'){ html = vistaBuscar(r.q); nav = 'buscar'; }
    else html = vistaNoEncontrada();
    main.innerHTML = html;
    document.querySelectorAll('[data-nav]').forEach(function(a){ if (a.dataset.nav === nav) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
    var t = sec === 'tema' && tema(r.p[1]);
    document.title = (t ? t.n + ' · ' : '') + 'Minga Social';
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
    if (r.q.ir){ var destino = document.getElementById(r.q.ir); if (destino) destino.scrollIntoView(); }
    if (sec === 'tema' && D[r.p[1]]) activarTema(r.p[1]);
    if (sec === 'buscar') activarBuscar(r.q.q || '');
    if (sec === 'noticias') activarNoticias();
    if (!sec || sec === 'minga') activarInicio();
    var btn = document.getElementById('btnHoy');
    btn.setAttribute('href', sec === 'tema' && D[r.p[1]] ? '#hoy' : '#areas');
    btn.hidden = !sec || sec === 'minga';
  }

  function activarTema(id){
    var d = D[id], card = document.getElementById('hoy'), estado = document.getElementById('hoyEstado');
    function actualizar(){
      var hs = hechas(id), n = hs.length, tot = d.hoy.length;
      estado.innerHTML = n ? 'Llevas <strong>' + n + ' de ' + tot + '</strong>.' : 'Ninguna marcada todavía.';
      card.classList.toggle('completa', n === tot);
      document.getElementById('barraHoyTxt').textContent = n === tot ? 'Hiciste las ' + tot + ' acciones de hoy.' : (n ? 'Llevas ' + n + ' de ' + tot + ' acciones de hoy.' : 'Te necesitan. Tu primer paso está más arriba.');
    }
    card.addEventListener('change', function(e){
      var i = +e.target.dataset.i, hs = hechas(id);
      if (e.target.checked){ if (hs.indexOf(i) < 0) hs.push(i); } else hs = hs.filter(function(x){ return x !== i; });
      guardar(id, hs);
      e.target.closest('.accion').classList.toggle('hecha', e.target.checked);
      actualizar();
    });
    actualizar();
    // barra fija cuando la tarjeta sale de la vista
    barraHoy.hidden = false;
    var o1 = new IntersectionObserver(function(es){ barraHoy.classList.toggle('visible', !es[0].isIntersecting && es[0].boundingClientRect.top < 0); }, {threshold:0});
    o1.observe(card); observadores.push(o1);
    document.getElementById('barraHoyBtn').onclick = function(){ card.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'}); };
    // índice activo
    var links = [].slice.call(document.querySelectorAll('.indice a'));
    var o2 = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting){ links.forEach(function(a){ a.classList.toggle('activo', a.dataset.ancla === e.target.id); }); } });
    }, {rootMargin:'-30% 0px -60% 0px'});
    links.forEach(function(a){ var s = document.getElementById(a.dataset.ancla); if (s) o2.observe(s); });
    observadores.push(o2);
  }

  function activarBuscar(q){
    var input = document.getElementById('q');
    pintarResultados(q);
    input.focus();
    var tm;
    input.addEventListener('input', function(){
      clearTimeout(tm);
      tm = setTimeout(function(){ history.replaceState(null, '', '#/buscar' + (input.value ? '?q=' + encodeURIComponent(input.value) : '')); pintarResultados(input.value); }, 120);
    });
    document.getElementById('resultados').addEventListener('click', function(e){
      var s = e.target.closest('[data-sug]'); if (!s) return; input.value = s.dataset.sug; input.dispatchEvent(new Event('input'));
    });
  }

  // anclas internas sin romper la ruta
  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    var h = a.getAttribute('href'); if (h.charAt(1) === '/') return;
    var el = document.getElementById(h.slice(1));
    if (el){ e.preventDefault(); el.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); }
  });
  window.addEventListener('scroll', function(){ document.getElementById('barra').classList.toggle('con-linea', scrollY > 8); }, {passive:true});
  window.addEventListener('hashchange', render);
  render();
})();
