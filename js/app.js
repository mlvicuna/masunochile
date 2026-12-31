/* Minga Social · web-minga
   Una sola página con rutas por hash, para que funcione abierta con doble clic y en GitHub Pages.
   #/                inicio
   #/temas           todas las áreas y temas
   #/tema/<id>       lleva a la página del desafío
   #/area/<id>       área
   #/noticias        noticias (filtro ?tema=)
   #/noticia/<id>    noticia
   #/buscar?q=       buscador
   #/minga           ¿Qué es una minga? (18 dic 2026) */
(function(){
  'use strict';
  var AREAS = window.AREAS || [];
  var LISTA = window.TEMAS_LISTA || [];
  var NOTICIAS = (window.NOTICIAS || []).slice().sort(function(a,b){ return a.iso < b.iso ? 1 : -1; });
  var main = document.getElementById('principal');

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
    'enfermedades-graves':'enfermedades-graves','animales':'animales','agua-residuos':'agua-residuos','incendios':'incendios','clima-extremo':'clima-extremo','seguridad-barrio':'seguridad-barrio','reinsercion':'reinsercion','violencia':'violencia','calle-vivienda':'calle-vivienda','fin-de-mes':'fin-de-mes','buen-trato-trabajo':'buen-trato','trato-digno':'discapacidad','neurodivergencias':'neurodivergencias','adicciones':'adicciones','duelo':'duelo','donacion':'donacion','ninos-hospitalizados':'ninos-hospitalizados','alimentacion':'alimentacion','cohesion':'cohesion','convivencia':'convivencia','migrantes':'migrantes','indigenas':'indigenas','trastornos-alimentarios':'trastornos-alimentarios','soledad-mayores':'soledad','edadismo':'edadismo','salud-mental-jovenes':'salud-mental-jovenes','primera-infancia':'primera-infancia','proteccion-infancia':'proteccion-infancia','pantallas':'pantallas','convivencia-escolar':'convivencia-escolar','proyecto-de-vida':'proyecto-de-vida','brecha-digital':'brecha-digital','proteccion-mayores':'proteccion-mayores','riesgos-adolescencia':'riesgos-adolescencia','pobreza-infantil':'pobreza-infantil','nivelacion':'nivelacion','leer-comprender':'leer-comprender','cuidar-a-quien-cuida':'cuidar-a-quien-cuida','redes-de-cuidado':'redes-de-cuidado','violencia-colegios':'violencia-colegios','estigma':'estigma','suicidio':'suicidio','empleo':'empleo','emprendedores':'emprendedores'};
  function listo(id){ return !!PAGINAS[id]; }
  function colorTema(id){ var t = tema(id); return t ? area(t.areas[0]).c : 'coral'; }
  function noticiasDe(id){ return NOTICIAS.filter(function(n){ return n.temas.indexOf(id) > -1; }); }
  /* cada noticia tiene su página, hecha por herramientas/generar_noticias.py; una retirada lleva a la lista */
  function urlNoticia(id){ return NOTICIAS.some(function(n){ return n.id === id; }) ? 'noticia/' + id + '.html' : 'noticias.html'; }
  function dominio(u){ try { return new URL(u).hostname.replace(/^www\./,''); } catch(e){ return u; } }

  var ICO = {
    flecha: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    lupa: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>'
  };

  /* ---------- piezas ---------- */
  function etiquetas(ids){
    return '<ul class="etiquetas">' + ids.map(function(id){
      var t = tema(id); if (!t) return '';
      return '<li><span class="etiqueta c-' + colorTema(id) + '">' + esc(t.n) + '</span></li>';
    }).join('') + '</ul>';
  }
  function tarjetaNoticia(n){
    return '<a class="noticia" href="' + urlNoticia(n.id) + '">' +
      '<div class="noticia-img"><img src="' + esc(n.img) + '" alt="" loading="lazy"></div>' +
      '<p class="noticia-fecha">' + fecha(n.iso) + '</p>' +
      '<h3>' + esc(n.t) + '</h3>' +
      '<p class="noticia-gancho">' + esc(n.gancho) + '</p>' +
      etiquetas(n.temas) + '</a>';
  }
  function fotosDe(id){ return (window.FOTOS && window.FOTOS[id]) || []; }
  function foto(f, cls, carga){ return f ? '<img class="' + cls + '" src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" style="object-position:' + esc(f.pos) + '" loading="' + (carga || 'lazy') + '" decoding="async">' : ''; }
  function logoOrg(o){
    var dom = dominio(o.url), ini = o.n.replace(/^(Fundación|Corporación|Servicio( de)?|Programa)\s+/i,'').charAt(0);
    return '<span class="org-logo" data-ini="' + esc(ini) + '"><img src="https://www.google.com/s2/favicons?domain=' + encodeURIComponent(dom) + '&sz=64" alt="" loading="lazy" onerror="this.parentNode.textContent=this.parentNode.dataset.ini"></span>';
  }

  /* ======================================================
     INICIO
     ====================================================== */
  /* botón «Esto me importa. ¿Qué puedo hacer?» (igual al de las páginas de desafío). En el inicio lleva a la sección «¿Qué puedo hacer?» de la noticia. */
  /* destino del botón: las acciones («Cómo hacerse cargo») del desafío principal de la noticia */
  function destinoQueHacer(n){
    var x = n.temas[0];
    return PAGINAS[x] ? 'desafio/' + PAGINAS[x] + '.html#p3' : '#/tema/' + x;
  }
  function botonQueHacer(href){
    return '<p class="i2-ir"><a href="' + href + '"><span class="i2-ir-txt"><em>Esto me importa.</em><b>¿Qué puedo hacer?</b></span><span class="i2-ir-f" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></p>';
  }
  /* sobre el titular: «La noticia de hoy, 29 de diciembre». Al otro día dice solo la fecha. 
     «entrada» (opcional) reemplaza al gancho en la portada: primero qué pasó y después la pregunta. */
  function laNoticiaDe(iso){
    var f = iso.split('-'), dia = +f[2] + ' de ' + ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][f[1] - 1], hoy = '';
    try { hoy = new Date().toLocaleDateString('en-CA', {timeZone:'America/Santiago'}); } catch (e) {}
    return hoy === iso ? 'La noticia de hoy, ' + dia : 'La noticia del ' + dia;
  }
  function vistaInicio(){
    /* 18 dic 2026: abre con las noticias del último día (la principal grande y las demás al lado), una cinta con las anteriores y después las causas */
    var ns = NOTICIAS.slice(), dia = ns.length ? ns[0].iso : '';
    var delDia = ns.filter(function(n){ return n.iso === dia; });
    var lado = delDia.slice(1, 4); ns.forEach(function(n){ if (lado.length < 3 && n.iso !== dia) lado.push(n); });
    var cinta = ns.filter(function(n){ return delDia.indexOf(n) < 0 && lado.indexOf(n) < 0; }).slice(0, 12);
    function causaDe(n){ var t = tema(n.temas[0]); return t ? area(t.areas[0]) : null; }
    function desafio(n){ var t = tema(n.temas[0]); return t ? '<a class="i2-dp" href="#/tema/' + t.id + '"><small>Desafío</small><b>' + esc(t.n) + '</b><span aria-hidden="true">→</span></a>' : ''; }
    var p = delDia[0];
    var cp = p && causaDe(p);
    /* la noticia y su desafío son dos enlaces distintos: el desafío lleva directo a su página */
    var principal = p ? '<article class="i2-hp i2-a-' + (cp ? cp.c : 'coral') + '"><a class="i2-hp-a" href="' + urlNoticia(p.id) + '">' +
      '<span class="i2-hp-img"><img src="' + esc(p.img) + '" alt=""' + (p.pos ? ' style="object-position:' + esc(p.pos) + '"' : '') + ' loading="eager"><span class="i2-hp-causa">' + esc(cp ? cp.n : '') + '</span></span>' +
      '<span class="i2-hp-txt"><span class="i2-hp-de"><b>' + laNoticiaDe(p.iso) + '</b></span><h2 id="hoyTit">' + esc(p.t) + '</h2>' +
      (p.entrada || [p.gancho]).map(function(x){ return '<span class="i2-hp-g">' + esc(x) + '</span>'; }).join('') +
      '</span></a><div class="i2-hp-acc">' + botonQueHacer(destinoQueHacer(p)) + desafio(p) + '</div></article>' : '';
    /* 29 dic 2026: si la noticia trae «destacado» en noticias.js, la portada se arma con lo que traiga (recorte, dato o ambos). Si no lo trae, van las otras noticias al lado. */
    if (p && p.destacado) return portada(collage(p, cp), ns.filter(function(n){ return n !== p; }).slice(0, 12));
    var col =
      '<div class="i2-hl"><p class="i2-hl-t">' + 'Más noticias' + '</p>' + lado.map(function(n){
      var c = causaDe(n);
      return '<a class="i2-hl-n" href="' + urlNoticia(n.id) + '"><img src="' + esc(n.img) + '" alt="" loading="lazy"><span><i class="i2-a-' + (c ? c.c : 'coral') + '">' + esc(c ? c.n : '') + '</i><b>' + esc(n.t) + '</b></span></a>';
    }).join('') + '<a class="i2-hl-todas" href="noticias.html">Todas las noticias</a></div>';
    return portada('<div class="i2-hoy-grid">' + principal + col + '</div>', cinta);
  }
  function portada(html, cinta){
    return '<h1 class="oculto">Minga Social: las noticias, las causas y lo que puedes hacer tú</h1>' + window.INICIO_HTML.replace('<!--LO_ULTIMO-->', function(){ return html; }).replace('<!--CINTA-->', function(){ return cintaDe(cinta); });
  }
  /* dibujos del dato: cada unidad va entera o apenas punteada */
  var DIBUJOS = {
    silla: ['0 0 84 116', '<path d="M14 6 L20 62 M20 62 H66 M20 62 L12 112 M62 62 L70 112 M16 92 H67"/><path class="i2-r" d="M11 8 Q9 3 15 3 H22 Q27 3 27.5 8 L30 33 Q30 38 25 38 H18 Q14 38 13.5 33Z"/><path class="i2-r" d="M17 57 H68 Q72 57 72 62 Q72 67 68 67 H21 Q17 67 17 62Z"/>'],
    plato: ['0 0 80 80', '<path class="i2-r" d="M6 40H74C74 60 60 70 40 70S6 60 6 40Z"/><path d="M27 76H53"/><path class="i2-v" d="M29 28c-6-7 6-11 0-19M44 28c-6-7 6-11 0-19"/>']
  };
  function dibujo(d){
    var g = DIBUJOS[d.dibujo], h = ''; if (!g) return '';
    for (var k = 0; k < d.total; k++) h += '<svg viewBox="' + g[0] + '"' + (k < d.llenas ? '' : ' class="i2-no"') + '>' + g[1] + '</svg>';
    return '<div class="i2-dib' + (d.total > 3 ? ' i2-dib-n' : '') + '" aria-hidden="true">' + h + '</div>';
  }
  function collage(p, c){
    var d = p.destacado, t = tema(p.temas[0]), url = urlNoticia(p.id), dia = laNoticiaDe(p.iso);
    var cuando = dia.indexOf('hoy') > 0 ? 'Hoy en ' + d.medio + '.' : d.medio + ', ' + dia.replace('La noticia del ', '') + '.';
    return '<div class="i2-co i2-a-' + (c ? c.c : 'coral') + '"><div class="i2-co-g"><div class="i2-co-t">' +
      '<h2 id="hoyTit"' + (p.t.length > 55 ? ' class="i2-l"' : '') + '><a href="' + url + '">' + esc(p.t) + '</a></h2>' +
      (p.entrada || [p.gancho]).map(function(x){ return '<p>' + esc(x) + '</p>'; }).join('') +
      '<div class="i2-co-ir">' + botonQueHacer(destinoQueHacer(p)) + (t ? '<a class="i2-co-des" href="#/tema/' + t.id + '">Conocer el desafío: ' + esc(t.n) + '</a>' : '') + '</div></div>' +
      '<div class="i2-co-f"><a class="i2-co-img" href="' + url + '" tabindex="-1" aria-hidden="true"><img src="' + esc(p.img) + '" alt=""' + (p.pos ? ' style="object-position:' + esc(p.pos) + '"' : '') + ' loading="eager"><span class="i2-hp-causa">' + esc(c ? c.n : '') + '</span></a>' +
      (d.cita ? '<figure class="i2-rec"><div><blockquote>' + esc(d.cita).replace(/==(.+?)==/g, '<mark>$1</mark>') + '</blockquote><figcaption>' + esc(cuando) + ' <a href="' + url + '">Leer la noticia</a></figcaption></div></figure>' : '') +
      (d.cita && d.nota ? '<p class="i2-nota"><svg viewBox="0 0 42 40" aria-hidden="true"><path d="M38 34C22 35 10 26 9 7M2 15 9 5l9 7"/></svg>' + esc(d.nota) + '</p>' : '') + '</div></div>' +
      (d.dato ? '<div class="i2-dato"><div>' + dibujo(d) + '<div><p>' + esc(d.dato) + '</p><small>' + esc(d.fuente) + '</small></div></div></div>' : '') + '</div>';
  }
  function cintaDe(l){
    var tira = l.map(function(n){ return '<a href="' + urlNoticia(n.id) + '">' + esc(n.t) + '</a><span aria-hidden="true">+1</span>'; }).join('');
    return l.length ? '<nav class="i2-cinta" aria-label="Noticias anteriores"><div class="i2-cinta-in">' + tira + '<span class="i2-cinta-dup" aria-hidden="true">' + tira.replace(/<a /g, '<a tabindex="-1" ') + '</span></div></nav>' : '';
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
      return (OD[t.id] || []).map(function(o){ return {n:o.n, url:o.url, dom:o.dom || dominio(o.url)}; });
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
  /* solo se ve si un desafío del mapa todavía no tiene su página; los demás van directo a ella (ver render) */
  function vistaTema(id){ var t = tema(id); return t ? vistaPreparacion(t) : vistaNoEncontrada(); }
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
     BUSCADOR
     ====================================================== */
  var INDICE = null;
  /* palabras con que la gente busca un desafío y que no están en su nombre */
  var SINONIMOS = {'violencia-colegios':['Acoso escolar, bullying'], 'pantallas':['Celular, ciberacoso, ciberbullying'], 'proyecto-de-vida':['Mentoría']};
  function armarIndice(){
    INDICE = [];
    /* Lo que se busca de cada desafío sale de su página: nombre, descripción, acciones y organizaciones. */
    LISTA.forEach(function(t){
      var txt = [t.n, t.d].concat(
        (window.ACCIONES || []).filter(function(a){ return a.tema === t.id; }).map(function(a){ return a.t + '. ' + a.r; }),
        ((window.ORGS_DESAFIOS || {})[t.id] || []).map(function(o){ return o.n + (o.d ? '. ' + o.d : ''); }),
        SINONIMOS[t.id] || []).join(' ');
      INDICE.push({tipo:'tema', id:t.id, t:t.n, txt:txt, resumen:t.d, url:'#/tema/' + t.id});
    });
    NOTICIAS.forEach(function(n){ INDICE.push({tipo:'noticia', id:n.id, t:n.t, txt:n.t + ' ' + n.gancho + ' ' + n.que, resumen:n.gancho, url:urlNoticia(n.id)}); });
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
    var html, sec = r.p[0] || '', nav = '';
    if (!sec) html = vistaInicio();
    else if (sec === 'minga'){ html = vistaMinga(); nav = 'minga'; }
    else if (sec === 'temas'){ html = vistaTemas(); nav = 'temas'; }
    else if (sec === 'tema' && ALIAS_T[r.p[1]]) { location.replace('#/tema/' + ALIAS_T[r.p[1]]); return; }
    else if (sec === 'area' && ALIAS_A[r.p[1]]) { location.replace('#/area/' + ALIAS_A[r.p[1]]); return; }
    else if (sec === 'tema' && PAGINAS[r.p[1]]) { location.replace('desafio/' + PAGINAS[r.p[1]] + '.html'); return; }
    else if (sec === 'tema') { html = vistaTema(r.p[1]); nav = 'temas'; }
    else if (sec === 'area') { html = vistaArea(r.p[1]); nav = 'temas'; }
    else if (sec === 'noticias'){ location.replace('noticias.html' + (r.q.causa ? '?causa=' + encodeURIComponent(r.q.causa) : '')); return; }
    else if (sec === 'noticia'){ location.replace(urlNoticia(r.p[1])); return; }
    else if (sec === 'buscar'){ html = vistaBuscar(r.q); nav = 'buscar'; }
    else html = vistaNoEncontrada();
    main.innerHTML = html;
    document.querySelectorAll('[data-nav]').forEach(function(a){ if (a.dataset.nav === nav) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
    var t = sec === 'tema' ? tema(r.p[1]) : sec === 'area' ? area(r.p[1]) : {temas:{n:'Causas'}, minga:{n:'¿Qué es una minga?'}, buscar:{n:'Buscar'}}[sec];
    document.title = (t ? t.n + ' · ' : '') + 'Minga Social';
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
    if (r.q.ir){ var destino = document.getElementById(r.q.ir); if (destino) destino.scrollIntoView(); }
    if (sec === 'buscar') activarBuscar(r.q.q || '');
    if (!sec || sec === 'minga') activarInicio();
    document.getElementById('btnHoy').hidden = !sec || sec === 'minga';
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
