/* Noticias de Minga Social: la puerta de entrada desde Instagram. Las reglas están en CLAUDE.md.
   Cada noticia lleva: gancho, que (40 a 60 palabras) + fuente, importa y puente al desafío principal (temas[0]), que es donde están las acciones.
   hoy, como y evidencia quedan guardados en las seis primeras, pero ya no se muestran.
   fuente: un objeto {n, u} o una lista de ellos.
   acciones (opcional): qué acciones del desafío principal se muestran; [] si ninguna responde a la noticia.
   pos (opcional): encuadre de la foto.
   entrada (opcional): los párrafos de la portada; si falta, va el gancho.
   destacado (opcional): piezas para la portada, todas optativas; se usa solo la que esa noticia pida. cita: palabras textuales de la prensa, con dos signos igual a cada lado de lo que va marcado; medio: el diario; titular y tipo («Columna», «Carta»): salen en el recorte de la página de la noticia. El enlace lleva a nuestra noticia, porque la prensa suele pedir suscripción;
     nota: la pregunta escrita a mano; dato y fuente; dibujo («silla» o «plato»), total y llenas. Si falta, la portada muestra las otras noticias al lado.
   Después de cambiar este archivo: python3 herramientas/generar_noticias.py
   23 dic 2026: se retiraron las 60 noticias anteriores a este formato; quedan en el historial de git. */
window.NOTICIAS=[
{
"id": "calor-riesgo-desigual",
"t": "Con 36 grados, no todos corren el mismo riesgo",
"iso": "2026-12-30",
"img": "https://images.pexels.com/photos/23369549/pexels-photo-23369549.jpeg?auto=compress&cs=tinysrgb&w=1600",
"pos": "50% 40%",
"temas": [
"clima-extremo",
"soledad-mayores"
],
"gancho": "El calor no derriba nada. Muchas de las muertes que causa parecen un infarto, y pocas veces se relacionan con la temperatura.",
"que": "Santiago espera hasta 36 grados este jueves 31, con alerta por calor en toda la región. Cuesta ver el calor como un peligro, porque muchas de las muertes que causa parecen un infarto. En tres semanas de enero de 2017 murieron en Chile más de 500 personas por sobre lo esperado. El terremoto de 2010 dejó una cifra de muertes parecida.",
"fuente": [
{
"n": "La Tercera, «Se esperan hasta 36°C para Año Nuevo: Senapred declara alerta amarilla para la Región Metropolitana por calor intenso» (noticia)",
"u": "https://www.latercera.com/nacional/noticia/se-esperan-hasta-36c-para-ano-nuevo-senapred-declara-alerta-amarilla-para-la-region-metropolitana-por-calor-intenso/"
},
{
"n": "Universidad Católica, muertes por calor (584 en 2017)",
"u": "https://politicaspublicas.uc.cl/noticia/estudio-uc-revela-que-mas-de-580-muertes-en-un-solo-mes-son-atribuibles-a-olas-de-calor/"
},
{
"n": "Memoria Chilena, terremoto de 2010 (521 fallecidos)",
"u": "https://www.memoriachilena.gob.cl/602/w3-article-93853.html"
},
{
"n": "The Lancet, calor y salud",
"u": "https://fenix.igot.ulisboa.pt/downloadFile/2533403639414819/Ebi%20et%20al_2021.pdf"
}
],
"importa": "Para enfriarse, el cuerpo hace trabajar más al corazón. Por eso necesita descansar del calor, y no todas las personas pueden hacerlo. Algunas viven en casas que no refrescan de noche, y otras no pueden salir sin ayuda. Este jueves, pasa a ver a alguien que esté en una casa calurosa. Si tu casa es más fresca, llévalo contigo hasta que baje el calor. Si está confundido o muy somnoliento, llama al 131.",
"puente": "Aquí puedes ver a quiénes golpea más el calor y cómo abrir un lugar fresco con tus vecinos.",
"mujeres": false,
"acciones": [
1,
2
],
"entrada": [
"En tres semanas de enero de 2017, el calor se asoció a más de 500 muertes en Chile. El terremoto de 2010 dejó una cifra parecida.",
"Este jueves Santiago espera hasta 36 grados. Cuánto sufre cada persona cambia según su casa, la sombra de su calle y quién esté cerca."
],
"destacado": {
"dato": "En un mismo verano de Santiago, las casas de hormigón llegaron a 30 grados por dentro. Las casas de tabique llegaron a casi 33.",
"fuente": "La Tercera (2018), con mediciones del Ministerio de Vivienda y Urbanismo en el verano de 2017: 30,2 °C y 32,9 °C."
}
},
{
"id": "el-dia-despues",
"t": "¿Tu hijo habría terminado el colegio sin ti?",
"iso": "2026-12-29",
"img": "https://images.unsplash.com/photo-1596479042353-6c83567a1d00?w=1600&q=75&auto=format&fit=crop",
"pos": "50% 30%",
"temas": [
"convivencia-escolar",
"riesgos-adolescencia"
],
"gancho": "Si mañana lo expulsaran, esa misma tarde estarías llamando a otros colegios. No todos los jóvenes tienen a alguien que llame por ellos. ¿Harías esa llamada por uno que no es tu hijo?",
"que": "Los procesos para expulsar a un estudiante o cancelarle la matrícula se duplicaron en Chile entre el primer semestre de 2025 y el de 2026. Una columna en El Mercurio pregunta quién se hace cargo de ese joven al día siguiente. En una encuesta a jóvenes del sistema de justicia juvenil, a casi dos de cada tres los habían expulsado alguna vez de un colegio. La expulsión no explica por sí sola lo que vino después.",
"fuente": [
{
"n": "El Mercurio, «Deserción escolar: la última \"puerta\"» (columna)",
"u": "https://digital.elmercurio.com/2026/12/29/A/6U4N3SVU/KS4N3T9Q"
},
{
"n": "El Dínamo, «Expedientes de expulsión y cancelación de matrícula escolar aumentaron 101% en el primer semestre de 2026» (noticia)",
"u": "https://www.eldinamo.cl/pais/2026/12/16/expedientes-de-expulsion-y-cancelacion-de-matricula-escolar-aumentaron-101-en-el-primer-semestre-de-2026/"
},
{
"n": "Emol, estudio «Vidas reclutables» del Centro de Estudios Justicia y Sociedad UC, resultados preliminares (noticia)",
"u": "https://www.emol.com/noticias/Nacional/2026/11/04/1216087/vidas-reclutables-estudio-ninos-crimen.html"
}
],
"importa": "Por tu hijo pedirías una entrevista, explicarías lo que pasó y no pararías hasta encontrarle un lugar. Los jóvenes de la encuesta también estuvieron en una sala de clases, y en ese momento todavía se podía hacer algo. Si conoces a un joven que quedó sin colegio, llamen juntos a Ayuda Mineduc, al 600 600 2626. Ofrécele a su familia sentarse a pedir el cupo, y pregúntale después cómo le va.",
"puente": "Aquí puedes ver cómo ayudar a un joven a encontrar otro colegio.",
"mujeres": false,
"acciones": [
2
],
"entrada": [
"Los procesos de expulsión escolar se duplicaron en un año. Y al día siguiente, cada joven expulsado necesita dónde estudiar.",
"Por tu hijo llamarías a otros colegios esa misma tarde. No todos los jóvenes tienen a alguien que llame por ellos."
],
"destacado": {
"cita": "…qué ocurre al día siguiente con un adolescente expulsado de un colegio. ==¿Quién se hace cargo de él?== ¿Dónde estudia? ¿Con quién pasa su tiempo?",
"titular": "Deserción escolar: la última “puerta”",
"tipo": "Columna",
"medio": "El Mercurio",
"nota": "¿Y si fueras tú?",
"dibujo": "silla",
"total": 3,
"llenas": 1,
"dato": "A casi dos de cada tres jóvenes del sistema de justicia juvenil los habían expulsado de un colegio.",
"fuente": "Estudio «Vidas reclutables», Centro de Estudios Justicia y Sociedad UC, según Emol (noviembre de 2026): 64%. Resultados preliminares."
}
},
{
"id": "despues-de-una-expulsion",
"t": "Después de una expulsión",
"iso": "2026-12-28",
"img": "https://images.pexels.com/photos/5543193/pexels-photo-5543193.jpeg?auto=compress&cs=tinysrgb&w=1600",
"pos": "42% 60%",
"temas": [
"riesgos-adolescencia",
"violencia-colegios"
],
"gancho": "Perder el colegio puede ser también perder a los adultos que uno veía cada día.",
"que": "Los procesos para expulsar a un estudiante o cancelarle la matrícula se duplicaron en Chile entre el primer semestre de 2025 y el de 2026. Son cifras de la Defensoría de la Niñez sobre colegios con financiamiento estatal. En El Mercurio, la investigadora Catalina Droppelmann cuenta que algunos jóvenes empiezan a sentir que la vida escolar no es para ellos.",
"fuente": [
{
"n": "El Mercurio, «Aumentan 101% los expedientes de expulsión escolar» (noticia)",
"u": "https://digital.elmercurio.com/2026/12/28/C/664N2FTC/4R4N5HGS"
},
{
"n": "El Dínamo, «Expedientes de expulsión y cancelación de matrícula escolar aumentaron 101% en el primer semestre de 2026» (noticia)",
"u": "https://www.eldinamo.cl/pais/2026/12/16/expedientes-de-expulsion-y-cancelacion-de-matricula-escolar-aumentaron-101-en-el-primer-semestre-de-2026/"
}
],
"importa": "Muchas expulsiones vienen de una agresión, y quien la sufrió necesita cuidado. El joven que se va también necesita a alguien cerca. Puede ser un mentor que lo escuche y siga ahí al menos un año. Si vive en tu barrio, salúdalo por su nombre y pregúntale cómo está. Si busca dónde seguir estudiando, puede llamar a Ayuda Mineduc, al 600 600 2626.",
"puente": "Aquí puedes ver qué protege a un adolescente y qué puedes hacer tú.",
"mujeres": false,
"acciones": [
3
]
},
{
"id": "un-globo-a-la-estratosfera",
"t": "Un globo a la estratósfera",
"iso": "2026-12-27",
"img": "https://images.pexels.com/photos/7869041/pexels-photo-7869041.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"convivencia-escolar",
"proyecto-de-vida"
],
"gancho": "El primer lanzamiento falló. Tiempo después, la cámara del globo grabó la curva de la Tierra.",
"que": "Estudiantes de un liceo de Colina y su profesor de Matemática, Pablo Pailamilla, lanzaron un globo de helio el verano pasado. Subió a más de 30 mil metros y desde ahí grabó la curvatura de la Tierra. Este mes hicieron una segunda misión, junto a una escuela de Talca, cuenta El Mercurio.",
"fuente": [
{
"n": "El Mercurio, «Las historias detrás de los profesores que en 2026 conquistaron las redes desde sus aulas» (reportaje)",
"u": "https://digital.elmercurio.com/2026/12/27/A/QH4N1L75"
},
{
"n": "24 Horas, «Staxplorer: Astronauta italiano visitó estudiantes chilenos que lanzaron globo a la estratósfera» (noticia)",
"u": "https://www.24horas.cl/tendencias/tecnologia-y-ciencias/staxplorer-estudiantes-lanzaron-un-globo-a-la-extratosfera"
}
],
"importa": "Pailamilla quería que sus alumnos aprendieran también a enfrentar lo que no resulta. Otros adultos pueden ayudar en eso. Puedes contarle a un curso en qué trabajas, qué estudiaste y en qué te equivocaste. A un joven le cuesta imaginar un trabajo si no conoce a nadie que lo haga. Prepara la charla en estas vacaciones y ofrécela a un liceo de tu comuna cuando vuelvan las clases.",
"puente": "Aquí puedes ver cómo se vive hoy el colegio y qué puedes hacer tú.",
"mujeres": false,
"acciones": [
1
]
},
{
"id": "junto-al-rio",
"t": "Las personas que viven junto al río",
"iso": "2026-12-25",
"img": "https://images.pexels.com/photos/23948210/pexels-photo-23948210.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"calle-vivienda",
"convivencia"
],
"gancho": "El río Mapocho cambió de color. En su orilla también vive gente.",
"que": "En la orilla del Mapocho hay personas que usan el agua del río para beber, asearse y lavar sus cosas. Cuando se contaminó, es probable que muchas no conocieran el peligro, dijo el Hogar de Cristo a El Mercurio. Organizaciones y equipos públicos las están acompañando, y se prepara un albergue de emergencia.",
"fuente": [
{
"n": "El Mercurio, «Autoridades y ONG se despliegan para ayudar a personas en situación de calle expuestas en el río Mapocho» (noticia)",
"u": "https://digital.elmercurio.com/2026/12/25/C/IH4N1K2M/JO4N50H4"
},
{
"n": "24 Horas, «Mapocho contaminado: Hogar de Cristo alerta por personas en calle» (noticia)",
"u": "https://www.24horas.cl/actualidad/nacional/mapocho-contaminado-hogar-cristo-personas-calle"
}
],
"importa": "Un aviso que sale en las noticias puede no llegar a una persona que vive en la calle. Por eso ayuda que alguien la conozca y vuelva a verla. En tu propio recorrido puedes acercarte, preguntarle su nombre y si le falta agua. Si está enferma, llama al SAMU, al 131. Para pedir otra ayuda está el Fono Calle: 800 104 777, opción 0.",
"puente": "Aquí puedes ver cómo se llega a vivir en la calle y qué puedes hacer tú.",
"mujeres": false,
"acciones": [
2
]
},
{
"id": "volver-al-colegio",
"t": "Volver al colegio",
"iso": "2026-12-24",
"img": "https://images.pexels.com/photos/37739886/pexels-photo-37739886.jpeg?auto=compress&cs=tinysrgb&w=1600",
"pos": "72% 30%",
"temas": [
"proyecto-de-vida",
"convivencia-escolar"
],
"gancho": "Para volver a estudiar, un joven necesita confiar otra vez en que puede aprender.",
"que": "Cerca de 70 mil jóvenes de 12 a 21 años están fuera del colegio en Chile, informa El País. Carola Gana dirige la Fundación Súmate, que tiene escuelas para quienes quieren volver. En una entrevista cuenta que antes de irse siempre hay señales, como faltar mucho. Algunos tienen que trabajar o cuidar a alguien de su familia.",
"fuente": {
"n": "El País, «Que un joven termine cuarto medio incide directamente en sus posibilidades de salir de la pobreza» (entrevista)",
"u": "https://elpais.com/chile/2026-12-24/carola-gana-profesora-y-directora-de-la-fundacion-sumate-que-un-joven-termine-cuarto-medio-incide-directamente-en-sus-posibilidades-de-salir-de-la-pobreza.html"
},
"importa": "Cuando un joven no estudia ni trabaja, es fácil pensar que no quiere hacer nada. Gana ve otra cosa: muchos quieren aportar y han perdido la confianza. Por eso importa tener cerca a un adulto que cumple lo que dice. Puede ser una tía, un vecino o un entrenador. Si conoces a un joven que quiere retomar, revisen juntos las opciones en epja.mineduc.cl o llamen a Ayuda Mineduc, al 600 600 2626.",
"puente": "Aquí puedes ver qué viven los jóvenes que no estudian ni trabajan y qué puedes hacer tú.",
"mujeres": false,
"acciones": [
2
]
},
{
"id": "las-costumbres-se-contagian",
"t": "Las costumbres se contagian",
"iso": "2026-12-24",
"img": "https://images.pexels.com/photos/20848557/pexels-photo-20848557.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"convivencia"
],
"gancho": "Un auto se detiene un momento a un costado de la calle, y atrás se forma una larga fila.",
"que": "En una columna de El Mercurio, Leonidas Montes cuenta algo que ve cada vez más. Son autos detenidos a un costado de la calle, sin luces intermitentes, mientras atrás se forma una fila. Dice que las malas costumbres pueden contagiarse. También nombra una que mejoró: los pasos de cebra, que antes se ignoraban, hoy se respetan.",
"fuente": {
"n": "El Mercurio, «Hábitos navideños» (columna)",
"u": "https://digital.elmercurio.com/2026/12/24/A/GH4N1JIF"
},
"importa": "Con el trato pasa algo parecido. Quien recibe una grosería suele tratar peor a los siguientes. Y ver a alguien ayudar anima a otros a hacerlo. Por eso cuentan los gestos de todos los días. Puedes avanzar hasta un lugar donde el auto no tape a nadie. También puedes dejar bajar antes de subir al metro y esperar tu turno en la fila.",
"puente": "Aquí puedes ver cómo el trato pasa de una persona a otra y qué puedes hacer tú.",
"mujeres": false,
"acciones": [
1
]
},
{
"id": "un-espacio-reservado",
"t": "Ponerse en el lugar de quien se mueve con dificultad",
"iso": "2026-12-22",
"img": "https://images.unsplash.com/photo-1615506313305-e61daaa8cdcb?w=1600&q=75&auto=format&fit=crop",
"temas": [
"trato-digno"
],
"gancho": "Un estacionamiento reservado que está ocupado puede significar más dolor para quien lo necesita.",
"que": "La periodista Isidora Bello tiene una discapacidad física. En una carta a La Tercera cuenta que en estos días de compras muchos conductores sin credencial usan los estacionamientos reservados. Eso, dice, hace que su condición sea mucho más dolorosa. Propone que el espíritu que aparece en noviembre con la Teletón dure los doce meses.",
"fuente": {
"n": "La Tercera, «Espíritu navideño y discapacidad» (carta)",
"u": "https://www.latercera.com/cartas-al-director/noticia/espiritu-navideno-y-discapacidad/"
},
"importa": "Para quien se mueve con dificultad, el día tiene muchos momentos así. Puede ser una rampa tapada por un auto o un baño reservado que otro está usando. Dejarlos libres, también cuando es solo un minuto, depende de cada uno. Y si ves a alguien complicado para pasar, pregúntale si necesita ayuda y cómo prefiere que se la des.",
"puente": "Aquí puedes ver cómo es el día a día de una persona con discapacidad y qué puedes hacer tú.",
"mujeres": false
},
{
"id": "una-cena-en-la-carta",
"t": "Una cena o un trabajo para sus papás",
"iso": "2026-12-14",
"img": "https://images.pexels.com/photos/29873952/pexels-photo-29873952.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"fin-de-mes",
"pobreza-infantil"
],
"gancho": "Esta Navidad hay niños que piden una cena, o un trabajo para sus papás.",
"que": "Fundación Regalo cumple desde 2022 los deseos de Navidad que los niños escriben en sus cartas. Su creador, Camilo Burich, contó a El Mercurio que este año se nota sobre todo el desempleo. Hay niños que piden una cena navideña, un trabajo para sus padres o los útiles escolares de marzo. La fundación quiere cumplir mil peticiones.",
"fuente": {
"n": "El Mercurio, «Fundación Regalo: “La tónica más fuerte ha sido el desempleo”» (noticia)",
"u": "https://digital.elmercurio.com/2026/12/14/C/EH4MVO7U/V84N1N3F"
},
"importa": "Cuando falta el trabajo, también falta comida en la mesa, y eso sigue en enero. Puede estar pasándole a la familia de un compañero de tu hijo o a un vecino que no lo cuenta. En muchos barrios hay comedores que cocinan todo el año y necesitan manos que vuelvan cada semana.",
"puente": "Aquí puedes ver qué pasa cuando los ingresos no alcanzan y qué puedes hacer tú.",
"mujeres": false,
"acciones": [
1,
2
]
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
"n": "La Tercera, «Los seropositivo que quedan fuera del sistema» (noticia)",
"u": "https://www.latercera.com/nacional/noticia/los-diagnosticados-con-vih-fuera-del-sistema/"
},
"importa": "El tratamiento es gratuito en Fonasa, y quien mantiene el virus indetectable no lo transmite por vía sexual. Aun así, a muchos les cuesta contarlo. Es posible que alguien cercano a ti lo viva sin decirlo. Que te vea hablar del tema con respeto puede ayudarle a pedir compañía para volver a su control.",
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
"que": "Dejar el colegio suele ser un proceso lento, recuerda Fundación Presente en una carta a La Tercera. Una de las principales señales son las faltas repetidas. En 2026, casi la mitad de los estudiantes está en esa situación. La fundación propone actuar antes: que cada niño encuentre en su escuela relaciones de confianza y motivos para ir.",
"fuente": {
"n": "La Tercera, «La sociedad frente a la deserción escolar» (carta)",
"u": "https://www.latercera.com/cartas-al-director/noticia/la-sociedad-frente-a-la-desercion-escolar/"
},
"importa": "A un niño que falta mucho le cuesta cada vez más volver a tomar el ritmo. Saber que alguien lo espera puede ser un motivo para llegar. Esa persona no tiene que ser su papá ni su profesora. Un universitario con una mañana libre puede ir todas las semanas a leer con él.",
"hoy": "Inscríbete hoy como tutor voluntario de lectura para el próximo año escolar.",
"como": "Conectado Aprendo capacita a sus voluntarios y les entrega el material, y Fundación Letra Libre también busca tutores. Las dos trabajan en línea. Si prefieres ir en persona, ofrécete en la escuela de tu barrio. Comprométete solo si puedes llegar hasta el final.",
"evidencia": {
"t": "En Chile se sortearon 85 escuelas. En 45 de ellas, universitarios voluntarios leyeron una vez por semana con grupos de cinco o seis niños de cuarto básico, durante tres meses. Siete años después, esos niños habían dejado el colegio menos que los de las otras escuelas. La diferencia fue de 1,8 puntos porcentuales, cuando en total dejaban el colegio 16 de cada 100. Entre los niños con más riesgo de dejarlo, la diferencia fue de 3,7 puntos.",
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
"gancho": "De cada tres horas que trabaja una mujer en Chile, dos son sin pago.",
"que": "Una columna de ComunidadMujer en La Tercera recuerda cuánto trabajo pasa dentro de las casas. En Chile, las mujeres trabajan 54 horas a la semana, y dos tercios de ese tiempo es sin pago. En el caso de los hombres, menos de la mitad de su trabajo es sin pago. La diferencia es más marcada cuando hay niños pequeños que cuidar.",
"fuente": {
"n": "La Tercera, «No es tendencia, no está superada» (columna)",
"u": "https://www.latercera.com/opinion/noticia/no-es-tendencia-no-esta-superada/"
},
"importa": "Ese trabajo casi no se ve desde afuera. Lo hace una hermana que se levanta de noche con la guagua. También lo hace la compañera que sale corriendo a las seis para ver a su papá. Quien cuida muchas veces no pide ayuda. Una tarde libre o un almuerzo listo pueden darle un descanso que hace tiempo no tiene.",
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
"que": "Algunos jóvenes le encargan a la inteligencia artificial tareas pensadas para que aprendieran. A la académica Soledad Arellano, de la Universidad Adolfo Ibáñez, eso le preocupa. Hoy los jóvenes pueden hacer un informe o resolver un problema en segundos, escribe en La Tercera, sin comprender necesariamente lo que están haciendo. Propone recuperar la satisfacción de entender algo por uno mismo.",
"fuente": {
"n": "La Tercera, «Aprender en la era de la inmediatez» (columna)",
"u": "https://www.latercera.com/opinion/noticia/aprender-en-la-era-de-la-inmediatez/"
},
"importa": "El gusto por entender se forma cuando un adulto lee con un niño. Le pregunta qué cree que va a pasar y espera su respuesta sin apurarlo. Hay niños que no tienen a nadie en la casa que pueda hacerlo. Un tutor que llega una vez por semana puede ocupar ese lugar.",
"puente": "Aquí puedes ver qué ayuda a un niño a comprender lo que lee y qué puedes hacer tú.",
"mujeres": false,
"acciones": [
2,
3
]
},
{
"id": "acompanar-un-duelo",
"acciones": [
2
],
"t": "Hablar de quien ya no está",
"iso": "2026-12-09",
"img": "https://images.unsplash.com/photo-1528569937393-ee892b976859?w=1600&q=75&auto=format&fit=crop",
"temas": [
"duelo"
],
"gancho": "Cinco madres que perdieron a un hijo cuentan que hablar del duelo les ayuda.",
"que": "Cinco madres que perdieron a un hijo escribieron a El Mercurio. Cuentan que las conversaciones sobre el duelo les ayudan a ellas y les enseñan a los demás a acompañar. Su carta, «En el duelo no hay privilegiados», apareció dos semanas antes de Navidad.",
"fuente": {
"n": "El Mercurio, «En el duelo no hay privilegiados» (carta)",
"u": "https://digital.elmercurio.com/2026/12/09/A/RB4MTL97/LB4MTLIR.5"
},
"importa": "Quizás conoces a alguien que pasará estas fiestas sin un hijo, sin su mamá o sin su pareja. Muchas veces no le decimos nada por temor a ponerlo más triste. Puedes escribirle, decir el nombre de quien murió y escuchar sin apurar consejos. Si después de muchos meses sigue muy afectado, también puedes ayudarlo a buscar apoyo profesional.",
"puente": "Aquí puedes ver cómo se vive un duelo y cómo acompañar a quien sigue muy afectado.",
"mujeres": false
},
{
"id": "trabajar-y-cuidar-a-un-hijo",
"acciones": [
2
],
"t": "Trabajar y cuidar a un hijo con autismo",
"iso": "2026-12-08",
"img": "https://images.unsplash.com/photo-1644941002474-6ee8ab0ee8cb?w=1600&q=75&auto=format&fit=crop",
"temas": [
"buen-trato-trabajo",
"neurodivergencias",
"cuidar-a-quien-cuida"
],
"gancho": "Un padre pidió trabajar desde su casa para cuidar a su hijo. Seis meses después perdió su trabajo.",
"que": "Marco Gavilán llevaba 19 años en la misma empresa cuando pidió hacer teletrabajo para cuidar a su hijo, que tiene autismo. Seis meses después lo despidieron. Lo cuenta en una carta a El Mercurio que tituló «Castigado por cuidar a mi hijo».",
"fuente": {
"n": "El Mercurio, «Castigado por cuidar a mi hijo» (carta)",
"u": "https://digital.elmercurio.com/2026/12/08/A/PB4MTKQ5/LB4MTL3L.5"
},
"importa": "En muchos trabajos hay alguien que a veces sale antes para acompañar a su hijo. Puedes cubrirlo un rato sin hacer comentarios, y si tienes personas a cargo, buscar con él un horario que funcione. En la calle o en el supermercado también ayudas: si un niño se descompensa, pregunta a sus papás si necesitan algo, sin juzgarlos.",
"puente": "Aquí puedes ver qué ajustes sirven en el trabajo y en el colegio, y qué puedes hacer tú.",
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
"importa": "Lo que ella pide para su puerto sirve para cualquier barrio. El lugar donde vives también lo hacen quienes pasan por él todos los días. Y no hace falta arreglarlo entero. Entre dos o tres casas pueden hacerse cargo de un jardín, una escalera o una esquina.",
"hoy": "Habla hoy con dos vecinos y elijan un rincón del barrio para limpiarlo, plantarlo y mantenerlo juntos.",
"como": "Partan por un lugar pequeño. Saquen la basura, planten algo que resista con poca agua y fijen un día al mes para mantenerlo. Si el terreno no es de ustedes, pidan permiso antes.",
"evidencia": {
"t": "En Filadelfia, Estados Unidos, se sortearon 541 terrenos abandonados. En algunos terrenos se sacó la basura, se plantó pasto y algunos árboles y se mantuvo el lugar. Otros terrenos solo se limpiaron, y el resto quedó igual. Quienes vivían cerca de los terrenos plantados usaron 76% más los espacios al aire libre para descansar y conversar. La preocupación por su seguridad al salir de la casa bajó 58%.",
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
"que": "El 52% de los chilenos declara sentirse solo al menos algunas veces, según la Encuesta Bicentenario UC 2026. Entre los jóvenes lo declara el 59%. Los datos aparecen en una carta a La Tercera del psiquiatra Matías González, decano de Medicina de la Universidad Diego Portales. Plantea detectar antes la soledad, cerca de donde viven las personas.",
"fuente": {
"n": "La Tercera, «Salud mental a la espera» (carta)",
"u": "https://www.latercera.com/cartas-al-director/noticia/salud-mental-a-la-espera/"
},
"importa": "Entre tus amigos, tu familia o tus compañeros de trabajo puede haber alguien más callado que de costumbre. Muchas veces uno lo nota y no dice nada, por temor a incomodar o a no encontrar las palabras. Para empezar no necesitas la frase perfecta. Basta con proponer un día y una hora. Y si necesita hablar con un profesional, puede llamar al *4141 desde un celular, gratis y a cualquier hora.",
"hoy": "Acuerda hoy verte o hablar cada semana con alguien que lo esté pasando mal.",
"como": "Puedes escribirle: «Te he visto más callado, ¿nos tomamos un café el jueves?». Resérvale una hora a la semana durante unos tres meses y escucha, sin apurar consejos. Si el malestar sigue, ofrécete a acompañarlo a pedir una hora. Si habla de no querer vivir, llamen al *4141, que atiende las 24 horas.",
"evidencia": {
"t": "Una revisión reunió ensayos en que una persona, muchas veces voluntaria, acompañaba y escuchaba a otra que lo pasaba mal. En nueve de ellos, quienes tuvieron esa compañía quedaron con menos síntomas de depresión que quienes no la tuvieron. En los cinco que midieron a más largo plazo, la diferencia seguía, aunque era más pequeña.",
"limite": "El efecto es modesto, y otra revisión, de 14 ensayos, no lo encontró al mirar solo la depresión. En casi todos los ensayos, los acompañantes habían recibido una preparación. Acompañar no reemplaza la atención profesional.",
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
"id": "no-dejarlo-solo",
"acciones": [
1
],
"t": "No dejar solo a quien se ve mal",
"iso": "2026-12-04",
"img": "https://images.unsplash.com/photo-1769440978639-522c9cde23db?w=1600&q=75&auto=format&fit=crop",
"temas": [
"incendios",
"riesgos-adolescencia"
],
"gancho": "A veces, la única persona que nota que alguien está mal es un desconocido.",
"que": "Una carta a La Tercera habla de las familias que tendrán una silla vacía en estas fiestas. Regina Fuentes Riffo la escribió después de la muerte de un joven que había salido de noche. Recuerda también a otras personas que murieron. Pide que no nos dé lo mismo.",
"fuente": {
"n": "La Tercera, «Sillas vacías» (carta)",
"u": "https://www.latercera.com/cartas-al-director/noticia/sillas-vacias/"
},
"importa": "En una fiesta o en la calle puedes cruzarte con alguien que está mucho peor de lo esperable por lo que tomó. No necesitas conocerlo para quedarte a su lado, preguntarle si está bien y avisar al personal del local. Si no responde o cuesta despertarlo, llama al SAMU, al 131.",
"puente": "Aquí puedes aprender qué hacer en una emergencia mientras llega la ayuda.",
"mujeres": false
},
{
"id": "apuestas-en-el-curso",
"t": "Apuestas en línea entre escolares",
"iso": "2026-12-04",
"img": "https://images.unsplash.com/photo-1520127877998-122c33e8eb38?w=1600&q=75&auto=format&fit=crop",
"temas": [
"riesgos-adolescencia",
"adicciones"
],
"gancho": "Las apuestas en línea ya llegaron a la sala de clases.",
"que": "Una carta a El Mercurio comenta una investigación de la Universidad Católica. El estudio encontró apuestas en línea en las salas de clases y escolares endeudados por apostar. Su autor, Antonio Vega Montalva, contrasta lo que pasa en el aula con la publicidad de las casas de apuestas en el fútbol.",
"fuente": {
"n": "El Mercurio, «Apuestas en el aula y en la cancha» (carta)",
"u": "https://digital.elmercurio.com/2026/12/04/A/HB4MPSUH"
},
"importa": "Un niño que apuesta puede contárselo antes a un tío, a un profesor o al papá de un amigo que a sus propios padres. Si te lo cuenta a ti, o si lo notas, pregúntale con calma y busca junto a él a un adulto responsable que pueda ayudarlo. Tampoco le prestes tu tarjeta ni tu cuenta.",
"puente": "Aquí puedes ver qué protege a los adolescentes y qué puede hacer un adulto cercano.",
"mujeres": false,
"acciones": [
2,
3
]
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
"n": "La Tercera, «Resguardo patrimonial» (carta)",
"u": "https://www.latercera.com/cartas-al-director/noticia/resguardo-patrimonial/"
},
"importa": "Esas figuras las hicieron pueblos que vivieron en este territorio mucho antes que nosotros, y quienes las cuidan hoy son también sus vecinos. Si viajas al norte este verano, mirarlas desde el sendero y contarles a los niños quiénes las trazaron es una manera de cuidarlas.",
"puente": "Aquí puedes conocer más de los pueblos indígenas de Chile y qué puedes hacer tú.",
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
"gancho": "Más de un tercio de las personas mayores integra una organización. Una de cada cuatro personas de 15 a 59 años participa en alguna.",
"que": "Las personas mayores son quienes más participan en organizaciones en Chile, recuerda una columna de La Tercera con datos de la encuesta Casen. Más de un tercio de ellas integra alguna. En cambio, solo una de cada cuatro personas de 15 a 59 años participa en una organización. Las personas mayores sostienen clubes, uniones comunales y juntas de vecinos en barrios de todo el país.",
"fuente": {
"n": "La Tercera, «Hacia el envejecimiento activo» (columna)",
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
"n": "La Tercera, «El Chile digital que no llega a todas las comunas» (columna)",
"u": "https://www.latercera.com/opinion/noticia/el-chile-digital-que-no-llega-a-todas-las-comunas/"
},
"importa": "Puede que tu mamá, tu suegro o un vecino ya te pase el teléfono para que le pidas la hora médica. Hacerlo tú resuelve ese día. Si le enseñas con paciencia, la próxima vez podrá hacerlo sin depender de que alguien tenga tiempo.",
"hoy": "Enséñale hoy a una persona mayor un paso de un trámite en línea y fijen la próxima clase.",
"como": "Que elija ella por dónde empezar. Muéstrale el paso y deja que lo repita en su propio teléfono, sin tomarlo tú. Repitan la clase cada dos semanas, o al menos una vez al mes. Nunca le pidas sus claves.",
"evidencia": {
"t": "En Singapur, voluntarios enseñaron a usar el teléfono a personas de 55 años o más con pocos recursos. Le enseñaban a una persona a la vez, en su casa, cada dos semanas o una vez al mes. En el estudio participaron 138 personas, y quienes recibieron las clases mejoraron sus habilidades digitales más que quienes todavía esperaban su turno.",
"limite": "Los grupos no se formaron por sorteo, y los participantes recibieron también un teléfono con internet. Las clases no cambiaron cuán solos se sentían.",
"n": "Ngiam y otros, Journal of Medical Internet Research (2022)",
"u": "https://doi.org/10.2196/40341"
},
"puente": "Aquí puedes ver qué frena a las personas mayores en internet y dónde enseñar como voluntario.",
"mujeres": false
},
{
"id": "la-regla-del-30",
"acciones": [
2
],
"t": "La regla del 30: cuándo un incendio crece rápido",
"iso": "2026-11-30",
"img": "https://images.pexels.com/photos/19832604/pexels-photo-19832604.jpeg?auto=compress&cs=tinysrgb&w=1600",
"temas": [
"incendios"
],
"gancho": "Hay días en que una chispa basta para que el fuego avance muy rápido.",
"que": "Quienes combaten incendios reconocen esos días por tres números, recuerda una carta a La Tercera. Son más de 30 grados, viento de más de 30 kilómetros por hora y humedad bajo el 30%. Este verano hay además otra razón para estar atentos, porque el invierno lluvioso dejó los cerros cubiertos de pasto.",
"fuente": {
"n": "La Tercera, «La amenaza 30-30-30: el desastre que sí vimos venir» (carta)",
"u": "https://www.latercera.com/cartas-al-director/noticia/la-amenaza-30-30-30-el-desastre-que-si-vimos-venir/"
},
"importa": "Casi todos los incendios forestales los provocan personas, muchas veces sin querer. Una chispa en tu terreno puede llegar a la casa de otro. En un día así no se hacen quemas, ni asados en el pasto, ni trabajos que lancen chispas. Quizás tu vecino no lo sabe: avísale. Y si ves humo, aunque sea lejos de tu casa, llama al 130.",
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
"que": "Una carta publicada en La Tercera muestra que valorar la experiencia no siempre significa contratar a quien la tiene. En el estudio Chile No Sabe 2026, el 88,3% de las personas encuestadas reconoce el aporte de quienes tienen 50 años o más. Pero solo el 28,8% dice que es frecuente ver que se los contrate. Quien busca trabajo a esa edad puede quedar fuera antes de la primera entrevista.",
"fuente": {
"n": "La Tercera, «El desempleo también tiene edad» (carta)",
"u": "https://www.latercera.com/cartas-al-director/noticia/el-desempleo-tambien-tiene-edad/"
},
"importa": "Buscar trabajo sin compañía cansa, sobre todo después de muchos años en un mismo lugar, y con los meses es fácil perder el orden. Tú puedes sentarte una tarde con quien busca trabajo, aunque no tengas un empleo que ofrecerle.",
"hoy": "Siéntate hoy con alguien que busca trabajo y ayúdalo a escribir su plan de la semana.",
"como": "Anoten a cuántos lugares va a postular, qué días y por qué medios. Mientras más concreto, mejor: el lunes, dos postulaciones en un portal; el miércoles, dejar el currículum en tres locales del barrio.",
"evidencia": {
"t": "En Sudáfrica, un experimento con jóvenes desempleados comparó a quienes completaron un plan detallado de búsqueda con quienes no lo hicieron. Los que hicieron el plan enviaron 15% más postulaciones y usaron más medios para buscar. Después, la proporción de ellos que tenía empleo fue 26% mayor que la del otro grupo.",
"limite": "Participaron jóvenes, así que falta saber si funciona igual después de los 50. El plan se hacía en un taller de orientación laboral, no con un familiar o un amigo.",
"n": "Abel y otros, American Economic Journal: Applied Economics (2019)",
"u": "https://doi.org/10.1257/app.20170566"
},
"puente": "Aquí puedes ver qué ayuda a encontrar trabajo y de qué otras formas acompañar a quien busca.",
"mujeres": false
}
];
