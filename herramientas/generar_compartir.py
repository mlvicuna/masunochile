#!/usr/bin/env python3
"""Minga Social · la tarjeta que aparece al compartir una página: foto, título y descripción.

WhatsApp, Facebook, LinkedIn y Google la leen del <head>. Este script la escribe en los desafíos y en las páginas
generales. La de las noticias la escribe generar_noticias.py, con esta misma función tarjeta().
Nada se escribe a mano: el título es el h1, la foto es la de la portada con su encuadre y la descripción es
el campo d de js/datos/areas.js. Después de hacer una página, o de cambiar su foto, su nombre o su d:
  python3 herramientas/generar_compartir.py
revisar.py no deja publicar si una página quedó sin tarjeta o con la de otra.
"""
import html
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SITIO = 'https://mlvicuna.github.io/masunochile/'
ANCHO, ALTO = 1200, 630
# Foto vertical de Pexels en que la cara no cabe en el recorte ancho: va cuadrada y desde arriba.
CUADRADAS = ('pexels-photo-9883889',)
# Portada, «¿Qué puedo hacer?» y organizaciones: la primera foto de «¿Qué es una minga?».
FOTO_SITIO = ('https://images.unsplash.com/photo-1721245446685-89c2c80b8b95', '58% 42%',
              'Una mujer y un hombre sonríen con el pulgar arriba en el campo, con cerros detrás')
GENERALES = ('index.html', 'organizaciones.html', 'que-puedo-hacer.html')
ANTERIOR = re.compile(r'<meta (?:name="(?:description|twitter:[^"]*)"|property="og:[^"]*") [^>]*>\n')


def esc(s):
    return html.escape(str(s or ''), quote=True)


def recorte(src, pos):
    """La foto de la página a la medida de la tarjeta, alrededor de su punto de encuadre. Devuelve dirección y alto."""
    base, alto = src.split('?')[0], ALTO
    x, y = (float(n.rstrip('%')) for n in pos.split())
    if 'images.pexels.com' in base:  # Pexels solo sabe recortar arriba, al centro o abajo
        if base.split('/')[-1].split('.')[0] in CUADRADAS:
            alto, y = ANCHO, 0
        foco = '&crop=top' if y < 35 else '&crop=bottom' if y > 65 else ''
    else:
        foco = f'&crop=focalpoint&fp-x={x / 100:g}&fp-y={y / 100:g}'
    return f'{base}?w={ANCHO}&h={alto}&q=75&fm=jpg&fit=crop{foco}', alto


def tarjeta(titulo, descripcion, url, src, pos='50% 50%', alt='', tipo='article'):
    imagen, alto = recorte(src, pos)
    datos = [('name', 'description', descripcion), ('property', 'og:type', tipo), ('property', 'og:site_name', 'Minga Social'),
             ('property', 'og:locale', 'es_CL'), ('property', 'og:title', titulo), ('property', 'og:description', descripcion),
             ('property', 'og:url', SITIO + url), ('property', 'og:image', imagen), ('property', 'og:image:width', ANCHO),
             ('property', 'og:image:height', alto)]
    if alt:
        datos.append(('property', 'og:image:alt', alt))
    datos.append(('name', 'twitter:card', 'summary_large_image'))
    return ''.join(f'<meta {clase}="{nombre}" content="{esc(valor)}">\n' for clase, nombre, valor in datos)


def descripciones():
    """Archivo de cada desafío → su descripción, según js/datos/areas.js."""
    s = (RAIZ / 'js/datos/areas.js').read_text(encoding='utf-8')
    d = {}
    for bloque in re.findall(r"\{id:'[^{}]*areas:\[[^{}]*\}", s):
        campo = dict(re.findall(r"\b(id|archivo|d):'([^']*)'", bloque))
        d[campo.get('archivo', campo['id'])] = campo.get('d', '')
    return d


def con_tarjeta(ruta):
    """La página con su tarjeta al día. None si el desafío no está en areas.js o no tiene descripción."""
    ruta = Path(ruta)
    s = ruta.read_text(encoding='utf-8')
    if ruta.name in GENERALES and ruta.parent == RAIZ:
        titulo = html.unescape(re.search(r'<title>(.*?)</title>', s)[1]).split(' · ')[0]
        nueva = tarjeta(titulo, html.unescape(re.search(r'<meta name="description" content="([^"]*)"', s)[1]),
                        '' if ruta.name == 'index.html' else ruta.name, *FOTO_SITIO, 'website')
    else:
        portada = re.search(r'<div class="poster"><img src="([^"]*)" style="object-position:([^"]*)" alt="([^"]*)"', s)
        if not portada:
            return s                 # la redirección de una dirección antigua no lleva tarjeta
        d = descripciones().get(ruta.stem)
        if not d:
            return None
        src, pos, alt = map(html.unescape, portada.groups())
        titulo = html.unescape(re.search(r'<h1>(.*?)</h1>', s)[1])
        nueva = tarjeta(titulo, d + ' Mira qué puedes hacer tú.', f'desafio/{ruta.name}', src, pos, alt)
    return re.sub(r'(<title>.*?</title>\n)', lambda m: m[1] + nueva, ANTERIOR.sub('', s), count=1)


def main():
    cambios = 0
    for ruta in [RAIZ / g for g in GENERALES] + sorted((RAIZ / 'desafio').glob('*.html')):
        texto = con_tarjeta(ruta)
        if texto is None:
            print(f'{ruta.name}: falta en js/datos/areas.js, o no tiene su descripción (d)')
        elif texto != ruta.read_text(encoding='utf-8'):
            ruta.write_text(texto, encoding='utf-8')
            cambios += 1
    print(f'{cambios} tarjetas cambiadas')


if __name__ == '__main__':
    main()
