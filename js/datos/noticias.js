/* Noticias de Minga Social: la puerta de entrada desde Instagram. Las reglas están en CLAUDE.md.
   Cada noticia lleva: gancho, que (40 a 60 palabras) + fuente, importa y puente al desafío principal (temas[0]), que es donde están las acciones.
   hoy, como y evidencia quedan guardados en las seis primeras, pero ya no se muestran.
   pos (opcional): encuadre de la foto en el inicio.
   23 dic 2026: se retiraron las 60 noticias anteriores a este formato; quedan en el historial de git. */
window.NOTICIAS=[
{
"id": "ninos-seguros-en-el-auto",
"t": "Que los niños viajen seguros en el auto",
"iso": "2026-12-23",
"img": "https://images.unsplash.com/photo-1619719287848-883c8f26efbc?w=1600&q=75&auto=format&fit=crop",
"temas": [
"proteccion-infancia"
],
"gancho": "Cerca del 90% de los niños que viajan en silla lleva algo mal instalado o mal ajustado.",
"que": "Antes de los viajes de fin de año, la Sociedad Chilena de Pediatría recordó cómo llevar a los niños en el auto. Según un estudio de Conaset de 2024, solo el 35% de los menores de 9 años usaba silla o alzador. Entre quienes sí lo hacían, cerca del 90% presentaba algún error de uso.",
"fuente": {
"n": "G5noticias",
"u": "https://g5noticias.cl/2026/12/23/viajes-de-fin-de-ano-10-claves-para-que-los-ninos-viajen-mas-seguros-en-automovil/"
},
"importa": "Muchos de esos errores se corrigen antes de partir: que la silla quede firme, que el arnés no tenga holgura y que el niño no lleve una parka gruesa debajo. También sirve para los nietos, los sobrinos o el amigo que llevas de vuelta a su casa, aunque el trayecto sea corto.",
"puente": "Aquí puedes ver cómo se protege a los niños, dentro y fuera de la casa, y qué puedes hacer tú.",
"mujeres": false
},
{
"id": "cuidar-el-agua",
"t": "El agua de Santiago, en un verano exigente",
"iso": "2026-12-22",
"img": "https://images.unsplash.com/photo-1669139470813-827cbcf54b20?w=1600&q=75&auto=format&fit=crop",
"temas": [
"agua-residuos"
],
"gancho": "Por ahora no hace falta juntar agua, dice la sanitaria. Usarla bien sirve siempre.",
"que": "Una emergencia en el río Mapocho obligó a detener seis de las ocho plantas que abastecen a Vitacura, Las Condes y Lo Barnechea. La sanitaria asegura que las tres comunas siguen con agua y que en este momento no tiene sentido juntarla ni comprarla embotellada. Tampoco descarta dificultades si llegan olas de calor o lluvias en la cordillera.",
"fuente": {
"n": "BioBioChile",
"u": "https://www.biobiochile.cl/noticias/nacional/region-metropolitana/2026/12/22/gerente-de-aguas-andinas-dice-que-no-tiene-sentido-juntar-o-comprar-agua-ante-posible-racionamiento.shtml"
},
"importa": "En un verano así, el agua que usa cada casa también cuenta. Una ducha más corta o un riego al atardecer parecen poco en una casa, pero cambian cuando los hace una cuadra entera. Y es una costumbre que sirve en cualquier verano.",
"puente": "Aquí puedes ver qué pasa con el agua y los residuos, y qué puedes hacer desde tu casa.",
"mujeres": false
},
{
"id": "soledad-mayores",
"pos": "50% 12%",
"t": "Que nadie pase solo estas fiestas",
"iso": "2026-12-21",
"img": "https://images.unsplash.com/photo-1695556746253-ab635cedac50?w=1600&q=75&auto=format&fit=crop",
"temas": [
"soledad-mayores"
],
"gancho": "Casi la mitad de las personas mayores de Chile se siente sola.",
"que": "Las fiestas de fin de año pueden pesar más a quien no tiene con quién pasarlas. Lo explica Bianca Puntareli, terapeuta ocupacional y académica de la Universidad Andrés Bello, que distingue entre estar solo y sentirse solo. En Chile, el 49,2% de las personas mayores declara una soledad que no eligió, según el Observatorio del Envejecimiento UC-Confuturo.",
"fuente": {
"n": "G5noticias",
"u": "https://g5noticias.cl/2026/12/21/pasaras-navidad-o-ano-nuevo-solo-las-claves-para-cuidar-tu-salud-emocional-durante-las-fiestas/"
},
"importa": "Una de esas personas puede ser la tía que enviudó, un antiguo profesor o la vecina que ya casi no sale. Quizás tienes su número guardado y hace meses que no lo marcas. La soledad tampoco termina con la cena de Navidad, así que tu compañía cuenta en estos días y también en enero.",
"hoy": "Llama hoy a una persona mayor que esté sola y deja acordada la próxima llamada.",
"como": "Pregúntale qué días y a qué hora le acomoda. Llámala al menos dos veces por semana durante un mes, deja que elija el tema y escúchala con calma.",
"evidencia": {
"t": "En un ensayo hecho en Texas participaron 240 personas que casi no salían de su casa. Dieciséis jóvenes con una capacitación breve llamaron a una parte de ellas, casi todos los días al comienzo y después al menos dos veces por semana. Al cabo de cuatro semanas, quienes recibieron las llamadas se sentían menos solos y tenían menos síntomas de depresión y ansiedad que los demás.",
"limite": "El estudio probó llamadas repetidas, no una sola. Se hizo durante la pandemia y todavía hay pocos ensayos como este.",
"n": "Kahlon y otros, JAMA Psychiatry (2021)",
"u": "https://doi.org/10.1001/jamapsychiatry.2021.0113"
},
"puente": "Aquí puedes ver por qué tantas personas mayores se sienten solas y qué más puedes hacer.",
"mujeres": false
},
{
"id": "vih-seguir-el-tratamiento",
"t": "VIH: saberlo y no estar en tratamiento",
"iso": "2026-12-13",
"img": "https://images.unsplash.com/photo-1604881991575-dfb1003d8811?w=1600&q=75&auto=format&fit=crop",
"temas": [
"enfermedades-graves"
],
"gancho": "Con tratamiento, el VIH permite una vida larga. Miles de personas en Chile no lo están recibiendo.",
"que": "La Tercera publicó un reportaje sobre quienes saben que tienen VIH y no están en tratamiento. Según un informe de AHF Chile con datos del Ministerio de Salud de 2024, son 21.915 personas. Una de ellas cuenta que nunca recibió el resultado de su examen.",
"fuente": {
"n": "La Tercera",
"u": "https://www.latercera.com/nacional/noticia/los-diagnosticados-con-vih-fuera-del-sistema/"
},
"importa": "El tratamiento es gratuito en Fonasa, y quien mantiene el virus indetectable no lo transmite por vía sexual. Aun así, a muchos les cuesta contarlo. Una de esas personas puede ser un amigo, un primo o alguien de tu trabajo. Que te vea hablar del tema con respeto puede ayudarle a pedir compañía para volver a su control.",
"puente": "Aquí puedes ver cómo se vive con una enfermedad grave o crónica, y qué puedes hacer para acompañar.",
"mujeres": false
},
{
"id": "antes-de-dejar-el-colegio",
"t": "Antes de que un niño deje el colegio",
"iso": "2026-12-11",
"img": "https://images.pexels.com/photos/8342278/pexels-photo-8342278.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"convivencia-escolar",
"leer-comprender"
],
"gancho": "Tres de cada cuatro estudiantes que dejaron el colegio habían faltado mucho el año anterior.",
"que": "Dejar el colegio suele ser un proceso lento, recuerda Fundación Presente en una carta a La Tercera. De los estudiantes que salieron definitivamente del sistema escolar en 2025, el 75% había tenido ausentismo crónico el año anterior. En 2026, el 47% de los estudiantes está en esa situación. Por eso la fundación propone fortalecer antes su vínculo con la escuela.",
"fuente": {
"n": "La Tercera, Cartas al director",
"u": "https://www.latercera.com/cartas-al-director/noticia/la-sociedad-frente-a-la-desercion-escolar/"
},
"importa": "A un niño que falta mucho le cuesta más volver a tomar el ritmo. Alrededor suyo hay más adultos que sus papás y sus profesores: un tío, una vecina, un universitario con una mañana libre. Uno de ellos puede ser quien lo espere cada semana para leer.",
"hoy": "Inscríbete hoy como tutor voluntario de lectura para el próximo año escolar.",
"como": "Conectado Aprendo capacita a sus voluntarios y les entrega el material, y Fundación Letra Libre también busca tutores. Las dos trabajan en línea. Si prefieres ir en persona, ofrécete en la escuela de tu barrio. Comprométete solo si puedes llegar hasta el final.",
"evidencia": {
"t": "En Chile se sortearon 85 escuelas. En 45 de ellas, universitarios voluntarios leyeron una vez por semana con grupos de cinco o seis niños de cuarto básico, durante tres meses. Siete años después, esos niños habían dejado menos el colegio: 1,8 puntos menos, cuando en total lo dejaban 16 de cada 100. Entre los que tenían más riesgo, la diferencia fue de 3,7 puntos.",
"limite": "La comprensión lectora mejoró poco. Las tutorías se hicieron en la escuela y con un coordinador en cada una, así que en línea el resultado puede ser distinto.",
"n": "Cabezas, Cuesta y Gallego, J-PAL",
"u": "https://www.povertyactionlab.org/evaluation/medium-term-educational-effects-short-term-literacy-tutoring-chile"
},
"puente": "Aquí puedes ver qué ayuda a que un niño quiera ir al colegio y qué más puedes hacer.",
"mujeres": false
},
{
"id": "cuidar-a-quien-cuida",
"t": "El trabajo de cuidar",
"iso": "2026-12-10",
"img": "https://images.pexels.com/photos/6957113/pexels-photo-6957113.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"cuidar-a-quien-cuida",
"redes-de-cuidado"
],
"gancho": "Las mujeres dedican 36 horas a la semana a tareas por las que nadie les paga.",
"que": "Una columna de ComunidadMujer en La Tercera reúne datos sobre el tiempo que toma cuidar. Las mujeres trabajan en total 54 horas a la semana y 36 de ellas no son pagadas. En los hombres son 50 horas, 20 sin pago. Con los niños de 0 a 4 años, las mujeres concentran el 74,6% del tiempo de cuidado.",
"fuente": {
"n": "La Tercera, columna de opinión",
"u": "https://www.latercera.com/opinion/noticia/no-es-tendencia-no-esta-superada/"
},
"importa": "Detrás de esas horas hay alguien que conoces: una hermana con una guagua, un vecino que cuida a su papá, una compañera que sale corriendo a las seis. Muchas veces no pide ayuda. Una tarde libre o un almuerzo listo pueden darle un descanso que hace tiempo no tiene.",
"puente": "Aquí puedes ver cómo vive quien cuida a otro y qué puedes hacer para acompañarlo.",
"mujeres": false
},
{
"id": "aprender-con-inteligencia-artificial",
"pos": "50% 60%",
"t": "Aprender cuando la respuesta llega en segundos",
"iso": "2026-12-09",
"img": "https://images.unsplash.com/photo-1764096534662-a194a348c4a0?w=1600&q=75&auto=format&fit=crop",
"temas": [
"leer-comprender",
"pantallas"
],
"gancho": "Tener la respuesta no es lo mismo que haberla entendido.",
"que": "La académica Soledad Arellano, de la Universidad Adolfo Ibáñez, ve con preocupación que algunos jóvenes le encarguen a la inteligencia artificial tareas pensadas para que aprendieran. Hoy pueden hacer un informe o resolver un problema en segundos, escribe en La Tercera, sin comprender necesariamente lo que están haciendo. Propone recuperar la satisfacción de entender algo por uno mismo.",
"fuente": {
"n": "La Tercera, columna de opinión",
"u": "https://www.latercera.com/opinion/noticia/aprender-en-la-era-de-la-inmediatez/"
},
"importa": "El gusto por entender empieza mucho antes de la universidad. Se forma cuando un adulto lee con un niño, le pregunta qué cree que va a pasar y espera su respuesta sin apurarlo. Ese adulto puede ser su mamá, un abuelo o un tutor que llega una vez por semana.",
"puente": "Aquí puedes ver qué ayuda a un niño a comprender lo que lee y qué puedes hacer tú.",
"mujeres": false
},
{
"id": "un-duelo-que-crece-contigo",
"t": "Un duelo que crece contigo",
"iso": "2026-12-08",
"img": "https://images.unsplash.com/photo-1528569937393-ee892b976859?w=1600&q=75&auto=format&fit=crop",
"temas": [
"duelo"
],
"gancho": "«La orfandad envejece contigo», escribe una mujer que perdió a su madre a los 15.",
"que": "Luz Le Dantec tenía 15 años cuando murió su madre. Hoy tiene 40 y una hija adolescente, y cuenta en La Tercera que esa pérdida ha cambiado de forma con los años. Primero le hizo falta para crecer y después para ser mamá. «Mi madre murió una vez, yo he tenido que perderla muchas veces», escribe.",
"fuente": {
"n": "La Tercera, Paula",
"u": "https://www.latercera.com/paula/noticia/hablemos-de-amor-la-orfandad-envejecio-conmigo/"
},
"importa": "Después del funeral, las llamadas suelen ir bajando, y la pena sigue. Quizás conoces a alguien que perdió a su mamá, a un hijo o a su pareja hace años, y ya nadie le pregunta. Decir su nombre y dejar que te cuente cómo era puede ser un alivio.",
"puente": "Aquí puedes ver cómo se vive un duelo y cómo acompañar a quien sigue muy afectado.",
"mujeres": false
},
{
"id": "cuidar-el-barrio",
"t": "Cuidar el barrio, de vecino a vecino",
"iso": "2026-12-06",
"img": "https://images.unsplash.com/photo-1586107214375-16e7993b8fd6?w=1600&q=75&auto=format&fit=crop",
"temas": [
"seguridad-barrio"
],
"gancho": "«No busquemos culpables», pide una mujer de 90 años que quiere recobrar Valparaíso.",
"que": "Una mujer de 90 años, nacida en un cerro de Valparaíso, escribió a El Mercurio sobre su puerto. Reconoce que está abandonado en muchas partes, pero pide no buscar culpables, «porque es entorpecer lo que se puede empezar». En lugar de lamentos, propone que cada uno coopere en recobrarlo, con las autoridades, las empresas y los barrios, y también persona a persona.",
"fuente": {
"n": "El Mercurio, «Valparaíso, el puerto de Chile» (carta)",
"u": "https://digital.elmercurio.com/2026/12/06/A/A44MRG59/734MRGML.2"
},
"importa": "Lo que ella pide para su puerto sirve para cualquier barrio, porque el lugar donde vives también lo hacen quienes pasan por él todos los días. Y no hace falta arreglarlo entero. Entre dos o tres casas pueden hacerse cargo de un jardín, una escalera o una esquina.",
"hoy": "Habla hoy con dos vecinos y elijan un rincón del barrio para limpiarlo, plantarlo y mantenerlo juntos.",
"como": "Partan por un lugar pequeño. Saquen la basura, planten algo que resista con poca agua y fijen un día al mes para mantenerlo. Si el terreno no es de ustedes, pidan permiso antes.",
"evidencia": {
"t": "En Filadelfia, Estados Unidos, se sortearon 541 terrenos abandonados. En unos se sacó la basura, se plantó pasto y algunos árboles y se mantuvo el lugar; en otros solo se limpió, y el resto quedó igual. Quienes vivían cerca de los terrenos plantados usaron 76% más los espacios al aire libre para descansar y conversar, y dejaron de salir por temor 58% menos.",
"limite": "El trabajo lo hicieron equipos de jardinería, con mantención regular durante todo el estudio. Falta saber si un grupo de vecinos logra lo mismo. En los terrenos que solo se limpiaron, esos cambios no fueron claros.",
"n": "Branas y otros, PNAS (2018)",
"u": "https://doi.org/10.1073/pnas.1718503115"
},
"puente": "Aquí puedes ver qué cambia cuando los vecinos se conocen y cómo organizarse en la cuadra.",
"mujeres": false
},
{
"id": "escuchar-a-tiempo",
"t": "Preguntar y escuchar a tiempo",
"iso": "2026-12-06",
"img": "https://images.unsplash.com/photo-1758274252296-a63b1d7d4bb8?w=1600&q=75&auto=format&fit=crop",
"temas": [
"estigma",
"salud-mental-jovenes"
],
"gancho": "Más de la mitad de los chilenos se siente sola al menos algunas veces.",
"que": "El 52% de los chilenos declara sentirse solo al menos algunas veces, y entre los jóvenes es el 59%, según la Encuesta Bicentenario UC 2026. Los datos aparecen en una carta a La Tercera del psiquiatra Matías González, decano de Medicina de la Universidad Diego Portales, que plantea detectar antes la soledad, cerca de donde viven las personas.",
"fuente": {
"n": "La Tercera, Cartas al director",
"u": "https://www.latercera.com/cartas-al-director/noticia/salud-mental-a-la-espera/"
},
"importa": "Entre tus amigos, tu familia o tus compañeros de trabajo puede haber alguien más callado que de costumbre. Muchas veces uno lo nota y no dice nada, por temor a incomodar o a no encontrar las palabras. Para empezar no necesitas la frase perfecta. Basta con proponer un día y una hora.",
"hoy": "Acuerda hoy verte o hablar cada semana con alguien que lo esté pasando mal.",
"como": "Puedes escribirle: «Te he visto más callado, ¿nos tomamos un café el jueves?». Resérvale una hora a la semana durante unos tres meses y escucha, sin apurar consejos. Si el malestar sigue, ofrécete a acompañarlo a pedir una hora. Si habla de no querer vivir, llamen al *4141, que atiende las 24 horas.",
"evidencia": {
"t": "Una revisión reunió ensayos en que una persona, muchas veces voluntaria, acompañaba y escuchaba a otra que lo pasaba mal. En nueve de ellos, quienes tuvieron esa compañía quedaron con menos síntomas de depresión que quienes no la tuvieron. En los cinco que midieron a más largo plazo, la diferencia seguía, aunque era más pequeña.",
"limite": "El efecto es modesto, y otra revisión, de 14 ensayos, no lo encontró al mirar solo la depresión. En casi todos, los acompañantes habían recibido una preparación. Acompañar no reemplaza la atención profesional.",
"n": "Mead y otros, The British Journal of Psychiatry (2010)",
"u": "https://doi.org/10.1192/bjp.bp.109.064089",
"otro": {
"n": "Siette y otros, BMJ Open (2017)",
"u": "https://doi.org/10.1136/bmjopen-2016-014304"
}
},
"puente": "Aquí puedes ver por qué cuesta pedir ayuda y cómo acompañar a quien la necesita.",
"mujeres": false
},
{
"id": "volver-juntos-a-la-casa",
"t": "Salir en grupo y volver en grupo",
"iso": "2026-12-04",
"img": "https://images.unsplash.com/photo-1769440978639-522c9cde23db?w=1600&q=75&auto=format&fit=crop",
"temas": [
"riesgos-adolescencia",
"incendios"
],
"gancho": "Quien se siente mal muchas veces no lo nota. Los amigos sí pueden notarlo.",
"que": "En una salida nocturna, alguien puede recibir una sustancia en su vaso sin notarlo. Claudio Vega, director de Medicina de Urgencia de la Universidad de La Frontera, explicó a La Tercera que es muy difícil darse cuenta. Por eso recomienda andar en grupo, no dejar solo a quien esté somnoliento o desinhibido y llevarlo a urgencias o llamar al SAMU.",
"fuente": {
"n": "La Tercera",
"u": "https://www.latercera.com/nacional/noticia/urgenciologo-y-casos-de-sumision-quimica-hay-mucha-subnotificacion-de-esto/"
},
"importa": "Cuidarse entre amigos no arruina la noche. Basta con acordar antes de salir que se vuelven juntos y que nadie se va solo si no se siente bien. Es una conversación de dos minutos que también puedes tener con tu hijo, tu sobrina o tus compañeros de trabajo. El número del SAMU es el 131.",
"puente": "Aquí puedes ver qué protege a los jóvenes y qué puede hacer un adulto cercano.",
"mujeres": false
},
{
"id": "un-dibujo-en-el-desierto",
"t": "Un dibujo de siglos en el desierto",
"iso": "2026-12-02",
"img": "https://images.unsplash.com/photo-1494783435443-c15feee0a80a?w=1600&q=75&auto=format&fit=crop",
"temas": [
"indigenas"
],
"gancho": "El Gigante de Tarapacá lleva siglos en su cerro. Una huella también puede quedarse ahí.",
"que": "Un grupo de turistas subió al cerro donde está el Gigante de Tarapacá, una enorme figura que pueblos antiguos trazaron en el desierto. Comunidades, especialistas y autoridades lamentaron lo ocurrido. En una carta a La Tercera, la Sociedad Chilena de Arqueología recordó que estos lugares están protegidos por ley desde 1970.",
"fuente": {
"n": "La Tercera, Cartas al director",
"u": "https://www.latercera.com/cartas-al-director/noticia/resguardo-patrimonial/"
},
"importa": "Esas figuras las hicieron pueblos que vivieron en este territorio mucho antes que nosotros, y quienes las cuidan hoy son también sus vecinos. Si viajas al norte este verano, mirarlas desde el sendero y contarles a los niños quiénes las trazaron es una manera de cuidarlas.",
"puente": "Aquí puedes conocer más de los pueblos indígenas de Chile y qué puedes hacer tú.",
"mujeres": false
},
{
"id": "una-cena-en-la-carta",
"t": "Una cena en la carta de Navidad",
"iso": "2026-12-01",
"img": "https://images.pexels.com/photos/29873952/pexels-photo-29873952.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"fin-de-mes",
"pobreza-infantil"
],
"gancho": "En su carta al Viejo Pascuero, una niña de cinco años pidió una cena.",
"que": "Correos de Chile abrió por trigésima cuarta vez su campaña para apadrinar cartas de Navidad. Entre las que se leyeron en Cooperativa está la de una niña de cinco años que pide una maleta de labores y también una cena, con torta y helados. Su hermano de ocho pide algo parecido. Los dos cuentan que su mamá no tiene trabajo.",
"fuente": {
"n": "Cooperativa",
"u": "https://www.cooperativa.cl/noticias/pais/festivos/fin-de-ano/ninos-y-adultos-mayores-escriben-sus-cartas-de-navidad-en-correos-de-chile/2026-12-01/114836.html"
},
"importa": "Cuando falta el trabajo, lo que se pide para la fiesta es lo que falta en la mesa. Y sigue faltando en enero, cuando ya nadie lee cartas. En muchos barrios hay comedores que cocinan todo el año y necesitan manos que vuelvan cada semana.",
"puente": "Aquí puedes ver qué pasa cuando los ingresos no alcanzan y qué puedes hacer tú.",
"mujeres": false
},
{
"id": "mayores-que-participan",
"t": "Los que más participan",
"iso": "2026-12-01",
"img": "https://images.unsplash.com/photo-1764173039543-f9f197744e1b?w=1600&q=75&auto=format&fit=crop",
"temas": [
"edadismo",
"soledad-mayores"
],
"gancho": "Más de un tercio de las personas mayores integra una organización. Entre los más jóvenes es uno de cada cuatro.",
"que": "Las personas mayores son quienes más participan en organizaciones en Chile, recuerda una columna de La Tercera con datos de la encuesta Casen. Más de un tercio integra alguna, frente a uno de cada cuatro entre quienes tienen de 15 a 59 años. Sostienen clubes, uniones comunales y juntas de vecinos en barrios de todo el país.",
"fuente": {
"n": "La Tercera, columna de opinión",
"u": "https://www.latercera.com/opinion/noticia/hacia-el-envejecimiento-activo/"
},
"importa": "Solemos pensar en la vejez como una etapa en que se recibe ayuda. Mira quién abre la sede de tu junta de vecinos o quién organiza el paseo del club: es probable que tenga más de 60. Conocer a esas personas de cerca es la mejor forma de cambiar esa idea.",
"puente": "Aquí puedes ver qué son los prejuicios por la edad y qué puedes hacer para cambiarlos.",
"mujeres": false
},
{
"id": "ensenar-tramites-en-linea",
"t": "Aprender a hacer un trámite en línea",
"iso": "2026-11-30",
"img": "https://images.pexels.com/photos/3791665/pexels-photo-3791665.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"brecha-digital"
],
"gancho": "Tener internet no basta para hacer un trámite. También hay que saber usarla.",
"que": "Chile subió al puesto 30 entre 193 países en la Encuesta de Gobierno Electrónico 2026 de Naciones Unidas. En una columna de La Tercera, la académica Carolina Busco, de la Universidad Diego Portales, explica que ese avance no llega igual a todos. Además de conexión se necesitan habilidades, y para una persona mayor que se mueve con dificultad cada trámite presencial toma tiempo.",
"fuente": {
"n": "La Tercera, Opinión",
"u": "https://www.latercera.com/opinion/noticia/el-chile-digital-que-no-llega-a-todas-las-comunas/"
},
"importa": "Puede que tu mamá, tu suegro o un vecino ya te pase el teléfono para que le pidas la hora médica. Hacerlo tú resuelve ese día. Si le enseñas con paciencia, la próxima vez podrá hacerlo sin depender de que alguien tenga tiempo.",
"hoy": "Enséñale hoy a una persona mayor un paso de un trámite en línea y fijen la próxima clase.",
"como": "Que elija ella por dónde empezar. Muéstrale el paso y deja que lo repita en su propio teléfono, sin tomarlo tú. Repitan la clase cada dos semanas, o al menos una vez al mes. Nunca le pidas sus claves.",
"evidencia": {
"t": "En Singapur, voluntarios enseñaron a usar el teléfono a personas de 55 años o más con pocos recursos. Lo hacían de a una y en su casa, entre cada dos semanas y una vez al mes. En el estudio participaron 138 personas, y quienes recibieron las clases mejoraron sus habilidades digitales más que quienes todavía esperaban su turno.",
"limite": "Los grupos no se formaron por sorteo, y los participantes recibieron también un teléfono con internet. Las clases no cambiaron cuán solos se sentían.",
"n": "Ngiam y otros, Journal of Medical Internet Research (2022)",
"u": "https://doi.org/10.2196/40341"
},
"puente": "Aquí puedes ver qué frena a las personas mayores en internet y dónde enseñar como voluntario.",
"mujeres": false
},
{
"id": "la-regla-del-30",
"t": "La regla del 30: cuándo un incendio crece rápido",
"iso": "2026-11-30",
"img": "https://images.pexels.com/photos/19832604/pexels-photo-19832604.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"incendios"
],
"gancho": "Más de 30 grados, viento de más de 30 kilómetros por hora y humedad bajo el 30%.",
"que": "Una carta a La Tercera explica la regla del 30-30-30. Cuando hay más de 30 grados, viento de más de 30 kilómetros por hora y menos de 30% de humedad, el fuego puede avanzar muy rápido. Este año, además, el invierno lluvioso dejó los cerros con mucho pasto. La carta recuerda que prevenir es tarea de todos.",
"fuente": {
"n": "La Tercera, Cartas al director",
"u": "https://www.latercera.com/cartas-al-director/noticia/la-amenaza-30-30-30-el-desastre-que-si-vimos-venir/"
},
"importa": "Casi todos los incendios forestales los provocan personas, muchas veces sin querer. Eso también significa que se pueden evitar. En un día así no se hacen quemas, ni asados en el pasto, ni trabajos que lancen chispas, y se le avisa al vecino que quizás no lo sabe.",
"puente": "Aquí puedes ver cómo empiezan los incendios y cómo prepararte junto a tu familia y tu barrio.",
"mujeres": false
},
{
"id": "trabajo-despues-de-los-50",
"t": "Buscar trabajo después de los 50",
"iso": "2026-11-29",
"img": "https://images.pexels.com/photos/8441791/pexels-photo-8441791.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"empleo",
"edadismo"
],
"gancho": "La mayoría valora la experiencia de los mayores de 50, pero pocos ven que se los contrate.",
"que": "Una carta publicada en La Tercera muestra una distancia. En el estudio Chile No Sabe 2026, el 88,3% de las personas encuestadas reconoce el aporte de quienes tienen 50 años o más, pero solo el 28,8% dice que es frecuente ver que se los contrate. Quien busca trabajo a esa edad puede quedar fuera antes de la primera entrevista.",
"fuente": {
"n": "La Tercera, Cartas al director",
"u": "https://www.latercera.com/cartas-al-director/noticia/el-desempleo-tambien-tiene-edad/"
},
"importa": "Quizás conoces a alguien que perdió su trabajo después de muchos años: un primo, una excompañera, el papá de un amigo. Buscar sin compañía cansa, y con los meses es fácil perder el orden. Sentarte con esa persona una tarde está a tu alcance, aunque no tengas un empleo que ofrecerle.",
"hoy": "Siéntate hoy con alguien que busca trabajo y ayúdalo a escribir su plan de la semana.",
"como": "Anoten a cuántos lugares va a postular, qué días y por qué medios. Mientras más concreto, mejor: el lunes, dos postulaciones en un portal; el miércoles, dejar el currículum en tres locales del barrio.",
"evidencia": {
"t": "En Sudáfrica, un experimento con jóvenes desempleados comparó a quienes completaron un plan detallado de búsqueda con quienes no lo hicieron. Los que hicieron el plan enviaron 15% más postulaciones, usaron más medios para buscar y la proporción que tenía empleo después fue 26% mayor.",
"limite": "Participaron jóvenes, así que falta saber si funciona igual después de los 50. El plan se hacía en un taller de orientación laboral, no con un familiar o un amigo.",
"n": "Abel y otros, American Economic Journal: Applied Economics (2019)",
"u": "https://doi.org/10.1257/app.20170566"
},
"puente": "Aquí puedes ver qué ayuda a encontrar trabajo y de qué otras formas acompañar a quien busca.",
"mujeres": false
},
{
"id": "apuestas-en-el-curso",
"t": "Apuestas en línea entre escolares",
"iso": "2026-11-25",
"img": "https://images.unsplash.com/photo-1520127877998-122c33e8eb38?w=1600&q=75&auto=format&fit=crop",
"temas": [
"adicciones",
"riesgos-adolescencia"
],
"gancho": "Las apuestas en línea ya llegaron a la sala de clases.",
"que": "Dos investigadores de la Universidad Católica visitaron 12 colegios y 10 centros de reinserción escolar de Santiago. Entre los cambios que observaron está la llegada de las apuestas en línea, y en un curso encontraron deudas por esa causa. Es un trabajo en marcha, y ellos mismos advierten que sus resultados son preliminares y no representan a todos los colegios.",
"fuente": {
"n": "T13",
"u": "https://www.t13.cl/noticia/reportajes-teletrece/colegios-amenaza-venta-fotos-intimas-deudas-apuestas-online-barras-bravas-empre-25-11-2026"
},
"importa": "Apostar desde el teléfono no deja olor ni hace ruido, así que los adultos suelen enterarse tarde. Preguntar con calma, antes de que haya un problema, abre una puerta. Puede hacerlo un papá, una tía o el entrenador, y sirve más escuchar que regañar.",
"puente": "Aquí puedes ver cómo empieza una adicción y cómo acercar a alguien a la ayuda.",
"mujeres": false
}
];
