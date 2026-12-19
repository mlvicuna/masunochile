---
name: "minga-desarrollar-desafio"
description: "Estructura de la página de cada desafío de +1 la minga social (desafio/*.html): qué secciones lleva, en qué orden, qué va en cada una, largos, fuentes y archivos de datos. Usar al escribir un desafío nuevo o al rehacer uno existente."
---

# Desarrollar un desafío de +1

Esta skill define la estructura. La voz está en minga-tono y el ángulo, en minga-foco: léelas antes de escribir. La plantilla de referencia son las páginas rehechas el 19 de diciembre de 2026 (pantallas, primera-infancia, proteccion-infancia, salud-mental-jovenes). Si una página anterior no coincide con esta skill, manda la skill.

## Para quién es la página
Para dos lectores a la vez. Uno lee solo la cabecera y se va: tiene que irse sabiendo qué pasa, por qué le toca y qué puede hacer. El otro lee todo y quiere comprobarlo: cada cifra tiene su nota y su fuente.

## Orden de la página

### Cabecera (sin número)
1. **Migas**: Causas › causa principal (la primera de `areas` en `js/datos/areas.js`) › nombre del desafío.
2. **Título (h1)**: el nombre del desafío tal como está en `areas.js`.
3. **«Si solo lees esto»**: reemplaza a la antigua entrada (`p.entrada`), que ya no se usa. Ver la sección siguiente.
4. **Botón** «Esto me importa. ¿Qué puedo hacer?», que lleva a `#p3`.
5. **Foto** con pie: personas comunes, aspecto chileno o latino. El pie repite la cifra principal. La foto se registra en `js/datos/fotos.js`.
6. **Desafíos relacionados** (salen de `js/datos/relacionados.js`) y el **índice** «En este desafío».

### Si solo lees esto
Su trabajo es uno solo: que quien no va a leer nada más quede involucrado y termine pensando «esto me importa, ¿qué puedo hacer?», que es justo lo que dice el botón que va debajo. Es un gancho, no un índice.

Va justo debajo del título y antes del botón. No lleva número ni aparece en el índice. Tiene el título «Si solo lees esto» y uno o dos párrafos de texto corrido.

- Toma lo más fuerte de toda la página: las una o dos cifras que más sorprenden de la sección 1, lo que hace que esto sea asunto de cualquiera (sección 2) y el hallazgo de la evidencia que muestra que una persona común sí puede cambiar algo (sección 5).
- Primer párrafo: el problema, concreto y reconocible. Conviene llevar la cifra a una escala que se vea («en un curso de 40 alumnos, unos diez…»).
- Segundo párrafo: que una persona común puede hacer algo, y que el lector puede ser esa persona. Termina apuntando al lector, para que el botón de abajo sea la respuesta natural.
- **No lista las acciones**: esas las responde el botón y la sección 3. Si el bloque ya las dice, el botón sobra.
- No repite los subtítulos de las secciones ni usa rótulos o viñetas.
- Frases cortas, con filo, sin asustar ni culpar (minga-tono). Si la evidencia muestra asociación y no causa, el verbo no debe sugerir causa («tienen menos riesgo», no «reduce el riesgo»).

Reglas:
- Máximo 120 palabras.
- No trae datos nuevos: toda cifra que aparezca aquí debe estar en el cuerpo, con la misma nota (`<sup>`).
- Se escribe al final, cuando el resto de la página ya está cerrado.
- Prueba: si alguien lee solo esto, ¿quiere apretar el botón? Si no, se reescribe.

### 1. Lo que está pasando (`#p1`)
Unas 1.350 a 1.600 palabras. Un párrafo de apertura con la situación humana, y después 4 a 6 subtemas (h3), cada uno con cifras chilenas primero y comparación internacional después. Lleva 2 gráficos de barras (`.grafico`, con `role="img"` y un `aria-label` que diga todas las cifras, la fuente en `small` y su nota). Agrega 3 a 5 «puertas» (`aside.puerta`) hacia desafíos vecinos: una frase o un dato que conecta y el enlace «Ver [desafío] ›». Si el desafío vecino todavía no tiene página, el enlace va a `../#/tema/<id>` con `data-prep`.

### 2. Por qué también es asunto tuyo (`#p2`, fondo oscuro `.tuyo`)
Un solo párrafo de unas 160 a 190 palabras. Muestra quién puede notar o cambiar esto en la vida diaria (la tía, el vecino, el entrenador) y termina en la idea de que cualquiera de nosotros puede ser parte. Sin cifras, o con una como máximo.

### 3. Cómo hacerse cargo (`#p3`)
Unas 630 a 875 palabras. Un párrafo de entrada que muestra la escalera de las acciones (de cerca a más lejos) y exactamente **3 círculos** (`.circulo`, con id `hacer-1`, `hacer-2` y `hacer-3`), de lo más cercano y fácil a lo más comprometido:
- `p.donde`: dónde o con qué frecuencia («Con un joven que tengas cerca», «Una vez a la semana, durante un año»).
- `h3`: la acción, empezando con verbo en infinitivo.
- Un párrafo que dice por qué sirve (con evidencia y nota), cómo hacerlo paso a paso, adónde ir en Chile (programas reales con su nota) y qué cuidar. Si la evidencia es débil, se dice.

Estas tres acciones alimentan `js/datos/acciones.js`, que se genera con `web-masuno/generador/acciones_minga.py`: no se edita a mano.

### 4. Organizaciones que trabajan en esto (`#p7`)
El id es `p7` por razones históricas, pero va en cuarto lugar. Empieza con la frase fija «Hay personas que ya están trabajando en esto. Conoce lo que hacen y, si quieres hacer más, súmate.». Después vienen 8 o 9 organizaciones chilenas (`.orgs`), cada una con su favicon, su nombre, una frase sobre lo que hace y su dominio. Solo se incluyen organizaciones que existen y tienen sitio activo. La lista se copia a `js/datos/orgs-desafios.js`.

### 5. Lo que muestra la evidencia (`#p4`)
Unas 500 a 1.100 palabras, en 6 a 9 subtemas (h3) con títulos que afirman algo («Preguntar no hace daño», «Los adultos cercanos protegen»). Prioriza revisiones sistemáticas, metaanálisis y ensayos. Cuando un estudio muestra asociación y no causa, se dice.

### 6. Lo que todavía no sabemos (`#p5`)
Unas 190 a 265 palabras: los datos que faltan en Chile, las cifras viejas y los programas que nadie ha evaluado. Cierra con un recuadro `.nosabe` que diga que, aun así, lo que se sabe alcanza para actuar, y por qué.

### Para profundizar (`#p6`, sin número)
Unas 450 a 550 palabras. Tiene tres grupos, en este orden: **Charlas** (3 o 4, TED u otras, con video incrustado, duración e idioma de los subtítulos), **Libros** (2, con editorial y año) y **Guías** (2 o 3, gratuitas, de preferencia chilenas). Cada recurso lleva una frase sobre de qué trata y otra sobre por qué sirve para actuar.

### Notas y fuentes (`#notas`)
Entre 50 y 70 notas, numeradas en el orden en que aparecen. Formato: autor o institución, título con enlace, publicación o editorial (año). Cuando ayuda, se agrega una frase con el dato exacto que se cita. No hay cifra sin nota.

## Al terminar
- Marcar `listo:true` y revisar la descripción `d` en `js/datos/areas.js`.
- Actualizar `js/datos/relacionados.js` (debe seguir siendo JSON válido después del signo igual).
- Regenerar `acciones.js` con el generador de web-masuno.
- Revisar que las puertas y los relacionados de los otros desafíos apunten bien a este.
