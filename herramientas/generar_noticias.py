#!/usr/bin/env python3
"""Minga Social · genera noticias.html y noticia/<id>.html a partir de js/datos/noticias.js.

Cada noticia tiene su propia página para que, al compartirla, aparezcan su foto y su título.
Las acciones salen de js/datos/acciones.js (las del desafío principal, temas[0]). El campo opcional
"acciones" de una noticia elige cuáles se muestran: [2] solo la segunda, [] ninguna.
Las páginas no se editan a mano. Para generarlas: python3 herramientas/generar_noticias.py
"""
import html
import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SITIO = 'https://mlvicuna.github.io/masunochile/'
MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()


def lista(archivo):
    s = (RAIZ / archivo).read_text(encoding='utf-8')
    return json.JSONDecoder().raw_decode(s[s.index('=') + 1:].strip())[0]


def esc(s):
    return html.escape(str(s or ''), quote=True)


def fecha(iso):
    a, m, d = iso.split('-')
    return f'{int(d)} de {MESES[int(m) - 1]} de {a}'


def leer_mapa():
    s = (RAIZ / 'js/datos/areas.js').read_text(encoding='utf-8')
    causas = {i: (n, c) for i, n, c in re.findall(r"\{id:'([^']+)', n:'([^']+)', c:'([^']+)'", s)}
    temas = {}
    for bloque in re.findall(r"\{id:'[^']+'[^{}]*areas:\[[^{}]*\}", s):
        i = re.search(r"id:'([^']+)'", bloque)[1]
        temas[i] = (re.search(r"\bn:'([^']+)'", bloque)[1], re.findall(r"'([^']+)'", re.search(r'areas:\[([^\]]*)\]', bloque)[1]))
    app = (RAIZ / 'js/app.js').read_text(encoding='utf-8')
    archivos = dict(re.findall(r"'([^']+)':'([^']+)'", re.search(r'var PAGINAS = \{(.*?)\};', app, re.S)[1]))
    return causas, temas, archivos


CAUSAS, TEMAS, ARCHIVOS = leer_mapa()


def color(n):
    return CAUSAS[TEMAS[n['temas'][0]][1][0]][1]


def causas_de(n):
    return list(dict.fromkeys(a for t in n['temas'] for a in TEMAS[t][1]))


def foto(n, ancho):
    return re.sub(r'([?&]w=)\d+', rf'\g<1>{ancho}', n['img'])


def cabeza(titulo, descripcion, url, imagen, b):
    og = f'<meta property="og:image" content="{esc(imagen)}">\n<meta name="twitter:card" content="summary_large_image">\n' if imagen else ''
    return f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(titulo)} · Minga Social</title>
<meta name="description" content="{esc(descripcion)}">
<meta property="og:type" content="{'article' if imagen else 'website'}">
<meta property="og:site_name" content="Minga Social">
<meta property="og:locale" content="es_CL">
<meta property="og:title" content="{esc(titulo)}">
<meta property="og:description" content="{esc(descripcion)}">
<meta property="og:url" content="{SITIO}{url}">
{og}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@500;600;700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{b}css/desafio.css?v=5">
<link rel="stylesheet" href="{b}css/noticias.css?v=2">
</head>
<body>
<header class="barra"><a class="marca" href="{b or './'}#/">Minga Social</a><nav class="nav"><a href="{b or './'}#/temas">Causas</a><a href="{b}que-puedo-hacer.html">¿Qué puedo hacer?</a><a href="{b}noticias.html" aria-current="page">Noticias</a><a href="{b}organizaciones.html">Organizaciones</a><a href="{b or './'}#/minga">¿Qué es una minga?</a><a class="nb" href="{b or './'}#/buscar">Buscar</a></nav></header>
'''


def pie(b, extra=''):
    return f'''
{extra}<script src="{b}js/datos/areas.js?v=47"></script>
<script src="{b}js/menu.js?v=5" data-base="{b}"></script>
</body>
</html>
'''


def fila(n, b, atributos=''):
    return (f'<a class="nf" href="{b}noticia/{n["id"]}.html"{atributos}><img src="{esc(foto(n, 320))}" alt="" loading="lazy">'
            f'<span><span class="nm">{esc(TEMAS[n["temas"][0]][0])} · {fecha(n["iso"]).rsplit(" de ", 1)[0]}</span><b>{esc(n["t"])}</b></span></a>')


def paso(noticias, i):
    """Ruta de arriba y cierre de abajo. El orden es el de la lista: de la más nueva a la más antigua."""
    n = noticias[i]
    causa = TEMAS[n['temas'][0]][1][0]
    ant, sig = noticias[i - 1] if i else None, noticias[i + 1] if i + 1 < len(noticias) else None
    flecha = lambda x, rel, texto, dentro: f'<a href="{x["id"]}.html" rel="{rel}" title="{esc(x["t"])}" aria-label="{texto}: {esc(x["t"])}">{dentro}</a>' if x else ''
    arriba = (f'<div class="ruta w"><nav class="migas" aria-label="Estás en"><ol><li><a href="../noticias.html">Noticias</a></li>'
              f'<li><a href="../noticias.html?causa={causa}">{esc(CAUSAS[causa][0])}</a></li><li aria-current="page"><span>{esc(n["t"])}</span></li></ol></nav>'
              f'<div class="paso" role="group" aria-label="Pasar a otra noticia">'
              + flecha(ant, 'prev', 'Anterior', '<i aria-hidden="true">‹</i><span>Anterior</span>') + f'<em>{i + 1} de {len(noticias)}</em>'
              + flecha(sig, 'next', 'Siguiente', '<span>Siguiente</span><i aria-hidden="true">›</i>') + '</div></div>')
    abajo = '<nav class="seguir w" aria-label="Seguir con otra noticia"><div>'
    if ant:
        abajo += f'<a class="ant" rel="prev" href="{ant["id"]}.html"><small>Noticia anterior</small><b>{esc(ant["t"])}</b></a>'
    if sig:
        abajo += f'<a class="sig" rel="next" href="{sig["id"]}.html" data-color="{color(sig)}"><small>Siguiente noticia</small><b>{esc(sig["t"])}</b><span>{esc(sig["gancho"])}</span></a>'
    return arriba, abajo + '</div></nav>', [x for x in (ant, sig) if x]


def pagina(n, noticias, acciones):
    ruta, seguir, vecinas = paso(noticias, noticias.index(n))
    tema = n['temas'][0]
    visibles = [a for a in acciones if a['tema'] == tema and a['n'] in n.get('acciones', (1, 2, 3))]
    bloque = ''
    if visibles:
        bajada = ('Son acciones de este desafío. Elige una y mira cómo hacerla, paso a paso.' if len(visibles) > 1
                  else 'Es una acción de este desafío. Mira cómo hacerla, paso a paso.')
        tarjetas = '\n'.join(f'    <a class="circulo" href="../{a["url"]}"><span class="donde">{esc(a["donde"])}</span><b>{esc(a["t"])}</b><span class="ver">Cómo hacerlo ›</span></a>' for a in visibles)
        bloque = f'''  <div class="cabeza"><h2>Qué puedes hacer tú</h2><p>{bajada}</p></div>
  <div class="circulos n{len(visibles)}">
{tarjetas}
  </div>
'''
    fuentes = n['fuente'] if isinstance(n['fuente'], list) else [n['fuente']]
    enlaces = '; '.join(f'<a href="{esc(f["u"])}" target="_blank" rel="noopener">{esc(f["n"])}</a>' for f in fuentes)
    tambien = ''.join(f'<p class="tambien">También toca: <a href="../desafio/{ARCHIVOS[t]}.html">{esc(TEMAS[t][0])}</a></p>' for t in n['temas'][1:])
    otras = [x for x in noticias if x is not n and x not in vecinas and set(x['temas']) & set(n['temas'])]
    otras += [x for x in noticias if x is not n and x not in vecinas and x not in otras]
    compartir = re.sub(r'\?.*', '', n['img']) + '?w=1200&h=630&q=75&fm=jpg&fit=crop'
    return cabeza(n['t'], n['gancho'], f'noticia/{n["id"]}.html', compartir, '../') + f'''
<main class="noticia" data-color="{color(n)}">
{ruta}
<div class="np"><img src="{esc(foto(n, 1400))}" alt="" style="object-position:{n.get('pos', '50% 50%')}"><div><p class="nm">Noticia · {fecha(n['iso'])}</p><h1>{esc(n['t'])}</h1><p class="g">{esc(n['gancho'])}</p></div></div>
<div class="w nt">
  <section><h2>Qué pasó</h2><p>{esc(n['que'])}</p><p class="f">{'Fuentes' if len(fuentes) > 1 else 'Fuente'}: {enlaces}</p></section>
  <section><h2>Por qué te importa</h2><p>{esc(n['importa'])}</p></section>
</div>
<div class="w na" id="que-hacer">
{bloque}  <a class="mas" href="../desafio/{ARCHIVOS[tema]}.html"><span>Conoce el desafío completo: <b>{esc(TEMAS[tema][0])}</b></span><span aria-hidden="true">›</span></a>
  {tambien}
</div>
{seguir}
<div class="w no"><h2>Otras noticias</h2><div class="nl">{''.join(fila(x, '../') for x in otras[:3])}</div><p class="todas"><a href="../noticias.html">Todas las noticias</a></p></div>
</main>
''' + pie('../')


FILTRO = '''<script>
(function(){
  var botones = [].slice.call(document.querySelectorAll('.fi button')), filas = [].slice.call(document.querySelectorAll('.nl .nf')), grande = document.getElementById('ultima');
  function ver(c){
    if (!botones.some(function(b){ return b.value === c; })) c = '';
    botones.forEach(function(b){ b.setAttribute('aria-pressed', String(b.value === c)); });
    grande.hidden = !!c;
    filas.forEach(function(f, i){ f.hidden = c ? f.dataset.causas.split(' ').indexOf(c) < 0 : i === 0; });
    return c;
  }
  document.querySelector('.fi').addEventListener('click', function(e){
    var b = e.target.closest('button'); if (!b) return;
    var c = ver(b.value); history.replaceState(null, '', location.pathname + (c ? '?causa=' + c : ''));
  });
  ver(new URLSearchParams(location.search).get('causa') || '');
})();
</script>
'''


def portada(noticias):
    n = noticias[0]
    con = [c for c in CAUSAS if any(c in causas_de(x) for x in noticias)]
    botones = '<button type="button" value="" aria-pressed="true">Todas</button>' + ''.join(f'<button type="button" value="{c}" aria-pressed="false">{esc(CAUSAS[c][0])}</button>' for c in con)
    filas = ''.join(fila(x, '', f' data-causas="{" ".join(causas_de(x))}"' + (' hidden' if x is n else '')) for x in noticias)
    return cabeza('Noticias', 'Qué pasó, por qué te importa y qué puedes hacer tú.', 'noticias.html', '', '') + f'''
<main class="noticia li">
<div class="w"><h1>Noticias</h1></div>
<div class="w fi" role="group" aria-label="Ver noticias por causa">{botones}</div>
<div class="np" id="ultima" data-color="{color(n)}"><img src="{esc(foto(n, 1400))}" alt="" style="object-position:{n.get('pos', '50% 50%')}"><div><p class="nm">{esc(TEMAS[n['temas'][0]][0])} · {fecha(n['iso'])}</p><h2 class="t"><a href="noticia/{n['id']}.html">{esc(n['t'])}</a></h2><p class="g">{esc(n['gancho'])}</p></div></div>
<div class="w no"><div class="nl">{filas}</div></div>
</main>
''' + pie('', FILTRO)


def main():
    noticias = sorted(lista('js/datos/noticias.js'), key=lambda n: n['iso'], reverse=True)
    acciones = lista('js/datos/acciones.js')
    paginas = {RAIZ / 'noticias.html': portada(noticias)}
    paginas.update({RAIZ / 'noticia' / f'{n["id"]}.html': pagina(n, noticias, acciones) for n in noticias})
    (RAIZ / 'noticia').mkdir(exist_ok=True)
    cambios = 0
    for ruta, texto in paginas.items():
        if not ruta.exists() or ruta.read_text(encoding='utf-8') != texto:
            ruta.write_text(texto, encoding='utf-8')
            cambios += 1
    for vieja in (RAIZ / 'noticia').glob('*.html'):
        if vieja not in paginas:
            vieja.unlink()
            cambios += 1
    print(f'{len(noticias)} noticias, {cambios} páginas cambiadas')


if __name__ == '__main__':
    main()
