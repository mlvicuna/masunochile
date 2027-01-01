# Minga Social (+1): cómo se trabaja en este sitio

## Siempre, sin que haya que pedirlo
Antes de escribir o cambiar cualquier texto del sitio, cargar estas cuatro skills y seguirlas:
1. **minga-tono**: la voz.
2. **minga-foco**: el ángulo, qué puede hacer cada persona.
3. **minga-redaccion**: cómo se cuentan los datos, con una tesis y en prosa. La versión que vale es la de este repositorio, `.claude/skills/minga-redaccion/SKILL.md`. Si también aparece la del plugin, es más antigua: no se usa. Los cambios a esta skill se hacen en ese archivo.
4. **minga-desarrollar-desafio**: la estructura de cada página.

Si alguna no está disponible, decirlo antes de empezar y seguir al menos las reglas de más abajo. Si una skill y este archivo se contradicen, vale la regla más estricta y se avisa.

## Reglas que no se rompen
- **Ninguna cifra de dinero**: ni precios, ni sueldos, pensiones, bonos, fondos, deudas, estafas o presupuestos, tampoco en notas ni noticias. Se dice con palabras, porcentajes o comparaciones.
- **Nada coloquial**: «dinero», nunca «plata»; «trabajo», nunca «pega». Los subtítulos nombran el tema con sobriedad: «El acceso al tratamiento», no «Cuando falta la plata». Las citas textuales se respetan.
- **Sin culpables ni política**, sin asustar y sin culpar al lector.
- **Los datos se traducen.** Cada desafío tiene una tesis apoyada en al menos dos fuentes, y el texto explica qué significan los datos en vez de ponerlos en fila. Lo que es interpretación se nota como tal. Las acciones son breves. El modelo es `desafio/soledad.html`; las páginas que aún no se reescriben no sirven de modelo de redacción.
- **Primero, por qué importa.** Los datos dicen cuánto; el texto tiene que hacer sentir por qué. En todo el sitio se busca qué pierde una persona cuando vive el problema, a quién le pesa más y cómo es la vida cuando eso está bien. También se busca dónde se reconoce el lector. En los desafíos eso se entiende al comienzo de la página, sin abrir ningún desplegable. En una noticia basta con una de esas respuestas, en «por qué te importa». Se muestra con hechos y personas, sin frases solemnes, sin dar pena y sin prometer más de lo que dice la fuente. Las cinco preguntas y un ejemplo están en la skill minga-redaccion, sección 1.
- **Oraciones cortas.** En pantalla se lee con menos atención que en papel. Va una idea por oración, con 25 palabras como máximo, salvo en las citas textuales y los teléfonos de ayuda. Al partir una oración no quedan pedazos sueltos: cada una se entiende sola. Los párrafos no pasan de 100 palabras y suelen ser bastante más cortos. «Por qué también es asunto tuyo» va en dos a cuatro párrafos, aunque una versión antigua de la skill minga-desarrollar-desafio pida uno solo. Una oración que pasa de 25 palabras no deja publicar: `revisar.py` la marca como error en los desafíos, las noticias, la portada y las páginas generales. Un párrafo largo solo da un aviso. Quedan fuera las descripciones del buscador de organizaciones, que vienen de su base.
- **Se entiende a la primera.** Si hay que volver a leer una oración, está mal escrita, aunque sea corta. Precisa vale más que elegante.
  - **Cada cifra dice de quién es y qué le pasó.** El sujeto y el verbo se escriben, aunque se repitan. No se deja que el lector complete la frase con lo que leyó antes.
    - No: «De cada cien sin cuidadores, unos cuatro morían cada año. De los que tenían voluntarios a cargo, cerca de uno.»
    - Sí: «De 100 árboles que no tenían cuidadores, 4 se murieron cada año. De los que sí tenían voluntarios, se murió solo 1.»
  - **El orden es directo:** primero quién, después qué le pasó. No: «De los hombres, lo hizo por eso uno de cada diez». Sí: «Solo uno de cada diez hombres lo hizo por eso».
  - **Las palabras que reemplazan a otra** («los demás», «las segundas», «la otra», «eso») van solo si se sabe al instante a quién nombran. Si no, se escribe el nombre.
  - **La prueba:** se tapa la oración anterior. Si la que queda no se entiende, se corrige.
  - **«Revisar todo» es leer todo.** Se lee cada página completa, oración por oración, sin un filtro que elija qué leer. `revisar.py` encuentra solo una parte. Si algo quedó sin leer, se dice.
  - **Si la comparación no hace falta, no va.** Antes de arreglar las cifras se prueba a decir solo la idea: «los que tenían voluntarios a cargo morían bastante menos que los demás». La cifra exacta queda en la nota.
  - **Se dice la idea y se termina.** No va una frase final que suene a proverbio o repita lo ya dicho: «Plantar toma unas horas, y la sombra depende de lo que viene después».
- **Las acciones parten por la idea, no por el estudio.** La primera oración dice por qué sirve lo que se propone. El estudio viene después y la apoya, en una o dos oraciones cortas.
  - No: «En Nueva York siguieron a los árboles jóvenes de las veredas…»
  - Sí: «Los árboles jóvenes necesitan que alguien los riegue y esté pendiente de ellos. En Nueva York, los que tenían voluntarios a cargo morían bastante menos que los demás.»
  - Se puede partir por el estudio solo si es una historia que se entiende sola y muestra a personas haciendo lo mismo que se propone. Al corregir varias acciones no se usa un mismo molde en todas.
  - `revisar.py` avisa de las cifras sin sujeto o sin verbo y de las acciones que parten por el estudio. Encuentra las formas más repetidas, no todas: igual se lee.
- **No todas las páginas empiezan igual.** Antes de escribir se mira qué aperturas ya se usaron (las lista `herramientas/revisar.py`), se elige otra y se anota en `data-apertura`, en la sección `#p1`. Una misma manera se repite en cinco desafíos como máximo, y nunca en dos seguidos.
- **Toda cifra lleva su nota**, con una fuente que se abrió y se leyó.
- **Los videos se buscan también en YouTube y Vimeo**, sin limitarse a TED. Cada desafío lleva al menos uno chileno, y si no se encuentra, se avisa.
- **Las cifras calzan entre páginas.** Antes de publicar una cifra sobre Chile, se busca si otro desafío o noticia ya habla de lo mismo. Si las cifras difieren, se abren las dos fuentes y se usa la misma, o se explica por qué son distintas. El detalle está en la skill minga-redaccion, sección 2.
- **No se califica ni se compara el respaldo de las acciones**, en ninguna parte del sitio, tampoco en las notas. No van frases como «el respaldo es débil», «aquí la evidencia es más sólida», «es la acción con mejor respaldo» o «nadie lo ha medido». Si una acción tiene respaldo, basta. Sí se cuenta qué encontró cada estudio, aunque el efecto sea pequeño o no lo haya, y se dice «se asocia a» cuando no muestra causa. Los datos que faltan en Chile van en «Lo que todavía no sabemos». Las acciones se ordenan solo por el compromiso que piden. Esta regla vale por sobre la skill minga-desarrollar-desafio, que pide decir cuando la evidencia es débil.
- **Nada de actualidad puntual en los desafíos** (`desafio/*.html`): cada página debe seguir siendo cierta en dos años. No van casos policiales, tragedias recientes, anuncios, proyectos de ley en trámite, campañas con fecha ni frases como «este año», «ahora se discute» o «todavía no se publica». Un caso real se cuenta sin fecha y solo si enseña algo. Las encuestas, los censos y las leyes vigentes sí van, con su año, porque el año es parte del dato. La bajada (`p.entrada`) es más estricta: no lleva cifras que cambian de un trimestre a otro, como el número de desempleados, aunque tengan fecha. No: «A fines de 2026, más de un millón de personas buscaba trabajo». Sí: «En Chile, buscar trabajo puede tomar muchos meses». La cifra va en el cuerpo, con su año, o en la nota.
- **Las noticias sí son actualidad** (`js/datos/noticias.js`): son la puerta de entrada. Se toman de la prensa, se cuentan también en Instagram y llevan a los desafíos. Llevan su fecha y siguen las demás reglas: sin cifras de dinero, sin política ni culpables, con el enlace a su fuente. La noticia es corta: qué pasó, por qué te importa y el desafío. No lleva acciones propias: el botón «¿Qué puedo hacer?» va directo a las acciones del desafío principal. Antes de publicarla se revisa que ese desafío tenga una acción que responda a la noticia; si falta, se avisa. El modelo de redacción es la noticia `soledad-mayores`. Si una noticia toca varios desafíos, el primero de `temas` es el principal: el que responde a lo que pasó y al que lleva el botón. Los demás salen como enlace pequeño.
- **Cada noticia se piensa de nuevo.** Aquí no hace falta un ejecutor ni una plantilla, sino alguien que piense y proponga. Lo que se repite de un día a otro es esta manera de trabajar, no el resultado.
  1. **Entender qué hay ahí.** Leer la noticia completa y buscar más allá de ella. ¿Qué tiene de humano? ¿Por qué le importaría a alguien con oportunidades que no vive ese problema? ¿Qué podría hacer?
  2. **Encontrar lo más fuerte que tiene esta noticia.** Puede ser un dato, una frase, una persona, un objeto, una comparación, algo que resultó bien o una pregunta. Cambia cada vez. Si nada es fuerte, se sigue buscando o se deja simple; no se rellena.
  3. **Dejar que la forma nazca del contenido.** Cada recurso responde a algo que esa noticia necesita. Se inventa lo que haga falta, aunque todavía no exista en el código.
  4. **Proponer sin esperar instrucciones.** Llevar ideas distintas entre sí, no variaciones de una misma, y recomendar una con su razón. Se muestran en una vista previa, porque una idea de diseño se juzga mirándola. No se publica sin aprobación.
  5. **Criticarla antes de mostrarla.** ¿Se entiende de qué se trata sin hacer clic? ¿Suena a persona o a medio de comunicación? ¿Explica lo que el lector puede pensar solo? ¿Se parece a la de ayer? ¿Dan ganas de hacer algo?
  6. **Ante una corrección, buscar el problema que hay detrás.** No se ejecuta el comentario al pie de la letra: se vuelve con una propuesta mejor. Si la corrección parece un error, se dice y se explica por qué.
  - **Un ejemplo de ese razonamiento, no un modelo para copiar:** `el-dia-despues`. En la portada no se entendía que la pregunta venía de una columna, y explicarlo aburría. Por eso se mostró un recorte de diario. El diario preguntaba «¿Quién se hace cargo de él?», y por eso Minga le respondió a mano: «¿Y si fueras tú?». Un joven expulsado pierde su lugar, y por eso el dato se dibujó con sillas. Otra noticia pedirá otra cosa.
  - **Lo que sí se mantiene:** hay una sola noticia y un solo título en la portada. La foto no se agranda ni se tapa una cara. Se entiende qué pasó y de dónde viene. Un dato no se explica ni se repite de otra noticia. «Tu hijo» se usa poco. De la prensa se citan palabras breves y exactas, nunca la imagen ni el texto completo sin permiso. No se nombra al autor si es una figura política. El enlace lleva a nuestra noticia, porque muchos lectores no tienen suscripción.
  - **Piezas ya hechas, por si sirven:** los campos `entrada` y `destacado` de `js/datos/noticias.js`, explicados al comienzo de ese archivo. Todas son opcionales y ninguna es obligatoria.
- **Al final de una página no va un recuadro destacado para pasar a la anterior o a la siguiente**, ni en las noticias ni en los desafíos. Al final de una noticia va solo «Otras noticias»; al final de un desafío, «Desafíos relacionados» y las notas. El enlace pequeño de arriba, junto a la ruta, se mantiene.
- **Al publicar una noticia se actualiza su fila** en la planilla «Registro de noticias +1» (https://claude.ai/artifact/Y4iBtv2aj1UHZSwb9xYGWS): cuando la noticia ya está en el sitio, su Estado pasa a «Publicada». Se hace sin preguntar, porque aprobar la publicación lo incluye. No se cambia nada más de la planilla.
- **El mapa manda.** Si los datos lo contradicen, se avisa antes de cambiarlo. No se agregan acciones que no estén en el mapa sin preguntar.
- `js/datos/acciones.js` y `js/datos/orgs-desafios.js` los genera GitHub: no se editan a mano.
- **La tarjeta para compartir** es la foto, el título y la descripción que muestra WhatsApp al enviar un enlace. No se escribe a mano. Después de hacer una página, o de cambiar su foto, su nombre o su descripción `d` en `js/datos/areas.js`, se corre `python3 herramientas/generar_compartir.py`. La de las noticias la escribe `generar_noticias.py`. `revisar.py` no deja publicar si falta o es de otra página.

## Revisión obligatoria antes de publicar
1. Correr `python3 herramientas/revisar.py <página>` en cada página cambiada. Los errores se corrigen; los avisos se miran uno por uno.
2. Leer en voz de lector la lista de subtítulos que entrega. Si uno suena coloquial o efectista, se cambia.
3. Releer el texto nuevo completo con las listas finales de las cuatro skills:
   - **Tono**: las preguntas de «Revisión antes de entregar».
   - **Foco**: las preguntas de «Prueba antes de entregar».
   - **Redacción**: las preguntas de «Prueba antes de entregar», y una más: ¿hay alguna oración que tuve que leer dos veces?
   - **Desarrollar desafío**: «Al terminar», y que cada acción tenga respaldo.
4. Al contar los cambios, decir en una línea por skill qué se revisó y qué se corrigió. Si algo no se cumple o no se pudo revisar, se dice.

El paso 1 además se ejecuta solo antes de cada `git push` (`.claude/settings.json`) y lo detiene si hay errores. No se salta ni se desactiva para poder publicar.
