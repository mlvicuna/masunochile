#!/usr/bin/env python3
"""Minga Social · genera js/datos/acciones.js y js/datos/orgs-desafios.js a partir de desafio/*.html.

Las acciones y las organizaciones se escriben una sola vez, en la página de cada desafío.
Este script las copia a las listas que usan «¿Qué puedo hacer?» y las páginas de cada causa.
Corre solo en GitHub cada vez que cambia un desafío (.github/workflows/datos.yml).
Para correrlo a mano: python3 herramientas/generar_datos.py
"""
import html
import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
LARGO_RESUMEN = 240  # el resumen suma frases del primer párrafo mientras no pase de este largo


def texto(fragmento):
    sin_notas = re.sub(r'<sup>.*?</sup>', '', fragmento, flags=re.S)
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', sin_notas))).strip()


def paginas():
    """Tema → archivo, según la tabla PAGINAS de js/app.js."""
    app = (RAIZ / 'js/app.js').read_text(encoding='utf-8')
    tabla = re.search(r'var PAGINAS = \{(.*?)\};', app, re.S).group(1)
    return dict(re.findall(r"'([^']+)':'([^']+)'", tabla))


def desafios_listos():
    """Temas marcados listo:true en js/datos/areas.js, en el orden del mapa."""
    areas = (RAIZ / 'js/datos/areas.js').read_text(encoding='utf-8')
    return re.findall(r"\{id:'([^']+)'[^}]*listo:true", areas)


def resumen(parrafo):
    frases = re.split(r'(?<=[.!?»])\s+', parrafo)
    r = frases[0]
    for f in frases[1:]:
        if len(r) + 1 + len(f) > LARGO_RESUMEN:
            break
        r += ' ' + f
    return r


def acciones_de(tema, archivo):
    s = (RAIZ / 'desafio' / f'{archivo}.html').read_text(encoding='utf-8')
    p3 = re.search(r'id="p3">(.*?)</section>', s, re.S).group(1)
    out = []
    for m in re.finditer(r'<div class="circulo" id="(hacer-\d+)">(.*?)</div>', p3, re.S):
        hid, cuerpo = m.group(1), m.group(2)
        out.append({
            'tema': tema,
            'n': int(hid.split('-')[1]),
            'donde': texto(re.search(r'class="donde">(.*?)</p>', cuerpo, re.S).group(1)),
            't': texto(re.search(r'<h3>(.*?)</h3>', cuerpo, re.S).group(1)),
            'r': resumen(texto(re.search(r'</h3>\s*<p>(.*?)</p>', cuerpo, re.S).group(1))),
            'url': f'desafio/{archivo}.html#{hid}',
        })
    return out


def orgs_de(archivo):
    s = (RAIZ / 'desafio' / f'{archivo}.html').read_text(encoding='utf-8')
    m = re.search(r'id="p7">(.*?)</section>', s, re.S)
    if not m:
        return []
    out = []
    bloque = m.group(1)
    for url, img, cuerpo in re.findall(r'<a href="([^"]+)">(<img[^>]*>)(.*?)</a>', bloque, re.S):
        n = re.search(r'<h3>(.*?)</h3>', cuerpo, re.S)
        dom = re.search(r'domain=([^&"]+)', img)  # el dominio del ícono de la organización
        if n:
            out.append({'n': texto(n.group(1)), 'url': html.unescape(url), 'dom': dom.group(1) if dom else ''})
    return out


def escribir(ruta, cabecera, nombre, valor):
    cuerpo = json.dumps(valor, ensure_ascii=False, indent=1)
    nuevo = f'{cabecera}\nwindow.{nombre} = {cuerpo};\n'
    archivo = RAIZ / ruta
    if archivo.read_text(encoding='utf-8') != nuevo:
        archivo.write_text(nuevo, encoding='utf-8')
        print(f'actualizado: {ruta}')
    else:
        print(f'sin cambios: {ruta}')


def main():
    pag = paginas()
    acciones = []
    for tema in desafios_listos():
        if tema in pag and (RAIZ / 'desafio' / f'{pag[tema]}.html').exists():
            acciones += acciones_de(tema, pag[tema])
    escribir('js/datos/acciones.js',
             '/* Minga Social · acciones de cada desafío. Las genera herramientas/generar_datos.py desde desafio/*.html: no editar a mano. */',
             'ACCIONES', acciones)

    # Organizaciones: se mantiene el orden que ya tenía el archivo y los desafíos nuevos van al final.
    previo = (RAIZ / 'js/datos/orgs-desafios.js').read_text(encoding='utf-8')
    orden = re.findall(r'^ "([^"]+)": \[', previo, re.M)
    temas = [t for t in orden if t in pag] + [t for t in pag if t not in orden]
    orgs = {}
    for tema in temas:
        if (RAIZ / 'desafio' / f'{pag[tema]}.html').exists():
            lista = orgs_de(pag[tema])
            if lista:
                orgs[tema] = lista
    escribir('js/datos/orgs-desafios.js',
             '/* Minga Social · organizaciones de cada desafío. Las genera herramientas/generar_datos.py desde desafio/*.html: no editar a mano.\n   Las usa la página de cada causa. */',
             'ORGS_DESAFIOS', orgs)


if __name__ == '__main__':
    main()
