#!/usr/bin/env python3
"""Revisa los desafíos contra las reglas que se pueden medir de las skills
minga-tono y minga-desarrollar-desafio. No cambia ningún archivo.

  python3 herramientas/revisar.py                  todas las páginas
  python3 herramientas/revisar.py suicidio duelo   solo esas, con sus subtítulos para leerlos
  python3 herramientas/revisar.py --antes-de-publicar   lo usa .claude/settings.json

ERROR impide publicar. AVISO pide mirar. Una oración de más de 25 palabras es un ERROR.
Lo que no se puede medir (que el texto invite, que no culpe, que la acción tenga respaldo)
se revisa leyendo: ver CLAUDE.md.
"""
import glob, html, json, os, re, sys

sys.dont_write_bytecode = True  # sin carpeta __pycache__ en el repositorio
from generar_compartir import GENERALES, con_tarjeta  # noqa: E402

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MONEDA = r'(?:pesos|dólar(?:es)?|euros?|libras esterlinas|UF|UTM)'
DINERO = re.compile(
    r'(?:US)?[$€£]\s?\d'
    r'|\b\d[\d.,]*\s+(?:mil\s+|millones\s+|billones\s+)*(?:de\s+)?' + MONEDA + r'\b'
    r'|\b(?:mil|cien|millón|millones|miles)\s+(?:de\s+)?' + MONEDA + r'\b'
    r'|\bcada (?:dólar|peso) invertido'
    r'|\b(?:un|dos|tres|cuatro|cinco|diez|veinte) (?:dólar(?:es)?|euros?|pesos)\b')
COLOQUIAL = re.compile(r'\b(?:plata|platas|lucas|pega|pegas|guata|cachai|bacán|al tiro|cabros?|cabras? chicas?)\b', re.I)
TICS = re.compile(r'\b(?:precisamente|en el fondo|conviene)\b', re.I)
SECCIONES = ['p1', 'p2', 'p3', 'p7', 'p4', 'p5', 'p6']
# Diseño en dos partes (css/desafio.css): primero lo que puede hacer el lector y después el tema a fondo.
SECCIONES_DOS_PUERTAS = ['p2', 'p3', 'p7', 'p1', 'p4', 'p5', 'p6']
LARGOS = {'p1': (1350, 1850), 'p2': (120, 190), 'p3': (400, 600), 'p4': (500, 1100), 'p5': (190, 265), 'p6': (450, 550)}
MARGEN = 0.1
# En pantalla se lee con menos atención que en papel. Una oración larga no deja publicar; un párrafo largo solo avisa.
MAX_ORACION, MAX_PARRAFO = 25, 100
BLOQUES = (r'</?(?:p|h\d|li|ol|ul|dl|dt|dd|div|section|article|small|blockquote|figure|figcaption|aside|summary|details|nav|main'
           r'|header|footer|button|form|label|select|option|table|tr|t[dh]|title|br)\b[^>]*>|<a class="(?:sigue|buscar-orgs)"[^>]*>')
# Dos textos unidos solo por etiquetas, sin espacio, se ven separados en pantalla: el título y la fecha de una tarjeta.
PEGADO = re.compile(r'(?<=[\w.?!…%»)›])(?:<[^>]+>)+(?=[A-ZÁÉÍÓÚÑ¿¡«])')
CITA = re.compile(r'«[^»]*»|“[^”]*”')
# El teléfono de ayuda va junto a cuándo llamar, aunque la oración quede larga. «En Chile, 120 de cada mil» no es un teléfono.
TELEFONO = re.compile(
    r'\*\d{4}\b|\b(?:\d{3} ?){2}\d{3,4}\b|\b9 \d{4} \d{4}\b'
    r'|\b(?:[Aa]l|[Ee]l) 1[345]\d\d?\b(?! ?%|[.,]\d| (?:por ciento|mil|de cada)\b)'
    r'|[:,(] ?1[345]\d\d?(?=[.;:)]|, |$)')
CADENA = re.compile(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"")
# Manera de abrir «Lo que está pasando» (data-apertura en #p1). Ninguna se usa en más de MAX_APERTURA desafíos.
APERTURAS = {'supuesto', 'directa', 'historia', 'recorrido', 'escena', 'pregunta', 'contraste', 'objeto', 'voz', 'antes-y-ahora'}
MAX_APERTURA = 5
# «De los que tenían voluntarios a cargo, cerca de uno.»: falta decir uno de qué y qué le pasó. Hay que volver a leerla.
NUM = (r'(?!(?:19|20)\d\d\b)(?:(?:\d[\d.,]*|un[oa]?|ningun[oa]|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|veinte|treinta|cuarenta|cincuenta'
       r'|cien|mil|la mitad|(?:un|una|dos|tres|cuatro) (?:tercios?|cuartos?|quintos?|(?:tercera|cuarta|quinta|décima) partes?))'
       r'(?: ?%| por ciento| puntos)?(?: de cada [\w.]+)?)')
SIN_SUJETO = re.compile(
    r'^(?:(?:De|Entre|En|Con|A|Para) )?(?:los|las|el|la|quienes|ellos|ellas|otros|otras|Los|Las|El|La)\b(?:(?!, y )[^.;:])*, '
    r'(?:(?:solo|apenas|casi|cerca|unos|unas|el|más|menos|poco|algo|alrededor|en|de|que|a) )*' + NUM + r'\.?$')
# Una acción que parte por el estudio y no por la idea: «En Nueva York siguieron a…», «Una revisión de 46 estudios encontró…».
PARTE_CON_ESTUDIO = re.compile(
    r'^(?:En (?!Chile la|Chile,? (?:el|los|las)\b)(?:\w+ (?:\w+ )?(?:de )?)?[A-ZÁÉÍÓÚÑ]\w+'
    r'|(?:En|Al reunir|Según|Al revisar)\b[^,.]*\b(?:estudios?|ensayos?|experimentos?|evaluaci(?:ón|ones)|revisi(?:ón|ones)|encuestas?|pilotos?)\b'
    r'|(?:Una?|La|El|Los|Las|\w+) (?:\w+ )?(?:estudios?|ensayos?|experimentos?|evaluaci(?:ón|ones)|revisi(?:ón|ones)|encuestas?)\b)')


def limpio(s):
    s = re.sub(r'<(script|style)\b.*?</\1>', ' ', s, flags=re.S)
    s = re.sub(r'<sup>.*?</sup>', '', s, flags=re.S)
    s = re.sub(r'<(/?)(p|h\d|li|div|section|small|figcaption|aside)\b[^>]*>', ' ', s)
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s)).strip()


def trozo(t, m):
    return '«…' + t[max(0, m.start() - 45):m.end() + 35].strip() + '…»'


def lenguaje(t):
    err = [f'cifra de dinero: {trozo(t, m)}' for m in DINERO.finditer(t)]
    # Las citas textuales de una persona se dejan como las dijo.
    s = re.sub(r'«[^»]*»', lambda m: '«' + ' ' * (len(m[0]) - 2) + '»', t)
    err += [f'palabra coloquial: {trozo(t, m)}' for m in COLOQUIAL.finditer(s)]
    return err


def lectura(s):
    """Oraciones (error) y párrafos (aviso) demasiado largos. No mira las notas ni los teléfonos de ayuda,
    y una cita textual cuenta como una palabra, porque se deja como la dijeron."""
    s = re.sub(r'<(script|style)\b.*?</\1>|<sup>.*?</sup>', '', s.split('id="notas"')[0], flags=re.S)
    s = PEGADO.sub('<br>', re.sub(r'<div class="ayuda.*?</div>', '', s, flags=re.S))
    err, avi = [], []
    for b in re.split(BLOQUES, s):
        t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', b))).strip()
        for x in re.split(r'(?<=[.!?…])[»)]?\s+(?=[A-ZÁÉÍÓÚÑ¿¡«\d])', CITA.sub('«cita»', t)):
            n = len(re.findall(r'\S*\w\S*', x))
            if n > MAX_ORACION and not TELEFONO.search(x):
                err.append(f'oración de {n} palabras (máximo {MAX_ORACION}): «{x[:90]}…»')
        n = len(re.findall(r'\S*\w\S*', t))
        if n > MAX_PARRAFO:
            avi.append(f'párrafo de {n} palabras (hasta {MAX_PARRAFO}): «{t[:70]}…»')
    return err, avi


def claridad(s):
    """Avisos sobre lo que obliga a leer dos veces. No reemplazan la lectura: solo encuentran las formas más repetidas."""
    s = re.sub(r'<(script|style)\b.*?</\1>|<sup>.*?</sup>', '', s.split('id="notas"')[0], flags=re.S)
    avi = []
    for b in re.split(BLOQUES, s):
        t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', b))).strip()
        avi += [f'cifra sin su sujeto o su verbo: «{x}»' for x in re.split(r'(?<=[.!?…])\s+', t) if SIN_SUJETO.search(x)]
    for x in re.findall(r'<div class="circulo".*?</h3>\s*<p>(.*?)</p>', s, re.S):
        t = limpio(x)
        if PARTE_CON_ESTUDIO.search(t):
            avi.append(f'la acción parte con el estudio y no con la idea: «{t[:80]}…»')
    return avi


def otros_textos():
    """Lo que se lee fuera de los desafíos. No entran el buscador de organizaciones (catastro.js), que trae los textos
    de su base, ni js/temas y reflexion.js, que son textos antiguos y no se ven en ninguna página."""
    leer = lambda r: open(os.path.join(RAIZ, r), encoding='utf-8').read()
    cadenas = lambda s: [re.sub(r'\\(.)', lambda m: ' ' if m[1] in 'nt' else m[1], a or b) for a, b in CADENA.findall(s)]
    yield 'js/datos/noticias.js', re.findall(r'"(?:gancho|que|importa)": "((?:[^"\\]|\\.)*)"', leer('js/datos/noticias.js'))
    destacados = re.findall(r'"destacado": (\{.*?\n\})(?=,?\n)', leer('js/datos/noticias.js'), re.S)
    entradas = re.findall(r'"entrada": (\[.*?\n\])', leer('js/datos/noticias.js'), re.S)
    yield 'js/datos/noticias.js (entrada)', [x for p in entradas for x in re.findall(r'"((?:[^"\\]|\\.)*)"', p)]
    yield 'js/datos/noticias.js (destacado)', [x for p in destacados for x in re.findall(r'"((?:[^"\\]|\\.)*)"(?!:)', p)]
    for r in ('js/datos/areas.js', 'js/inicio.js', 'js/app.js'):
        yield r, cadenas(leer(r))
    for r in [*GENERALES, 'noticias.html'] + [os.path.relpath(x, RAIZ) for x in sorted(glob.glob(os.path.join(RAIZ, 'noticia', '*.html')))]:
        yield r, [leer(r)] + cadenas(' '.join(re.findall(r'<script>(.*?)</script>', leer(r), re.S)))


def tarjeta(ruta):
    """La foto, el título y la descripción que salen al compartir. Una página copiada de otra trae las de la otra."""
    t = con_tarjeta(ruta)
    if t is None:
        return ['falta en js/datos/areas.js, o no tiene su descripción (d)']
    if t != open(ruta, encoding='utf-8').read():
        return ['la tarjeta para compartir falta o es de otra página: correr python3 herramientas/generar_compartir.py']
    return []


def pagina(ruta):
    s = open(ruta, encoding='utf-8').read()
    if 'class="parte' not in s:
        return [], [], []          # redirección, sin contenido propio
    err, avi = lenguaje(limpio(s)) + tarjeta(ruta), []
    for m in re.finditer(r'(?:aria-label|alt|title|content)="([^"]*)"', s):
        err += lenguaje(m[1])
    secciones = SECCIONES_DOS_PUERTAS if 'class="dos-puertas"' in s else SECCIONES
    pos = [s.find(f'id="{i}"') for i in secciones]
    if -1 in pos:
        err.append('faltan secciones: ' + ', '.join(i for i, p in zip(secciones, pos) if p < 0))
    elif pos != sorted(pos):
        err.append('las secciones no están en el orden que pide su diseño')
    usos = re.findall(r'<a href="#n(\d+)">(\d+)</a>', s)
    notas = re.findall(r'<li id="n(\d+)"', s)
    if any(a != b for a, b in usos):
        err.append('hay notas cuyo número no coincide con su enlace')
    if {a for a, _ in usos} != set(notas) or len(notas) != len(set(notas)):
        err.append('hay notas sin usar, repetidas o sin fuente')
    orden = list(dict.fromkeys(int(a) for a, _ in usos))
    if orden != sorted(orden):
        avi.append('las notas no están numeradas en el orden en que aparecen')
    if not 40 <= len(notas) <= 70:
        avi.append(f'{len(notas)} notas (la skill pide entre 40 y 70)')
    if s.count('class="circulo"') > 3:
        err.append('más de tres acciones')
    for g in re.findall(r'<div class="grafico"[^>]*>', s):
        if 'role="img"' not in g or 'aria-label=' not in g:
            err.append('un gráfico no tiene su descripción')
    for h in set(re.findall(r'href="([\w-]+\.html)', s)):
        if not os.path.exists(os.path.join(RAIZ, 'desafio', h)):
            err.append(f'enlace a una página que no existe: {h}')
    n = sum(len(limpio(x).split()) for x in re.findall(r'<p class="entrada".*?</p>', s, re.S))
    if not 100 <= n <= 160:
        avi.append(f'bajada de {n} palabras (100 a 160)')
    for i, (a, b) in LARGOS.items():
        m = re.search(rf'<section[^>]*id="{i}".*?</section>', s, re.S)
        n = len(limpio(m[0]).split()) if m else 0
        if m and not a * (1 - MARGEN) <= n <= b * (1 + MARGEN):
            avi.append(f'sección {i} de {n} palabras ({a} a {b})')
    t = limpio(s[:s.find('id="notas"')])
    avi += [f'muletilla: {trozo(t, m)}' for m in TICS.finditer(t)]
    largas, parrafos = lectura(s)
    err += largas; avi += parrafos + claridad(s)
    tit = [limpio(x) for x in re.findall(r'<h[23][^>]*>(.*?)</h[23]>', s, re.S)]
    return err, avi, tit


def aperturas():
    """Qué desafíos usan cada manera de abrir. Solo la llevan las páginas ya reescritas."""
    d = {}
    for r in sorted(glob.glob(os.path.join(RAIZ, 'desafio', '*.html'))):
        m = re.search(r'id="p1" data-apertura="([^"]*)"', open(r, encoding='utf-8').read())
        if m:
            d.setdefault(m[1], []).append(os.path.basename(r)[:-5])
    return d


def main():
    args = sys.argv[1:]
    gancho = '--antes-de-publicar' in args
    if gancho:
        try:
            orden = json.load(sys.stdin).get('tool_input', {}).get('command', '')
        except ValueError:
            orden = ''
        if not re.search(r'\bgit\b[^\n;&|]*\bpush\b', orden):
            return 0
        args = []
    rutas = [os.path.join(RAIZ, 'desafio', a.replace('.html', '') + '.html') for a in args] \
        or sorted(glob.glob(os.path.join(RAIZ, 'desafio', '*.html')))
    errores, avisos, salida = 0, 0, []
    for r in rutas:
        e, a, tit = pagina(r)
        errores += len(e); avisos += len(a)
        if e or args or (a and not gancho):
            salida.append('\n' + os.path.relpath(r, RAIZ))
        salida += ['  ERROR  ' + x for x in e]
        if not gancho:
            salida += ['  AVISO  ' + x for x in a]
        if args:
            salida.append('  Subtítulos, para leer uno por uno:')
            salida += ['    · ' + x for x in tit]
    if not args:
        for r in list(GENERALES) + \
                 [os.path.relpath(x, RAIZ) for d in ('js/datos', 'js/temas') for x in sorted(glob.glob(os.path.join(RAIZ, d, '*.js')))
                  if not x.endswith('catastro.js')]:  # el catastro son nombres propios de clubes
            e = lenguaje(limpio(open(os.path.join(RAIZ, r), encoding='utf-8').read())) + (tarjeta(os.path.join(RAIZ, r)) if r in GENERALES else [])
            errores += len(e)
            if e:
                salida.append('\n' + r); salida += ['  ERROR  ' + x for x in e]
        vistas = set(salida)          # una misma oración puede salir en varias páginas: se cuenta una vez
        for r, textos in otros_textos():
            e, a = [], []
            for largas, parrafos in ((l, p + claridad(x)) for x in textos for l, p in [lectura(x)]):
                e += ['  ERROR  ' + x for x in largas if '  ERROR  ' + x not in vistas]
                a += ['  AVISO  ' + x for x in parrafos if not gancho and '  AVISO  ' + x not in vistas]
            vistas.update(e + a)
            errores += len(e); avisos += len(a)
            if e or a:
                salida += ['\n' + r] + e + a
        rel = open(os.path.join(RAIZ, 'js/datos/relacionados.js'), encoding='utf-8').read()
        try:
            json.loads(rel[rel.index('=') + 1:].strip().rstrip(';'))
        except ValueError:
            errores += 1; salida.append('\njs/datos/relacionados.js\n  ERROR  dejó de ser JSON válido')
    if not gancho:
        salida.append('\nAperturas usadas, para no repetirlas:')
        for k, v in sorted(aperturas().items()):
            salida.append(f'    · {k} ({len(v)}): ' + ', '.join(v))
            if k not in APERTURAS or len(v) > MAX_APERTURA:
                avisos += 1
                salida.append(f'  AVISO  la apertura «{k}» ' + ('no está en la lista' if k not in APERTURAS else f'se repite en más de {MAX_APERTURA} desafíos'))
    if any(x.startswith('  ERROR  oración') for x in salida):
        salida.append('\nUna oración larga se parte en dos que se entiendan solas, sin pedazos sueltos y sin cambiar el dato.'
                      '\nLas noticias se corrigen en js/datos/noticias.js y después se corre python3 herramientas/generar_noticias.py.')
    salida.append(f'\n{errores} errores, {avisos} avisos.')
    if gancho:
        if errores:
            print('No se publica: la revisión encontró errores.\n' + '\n'.join(salida), file=sys.stderr)
            return 2
        return 0
    print('\n'.join(salida))
    return 1 if errores else 0


if __name__ == '__main__':
    try:
        sys.exit(main())
    except Exception as x:          # si la revisión no pudo terminar, tampoco se publica
        if '--antes-de-publicar' not in sys.argv:
            raise
        print(f'No se publica: la revisión no pudo terminar ({type(x).__name__}: {x}).', file=sys.stderr)
        sys.exit(2)
