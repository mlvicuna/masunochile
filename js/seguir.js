/* Minga Social · pasar de un desafío al siguiente sin volver al menú (23 dic 2026).
   Llena <div class="paso"> (arriba, junto a la ruta) y <nav class="seguir"> (al final) en desafio/*.html.
   El orden es el del menú «Causas»: los desafíos de cada causa principal y después la causa siguiente.
   Necesita js/datos/areas.js cargado antes; un desafío nuevo entra solo. */
(function(){
  var AREAS = window.AREAS || [], LISTA = window.TEMAS_LISTA || [];
  var paso = document.querySelector('.paso'), seguir = document.querySelector('.seguir');
  if (!AREAS.length || !paso || !seguir) return;
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function de(causa){ return LISTA.filter(function(t){ return t.listo && t.areas[0] === causa.id; }); }
  function archivo(t){ return (t.archivo || t.id) + '.html'; }
  var todos = [].concat.apply([], AREAS.map(de)), aqui = location.pathname.split('/').pop().replace(/(\.html)?$/, '.html');
  var i = todos.findIndex(function(t){ return archivo(t) === aqui; });
  if (i < 0) return;
  var t = todos[i], causa = AREAS.find(function(a){ return a.id === t.areas[0]; }), suyos = de(causa);
  function flecha(x, sentido){
    var texto = sentido < 0 ? 'Anterior' : 'Siguiente', signo = '<i aria-hidden="true">' + (sentido < 0 ? '‹' : '›') + '</i>';
    if (!x) return '';
    return '<a href="' + archivo(x) + '" rel="' + (sentido < 0 ? 'prev' : 'next') + '" title="' + esc(x.n) + '" aria-label="' + texto + ': ' + esc(x.n) + '">' +
      (sentido < 0 ? signo + '<span>' + texto + '</span>' : '<span>' + texto + '</span>' + signo) + '</a>';
  }
  function tarjeta(x, sentido){
    if (!x) return '';
    var otra = x.areas[0] !== causa.id && AREAS.find(function(a){ return a.id === x.areas[0]; });
    var rotulo = (sentido < 0 ? (otra ? 'Causa anterior' : 'Desafío anterior') : (otra ? 'Siguiente causa' : 'Siguiente desafío')) + (otra ? ': ' + otra.n : '');
    return '<a class="' + (sentido < 0 ? 'ant' : 'sig') + '" rel="' + (sentido < 0 ? 'prev' : 'next') + '" href="' + archivo(x) + '"' + (otra && sentido > 0 ? ' data-color="' + otra.c + '"' : '') + '>' +
      '<small>' + esc(rotulo) + '</small><b>' + esc(x.n) + '</b>' + (sentido > 0 && x.d ? '<span>' + esc(x.d) + '</span>' : '') + '</a>';
  }
  paso.innerHTML = flecha(todos[i - 1], -1) + '<em>' + (suyos.indexOf(t) + 1) + ' de ' + suyos.length + '</em>' + flecha(todos[i + 1], 1);
  seguir.innerHTML = '<div>' + tarjeta(todos[i - 1], -1) + tarjeta(todos[i + 1], 1) + '</div>' +
    '<p><a href="../#/area/' + causa.id + '">Todos los desafíos de ' + esc(causa.n) + '</a></p>';
})();
