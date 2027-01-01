---
name: "minga-redaccion"
description: "Forma de escribir de +1 la minga social: convertir la investigación en una lectura con una tesis, en prosa y con los datos traducidos. Usar al escribir, reescribir o acortar los textos de los desafíos (desafio/*.html) y de las noticias, y cuando un texto suena a informe, a lista de cifras o trae oraciones largas."
---

# Redacción de +1: que los datos se entiendan

La investigación es profunda y se mantiene. Esta skill decide cómo se cuenta. La voz está en minga-tono; el ángulo, en minga-foco; las secciones, en minga-desarrollar-desafio.

## Para quién y cómo
El lector es una persona común que quiere entender un tema a fondo. No es académico ni especialista. El texto se parece a un buen reportaje en profundidad: alguien que estudió el tema le explica qué significa lo que encontró. No se parece a un informe ni a un artículo de investigación.

La página modelo es `desafio/soledad.html`. Leerla antes de escribir otra. Se imita la manera de razonar, no las frases ni la forma de empezar.

## 1. Primero, la tesis
Antes de escribir, responder en una o dos frases: **¿qué está pasando aquí en realidad?** Esa respuesta ordena la página.
- Sale de la evidencia: se apoya en al menos dos fuentes que se abrieron y se leyeron. Si los datos no la sostienen, se cambia la tesis.
- Dice algo que el lector no sabía o corrige lo que uno imagina al principio.
- Ayuda a ver qué se puede hacer.
- No busca culpables ni toma partido.
- Aparece en la apertura de «Lo que está pasando», y los capítulos la desarrollan, la matizan o le ponen límites. No se repite en cada uno.

Ejemplo (soledad en personas mayores): la soledad en la vejez se parece a quedarse sin un lugar. Hay gente cerca, pero nadie espera a esa persona, le pide algo o nota si no llegó. Se apoya en que los contactos casi no cambiaron mientras la soledad subía, y en que pesa más cómo se percibe el trato que el tamaño de la red.

### El sentido: por qué importa
La tesis explica qué pasa. El sentido explica por qué le importa a alguien. Una página puede tener buenos datos y una tesis clara, y dejar frío al lector. Antes de escribir se responden estas cinco preguntas, con fuentes:
1. **¿Qué pierde una persona cuando vive esto?** Se busca más allá de lo evidente. Sin trabajo se pierde el ingreso, y también el horario, los compañeros y la sensación de hacer falta.
2. **¿A quién le pesa más, y quién lo sufre a su lado?** Los hijos, la pareja o el barrio también lo viven.
3. **¿Cómo es la vida cuando esto está bien?** Se muestra lo que se gana, no solo lo que falta: un trabajo donde a uno lo cuidan, lo valoran y le enseñan.
4. **¿Qué cambia para todos cuando muchos están bien?** Se busca un lugar o un grupo donde ya pasó, y se cuenta qué cambió.
5. **¿Dónde se reconoce el lector?** Se busca una experiencia que casi todos han tenido, aunque no vivan el problema.

Cómo se usa:
- **Va al comienzo.** La pérdida se siente en la bajada o en la apertura de «Lo que está pasando», y lo que se gana aparece antes de que termine la apertura. La quinta pregunta se responde en «Por qué también es asunto tuyo». Nada de esto queda solo dentro de un desplegable cerrado.
- **No alarga la página ni agrega una sección.** Reemplaza datos que dicen cuánto y no dicen por qué importa.
- **No se responde como lista.** Se eligen las dos o tres respuestas más fuertes del tema. Las demás pueden quedar fuera.
- **El sentido se muestra, no se declara.** No: «El trabajo dignifica a las personas». No: «El desempleo es un drama humano».
- **Lo bueno también necesita fuente.** No se promete un país transformado. Se cuenta qué cambió, para quiénes y dónde. Si no hay un estudio, se dice como interpretación o no va.
- **Se muestra a una persona entera.** Quien sufre también sabe hacer cosas, decide y aporta. No se lo presenta para dar pena.

Ejemplo (empleo), con dos estudios del mismo pueblo:
- No: «El desempleo afecta a una de cada diez personas y se asocia a problemas de salud mental».
- Sí: «En 1930 cerró la fábrica de Marienthal, un pueblo de Austria, y tres de cada cuatro familias pasaron a vivir del seguro de desempleo. De pronto muchos tenían todo el día libre. Uno esperaría que leyeran más, pero los préstamos de la biblioteca bajaron a la mitad. «Desde que estoy sin trabajo casi no leo. Ya no dan ganas», contó un vecino. Noventa años después, en el mismo lugar, se ofreció un empleo a quienes llevaban mucho tiempo sin trabajo. A los pocos meses tenían mejor ánimo y se sentían más reconocidos que quienes aún esperaban su turno».
- Fuentes: Jahoda, Lazarsfeld y Zeisel, *Marienthal*, pp. 38-39 (edición en inglés; los préstamos bajaron 49% entre 1929 y 1931); Kasy y Lehner, IZA DP 16088 (2023), 62 participantes. El resumen de ese estudio nombra más efectos, como el horario y el contacto con otros, pero en sus tablas no son claros. Por eso no se usan: se lee el estudio completo, no solo el resumen.

## 2. Traducir los datos
- **La idea va primero y el dato la sostiene.** Cada párrafo desarrolla una idea. Si se le sacan las cifras y no queda nada, falta la idea.
- **Después de un dato importante, decir qué significa** para la vida de alguien.
- **Nunca un dato tras otro.** Como guía, una cifra por párrafo; dos si se comparan entre sí.
- **En palabras cuando se pueda**: «casi la mitad», «una de cada tres», «casi el doble». La cifra exacta va en la nota o en el gráfico. El redondeo no exagera: 38% es «poco más de uno de cada tres».
- **Elegir.** Queda en el texto lo que cambia la comprensión. Lo útil pero secundario va a la nota o al gráfico. El resto se saca.
- **Los estudios se cuentan, no se citan**: quiénes eran, qué hicieron, qué pasó. Autores, tamaños de muestra y nombres de escalas van en la nota.

### Las cifras calzan entre páginas
Quien lee dos desafíos no puede encontrar dos respuestas para la misma pregunta. Antes de publicar una cifra sobre Chile, se busca en `desafio/*.html` y en `js/datos/noticias.js` si otra página ya habla de lo mismo. Se busca por tema y con varias palabras, porque muchas cifras están escritas con letras.
- **Si las cifras difieren, se abren las dos fuentes.** Se usa la misma en ambas páginas, o se explica en el texto o en la nota por qué son distintas.
- **Se revisan tres cosas:** a quiénes cuenta, de qué año es y qué mide.
  - A quiénes: «450 mil personas mayores viven solas» contaba desde los 65 años, y «600 mil», desde los 60.
  - Qué cuenta: el camión aljibe llega a uno de cada tres campamentos, no a una de cada tres familias.
  - Qué mide: dos encuestas del mismo año daban 13% y 22% de personas mayores con dependencia, porque preguntaban cosas distintas.
- **Entre dos fuentes, se prefiere** la oficial o la original antes que la prensa, y la más reciente si miden lo mismo.
- **Al actualizar una cifra, se actualiza en todas las páginas** que la usan, con su nota y su gráfico.

## 3. Prosa que avanza
- Cada párrafo responde a la pregunta que dejó el anterior. Sirven las preguntas que el lector se haría («¿Qué faltaba, entonces?»), con moderación.
- Se alternan frases cortas y medianas. Muchas frases cortas seguidas, cada una con su dato, suenan a lista.
- Escenas reconocibles y sobrias: una mesa con gente donde nadie pregunta una opinión.
- Un capítulo cerrado muestra una frase con la idea («Lo que más falta son amigos, y esa falta se nota en cosas muy prácticas»), no una cifra.

## 4. Oraciones cortas: se lee en una pantalla
Quien lee en una pantalla se concentra menos que con un libro en la mano. Se distrae, se salta líneas y muchas veces está en el teléfono. Una oración larga lo pierde antes del punto.
- **Una idea por oración, con 25 palabras como máximo.** Si hay dos ideas, van dos oraciones, separadas por un punto.
- **Al partir una oración no quedan pedazos sueltos.** Cada una se entiende sola, con su sujeto y su verbo.
  - No: «Llámalo un día fijo. Por ejemplo, los domingos.» Sí: «Llámalo un día fijo, por ejemplo los domingos.»
- **No se parte por partir.** Las cortas se alternan con las medianas. Una fila de oraciones de cinco palabras suena a telegrama.
- **Los párrafos no pasan de 100 palabras** y suelen ser bastante más cortos.
- **Dónde partir.** En la coma antes de un «y» que trae otra idea, en un «que» dentro de otro «que», en el dato metido entre comas o en el punto y coma.
- Se exceptúan las citas textuales, que se copian exactas, y los teléfonos de ayuda.

Esta regla vale también para la bajada, las acciones, las noticias y las descripciones de libros y charlas. `python3 herramientas/revisar.py <página>.html` avisa cuando algo se pasa.

### Se entiende a la primera
Si hay que volver a leer una oración, está mal escrita, aunque sea corta. Es la falla más repetida de los textos de +1: al acortar se borra el sujeto o el verbo, y el lector tiene que ir atrás a buscarlos. Precisa vale más que elegante.
- **Cada oración dice de quién habla y qué le pasó.** El sujeto y el verbo se escriben, aunque se repitan. No se deja que el lector complete la frase con lo que leyó antes.
  - No: «De cada cien sin cuidadores, unos cuatro morían cada año. De los que tenían voluntarios a cargo, cerca de uno.»
  - Sí: «De 100 árboles que no tenían cuidadores, 4 se murieron cada año. De los que sí tenían voluntarios, se murió solo 1.»
- **El orden es directo**: primero quién, después qué le pasó. Agregar el sujeto no basta si la oración queda torcida.
  - No: «De los hombres, uno de cada diez.» Tampoco: «De los hombres, lo hizo por eso uno de cada diez.» Sí: «Solo uno de cada diez hombres lo hizo por eso.»
- **Cuidado con las palabras que reemplazan a otra**: «los demás», «las otras», «eso», «lo mismo», «ahí», «las segundas», «ellas». Si no se sabe al instante a quién nombran, se escribe el nombre.
  - No: «Entre los demás, menos de un tercio.» Sí: «Menos de un tercio de los participantes no autistas lo entendió bien.»
- **Si la comparación no hace falta, no va.** Antes de arreglar las cifras se prueba a decir solo la idea: «Los que tenían voluntarios a cargo morían bastante menos que los demás». La cifra exacta queda en la nota.
- **Se dice la idea y se termina.** No va una frase final que suene a proverbio o repita lo ya dicho: «Plantar toma unas horas, y la sombra depende de lo que viene después».
- **Prueba: tapar la oración anterior.** Si la que queda no se entiende sola, se corrige.
- **Dónde aparece más**: en la segunda mitad de una comparación («Entre los demás, seis de cada diez»), en las listas («La segunda, cuando algo se rompe»), en los pasos de una acción («Tres o más veces por semana») y al pasar de un estudio a otro («Otra, de 27 estudios, miró…»).
- **Las formas en que vuelve, cuando ya parece corregida:**
  - Palabras que apuntan hacia atrás: «ahí», «eso», «lo mismo», «las dos cosas», «la primera». Se escribe el nombre. No: «Las dos funcionan con el silencio». Sí: «El grooming y la sextorsión funcionan gracias al silencio».
  - Comparaciones a medias. Se dice con quién se compara. No: «Los participantes seguían ganando más». Sí: «Los participantes seguían ganando más que quienes no entraron al programa».
  - Frases elegantes que hay que descifrar. No: «El miedo tiene además una vida propia». Sí: «El miedo no depende solo de los delitos».
  - «La distancia» o «la brecha», sin decir entre quiénes. No: «La distancia está en la casa». Sí: «La diferencia está en el tiempo que dedica al hogar».
  - Listas de pedazos sin verbo. No: «Pocos materiales, un lugar y un encargado por turno». Sí: «Basta con pocos materiales, un lugar y un encargado por turno».
- **«Revisar todo» es leer todo.** Si se pide buscar esta falla en el sitio, se lee cada página completa, oración por oración, también las noticias y la portada. No se usa un filtro para elegir qué leer. `revisar.py` ayuda después, pero encuentra solo una parte. Si algo quedó sin leer, se dice.
- **Después de corregir, se relee el párrafo entero.** Una oración arreglada puede repetir la de al lado o cambiar el sentido. La cifra, la población y el año tienen que ser los mismos que antes.

## 5. Que no suenen todas iguales
Quien lee dos o tres desafíos seguidos no debe reconocer una fórmula. Un mismo estilo puede volver, pero en pocas páginas.

**Antes de escribir**, correr `python3 herramientas/revisar.py`, que lista las aperturas ya usadas, y leer la apertura de las últimas páginas escritas. Elegir otra según lo que el tema ofrece, sin forzarla, y anotarla en `data-apertura`, en la sección `#p1`:

| Apertura | Cómo empieza |
|---|---|
| `supuesto` | Lo que uno imagina, y lo que los datos muestran |
| `directa` | La idea principal en la primera frase, sin preparación |
| `historia` | Un hecho o un caso real, con su fuente |
| `recorrido` | El paso del tiempo: un día, un mes, una vida |
| `escena` | Un momento cotidiano, sin nombres ni datos inventados |
| `pregunta` | Una pregunta que el lector se ha hecho |
| `contraste` | Dos datos o dos lugares que no calzan |
| `objeto` | Una cosa o una palabra común que lleva al tema |
| `voz` | Una cita textual de alguien que lo vive o lo conoce |
| `antes-y-ahora` | Cómo era algo y cómo cambió |

- Cada una se usa en cinco desafíos como máximo, y nunca en dos escritos seguidos ni en dos de la misma causa si se puede evitar.
- La bajada y la apertura de una misma página no empiezan del mismo modo.
- También cambian el lugar de la tesis (al principio, después de una historia o al final de la apertura), la manera de marcar la interpretación y el cierre.
- Los capítulos de una página tampoco parten todos igual: uno puede abrir con una pregunta, otro con un hecho y otro con una frase simple.
- No se vuelven costumbre las mismas muletillas: «uno imagina», «dicho de otro modo», «es decir», «una manera de leer», «quizás por eso», «algo parecido».

## 6. Honestidad con la interpretación
Interpretar es parte del trabajo, y el lector tiene que poder distinguirlo de lo que dicen los estudios.
- Lo que es lectura nuestra se marca: «una manera de leer esto es», «quizás», «parece», «eso sugiere».
- Asociación no es causa: «se asocia a», «suelen», «se sienten solos con menos frecuencia». Si hay otra explicación posible, se cuenta en palabras simples.
- No se inventan motivos, escenas presentadas como hechos ni citas. Una cita textual se copia exacta.
- Un resultado contrario o nulo se cuenta igual.
- Toda cifra conserva su nota, también cuando se dice en palabras.

## 7. Largo selectivo
**Se profundiza** donde hay que entender: «Lo que está pasando» y lo que contradice la intuición.

**Se acorta** en las acciones y en todo lo práctico:
- Entrada de «Cómo hacerse cargo»: una o dos frases.
- Por qué sirve cada acción: dos o tres frases, con una cifra como máximo. La primera dice la idea y el estudio viene después.
  - No: «En Nueva York siguieron a los árboles jóvenes de las veredas…»
  - Sí: «Los árboles jóvenes necesitan que alguien los riegue y esté pendiente de ellos. En Nueva York, los que tenían voluntarios a cargo morían bastante menos que los demás.»
  - Se parte por el estudio solo si es una historia que se entiende sola y muestra a personas haciendo lo mismo que se propone.
- Pasos: de dos a cuatro párrafos de una a tres frases, que parten con dos a siete palabras en negrita («Cómo partir.», «Qué cuidar.»).
- Lo que el lector ya sabe o puede deducir no se explica. Si una frase no cambia lo que va a hacer, se saca.
- Nunca se saca una advertencia de seguridad ni un teléfono de ayuda.

**Noticias**: igual de fáciles y mucho más cortas. Qué pasó, qué significa y por qué te importa, con una o dos cifras y sin una tesis desarrollada.

## Antes y después

**Datos en fila**
> En esos mismos años, el riesgo de aislamiento, es decir, de tener pocos contactos, casi no cambió: se mantuvo cerca del 55%. Las personas mayores ven a más o menos la misma gente que antes, y se sienten más solas. Casi una de cada tres vive las dos cosas a la vez.

**Datos traducidos**
> Lo primero que uno imagina es que esa persona se quedó sin gente. A veces es así. Pero la encuesta que hacen la Universidad Católica y Caja Los Andes muestra algo más difícil de explicar. Entre 2013 y 2022, la proporción de personas mayores con pocos contactos casi no se movió. La de quienes se sienten solas creció hasta llegar a casi la mitad. Es decir, había más o menos la misma gente alrededor, y más soledad.

**Oración larga** (31 palabras y una comparación que hay que leer dos veces)
> En Dinamarca, entre adultos que viven en departamentos, a quienes más les molestaba el ruido de los vecinos el cansancio los afectaba más del doble que a quienes no les molestaba.

**Oraciones cortas**
> En Dinamarca les preguntaron a adultos que viven en departamentos. Entre los más molestos por el ruido de sus vecinos, uno de cada tres se quejaba de mucho cansancio. Entre los que no sentían esa molestia se quejaba uno de cada siete.

**Acción larga**
> Parte con un día fijo por tres meses. Llega con una actividad en que todos hagan algo, como cantar, cocinar o jugar dominó. Invita a que se sumen como voluntarias personas mayores que quedaron viudas: en Estados Unidos, quienes empezaron un voluntariado de dos horas semanales después de enviudar no se sentían más solas que las voluntarias que seguían casadas.

**Acción breve**
> **Cómo partir.** Comprométete con un día fijo durante tres meses. Lleva algo que puedan hacer todos: cantar, cocinar o jugar dominó.

## Al reescribir una página
1. Leerla completa, con sus notas, y volver a abrir las fuentes que sostendrán la tesis.
2. Escribir la tesis y las respuestas a las preguntas del sentido. Mostrarlas al contar los cambios, con sus fuentes.
3. Decidir qué cifras quedan en el texto, cuáles van a notas o gráficos y cuáles salen.
4. Reescribir. No se agregan cifras sin fuente ni se cambian las acciones.
5. Pasar a la nota la cifra exacta que en el texto quedó en palabras, quitar las notas sin uso y renumerar.
6. Actualizar los minutos de lectura de las dos puertas.

## Prueba antes de entregar
1. ¿Puedo decir la tesis en una frase después de leer la apertura? ¿Qué fuentes la sostienen?
2. ¿Hay dos frases seguidas que solo entregan datos? Se reescriben.
3. ¿Cada dato importante dice qué significa?
4. ¿Se distingue lo que dicen los estudios de lo que interpretamos?
5. ¿Cada redondeo es fiel y su cifra exacta está en la nota o el gráfico?
6. ¿Se puede sacar algo de las acciones sin perder nada útil? Se saca.
7. Leído en voz alta, ¿suena a una persona que explica o a un informe?
8. Puesta al lado de las últimas tres páginas, ¿empieza, avanza y cierra de otra manera?
9. ¿Alguna oración pasa de 25 palabras o lleva dos ideas? ¿Alguna quedó como un pedazo suelto? Se corrige.
10. ¿Hay alguna oración que tuve que leer dos veces, o que no se entiende si tapo la anterior? Se le devuelve su sujeto y su verbo.
11. ¿Otra página habla de lo mismo con una cifra distinta? Se usa la misma o se explica la diferencia.
12. Leídas solo la bajada, «Por qué también es asunto tuyo» y la apertura, ¿se entiende qué pierde una persona, qué gana cuando esto está bien y por qué me toca a mí? Si alguna respuesta falta o está solo en un desplegable, se corrige.
