/* Minga Social · desafíos en dos partes. Muestra una parte a la vez y abre lo que haga falta
   cuando se llega con un enlace (#p3, #hacer-1, #p4, #n12…). Sin JavaScript se ve todo. */
(function(){
  var puertas = [].slice.call(document.querySelectorAll('.puertas a')), partes = ['parte1', 'parte2'].map(function(i){ return document.getElementById(i); });
  if (puertas.length !== 2 || !partes[0] || !partes[1]) return;
  function ver(n){
    puertas.forEach(function(a, i){ a.setAttribute('aria-current', String(i === n)); });
    partes.forEach(function(p, i){ p.hidden = i !== n; });
  }
  function abrir(hash){
    var el = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return null;
    partes.forEach(function(p, i){ if (p.contains(el)) ver(i); });
    if (el.tagName === 'LI' && el.closest('.notas')) el.closest('details').open = true;
    for (var d = el; d; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true;
    if (el.classList.contains('circulo')) { var c = el.querySelector('details'); if (c) c.open = true; }
    return el;
  }
  ver(0);
  /* antes de que el navegador salte: así el destino ya está a la vista */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a) abrir(a.getAttribute('href'));
  });
  function llegar(){ var el = abrir(location.hash); if (el) el.scrollIntoView(); }
  addEventListener('hashchange', llegar);
  if (location.hash) { llegar(); addEventListener('load', llegar); }
  addEventListener('beforeprint', function(){ partes.forEach(function(p){ p.hidden = false; }); [].forEach.call(document.querySelectorAll('details'), function(d){ d.open = true; }); });
})();
