/* Minga Social · causas y desafíos.
   Base: doc «Minga Social: mapa de áreas y desafíos» (14 dic 2026), https://claude.ai/artifact/KXXGH5GAQ2pxsyMihRoC8b
   9 causas (en el código se llaman AREAS) y 43 desafíos. Un desafío puede estar en más de una causa (campo areas):
   la primera es la principal y las demás son las «También en» del mapa.
   listo: true cuando el desafío ya tiene su página escrita.
   archivo: solo si la página se llama distinto del id (desafio/<archivo>.html). */

window.AREAS = [
  {id:'mayores', n:'Personas mayores', c:'coral', frase:'Contra la soledad, más encuentros.',
    intro:'Cada vez hay más personas mayores en Chile, y muchas pasan los días con poca compañía o con la sensación de estorbar. Lo que vivan en esta etapa depende en buena parte de cómo las miramos y de cuánto las incluimos en la vida de todos. Una conversación, una visita o un trabajo compartido les devuelve un lugar, y eso está al alcance de cualquiera.'},
  {id:'ninez', n:'Niñez y juventud', c:'azul', frase:'Que cada niño crezca con un adulto que esté ahí.',
    intro:'Lo que un niño vive en sus primeros años y en la adolescencia lo acompaña toda la vida. Marca cómo aprende, cómo confía y qué espera de sí mismo. Ningún niño crece solo con lo que tiene en su casa. También lo forman el colegio, el barrio y los adultos que se cruzan en su camino. Por eso cualquiera puede ser ese adulto que está ahí.'},
  {id:'educacion', n:'Educación', c:'helecho', frase:'Que nadie se quede fuera de la sala.',
    intro:'La sala de clases es el primer lugar donde se aprende a convivir con otros y donde se abren o se cierran oportunidades. Cuando un estudiante se queda atrás o se aleja del colegio, el costo lo pagamos todos durante años. Apoyar a un curso, a un profesor o a un alumno con dificultades es una forma directa de cambiar el futuro de alguien.'},
  {id:'salud', n:'Salud y salud mental', c:'lila', frase:'Hablar a tiempo, acompañar siempre.',
    intro:'La salud mental se juega en la vida diaria. Importa cómo nos hablamos, a quién le contamos lo que nos pasa y si alguien se da cuenta a tiempo. Muchas personas sufren en silencio porque no saben a quién acudir o temen ser juzgadas. Escuchar sin apuro y saber dónde orientar a alguien son cosas que todos podemos aprender.'},
  {id:'inclusion', n:'Inclusión', c:'rosado', frase:'Un país donde todos caben.',
    intro:'Muchas personas quedan fuera por algo que no eligieron: una discapacidad, su origen, su forma de aprender, su manera de ser o de pensar. Esa distancia se arma en lo cotidiano, en cómo miramos, hablamos y abrimos espacio en el barrio, el trabajo o el colegio. Por eso cada uno puede achicarla, empezando por conocer y tratar bien a quien es distinto.'},
  {id:'cuidados', n:'Cuidados', c:'durazno', frase:'Nadie debería cuidar solo.',
    intro:'Detrás de cada persona que necesita cuidados hay alguien que cuida, casi siempre una mujer y muchas veces sin descanso ni apoyo. Cuidar es un trabajo que sostiene a las familias y al país, aunque rara vez se ve. Compartir esa carga, aunque sea por unas horas, alivia a quien cuida y mejora la vida de quien es cuidado.'},
  {id:'trabajo', n:'Trabajo y hogar', c:'oscuro', frase:'Trabajo, techo y una mesa servida.',
    intro:'Tener un trabajo, que el dinero alcance y un lugar seguro donde vivir sostiene todo lo demás en la vida de una persona. Cuando una de esas cosas falla, se resiente la salud, la crianza y la confianza en los demás. Una oportunidad laboral o un buen trato entre compañeros pueden cambiar el rumbo de una casa entera. También puede hacerlo el apoyo a una familia que no llega a fin de mes.'},
  {id:'seguridad', n:'Seguridad y violencia', c:'coral', frase:'Romper el círculo, abrir una puerta.',
    intro:'La violencia deja marcas en quien la sufre, en su familia y en el barrio completo. Detrás de muchos delitos hay historias que pudieron tomar otro rumbo, y detrás de cada víctima hay alguien que necesita compañía para salir adelante. Acompañar, apoyar una segunda oportunidad o cuidar los espacios comunes ayuda a romper el círculo.'},
  {id:'ambiente', n:'Medio ambiente y animales', c:'helecho', frase:'Lo que cuidas cerca también cuenta.',
    intro:'El lugar donde vivimos es de todos, y cuidarlo depende de lo que hacemos cada día. Los incendios, la basura y los animales abandonados afectan la salud y la calidad de vida de comunidades enteras. Prevenir, limpiar o adoptar son gestos simples que, sumados, cambian el entorno de un barrio.'}
];

window.TEMAS_LISTA = [
  {id:'soledad-mayores', archivo:'soledad', n:'Soledad en personas mayores', areas:['mayores','cuidados'], listo:true, d:'Casi la mitad de las personas mayores se siente sola.'},
  {id:'edadismo', n:'Edadismo', areas:['mayores','inclusion','trabajo'], listo:true, d:'Los prejuicios sobre la vejez pesan en el trato, el trabajo y la salud.'},
  {id:'proteccion-mayores', n:'Protección de las personas mayores', areas:['mayores','seguridad'], listo:true, d:'Maltrato, estafas, caídas y lo que pasa cuando aparece la dependencia.'},
  {id:'brecha-digital', n:'Brecha digital', areas:['mayores','educacion','seguridad'], listo:true, d:'Trámites, bancos y salud que pasaron a internet, y quienes quedaron atrás.'},
  {id:'primera-infancia', n:'Primera infancia y crianza', areas:['ninez','cuidados'], listo:true, d:'Los primeros seis años marcan el resto de la vida.'},
  {id:'proteccion-infancia', n:'Protección de la infancia', areas:['ninez','seguridad'], listo:true, d:'La primera protección de un niño son los adultos que tiene cerca.'},
  {id:'pantallas', n:'Pantallas y redes', areas:['ninez','educacion','salud'], listo:true, d:'El celular cada vez más temprano, y lo que los niños encuentran en él.'},
  {id:'salud-mental-jovenes', n:'Salud mental en niños y jóvenes', areas:['ninez','salud','educacion'], listo:true, d:'Ansiedad, depresión y soledad, y cómo acompañar a tiempo.'},
  {id:'riesgos-adolescencia', n:'Riesgos en la adolescencia', areas:['ninez','salud','seguridad'], listo:true, d:'Alcohol, drogas y jóvenes captados por el delito.'},
  {id:'pobreza-infantil', n:'Pobreza infantil', areas:['ninez','trabajo'], listo:true, d:'Niños que crecen con menos de lo que necesitan para desarrollarse.'},
  {id:'proyecto-de-vida', n:'Proyecto de vida', areas:['ninez','trabajo','seguridad','educacion'], listo:true, d:'Elegir qué hacer al salir del colegio, sostener los estudios y encontrar un primer trabajo.'},
  {id:'violencia-colegios', n:'Violencia en los colegios', areas:['educacion','ninez'], listo:true, d:'Agresiones entre compañeros y entre estudiantes, profesores y apoderados.'},
  {id:'convivencia-escolar', n:'Vida escolar', areas:['educacion','ninez','inclusion'], listo:true, d:'La convivencia, el ausentismo, los apoderados y los profesores.'},
  {id:'leer-comprender', n:'Leer y comprender', areas:['educacion','ninez'], listo:true, d:'Niños y adultos que leen, pero no entienden lo que leen.'},
  {id:'nivelacion', n:'Nivelación de estudios', areas:['educacion','mayores','trabajo'], listo:true, d:'Adultos que vuelven a terminar el colegio.'},
  {id:'estigma', n:'Salud mental: hablar y acompañar', areas:['salud','trabajo'], d:'Hablar de salud mental sin miedo y saber cómo acompañar.', listo:true},
  {id:'suicidio', n:'Suicidio y prevención', areas:['salud','ninez'], d:'Saber ver las señales y acompañar a quien está en riesgo.', listo:true},
  {id:'adicciones', n:'Adicciones', areas:['salud','ninez','seguridad'], d:'Alcohol, drogas y apuestas en línea, y el apoyo a las familias.', listo:true},
  {id:'duelo', n:'Duelo y fin de la vida', areas:['salud','cuidados','ninez'], d:'Acompañar el final de la vida y a quienes quedan.', listo:true},
  {id:'donacion', n:'Donación de sangre y órganos', areas:['salud'], d:'Un gesto que salva vidas y que todavía muchos no conocen.', listo:true},
  {id:'ninos-hospitalizados', n:'Niños hospitalizados', areas:['salud','ninez','cuidados'], d:'Las familias que acompañan en el hospital y la vuelta a la vida diaria.', listo:true},
  {id:'enfermedades-graves', n:'Vivir con una enfermedad grave o crónica', areas:['salud','cuidados','trabajo'], d:'El diagnóstico, el tratamiento y el trabajo, y cómo acompañar a quien los vive.', listo:true},
  {id:'alimentacion', n:'Alimentación y actividad física', areas:['salud','ninez'], d:'Comer bien y moverse, en la casa, el barrio y el colegio.', listo:true},
  {id:'trastornos-alimentarios', n:'Trastornos alimentarios', areas:['salud','ninez'], d:'Notar las señales a tiempo, cuidar lo que se dice del cuerpo y acompañar a quien lo vive.', listo:true},
  {id:'cohesion', n:'Tolerancia y diversidad', areas:['inclusion','seguridad'], d:'El trato que cambia según el dinero, la apariencia o el origen, y cómo acercarse a quien es o piensa distinto.', listo:true},
  {id:'convivencia', n:'Convivencia y colaboración', areas:['inclusion','seguridad'], d:'El trato entre desconocidos, la calle, los vecinos y los espacios de todos.', listo:true},
  {id:'migrantes', n:'Migrantes', areas:['inclusion','ninez','trabajo'], d:'Familias que llegaron a Chile y buscan su lugar.', listo:true},
  {id:'indigenas', n:'Pueblos indígenas', areas:['inclusion','ninez','educacion'], d:'Conocer y valorar las culturas y lenguas de los pueblos originarios.', listo:true},
  {id:'trato-digno', archivo:'discapacidad', n:'Personas con discapacidad', areas:['inclusion','trabajo','ninez'], d:'El trato, la calle, el trabajo y el juego, compartidos con quienes hoy quedan fuera.', listo:true},
  {id:'neurodivergencias', n:'Neurodivergencias', areas:['inclusion','educacion','ninez'], d:'Autismo, TDAH y otras formas de aprender, en todas las edades.', listo:true},
  {id:'cuidar-a-quien-cuida', n:'Cuidar a quien cuida', areas:['cuidados','mayores','inclusion','ninez'], d:'Quienes cuidan a un familiar, muchas veces sin descanso.', listo:true},
  {id:'redes-de-cuidado', n:'Redes de cuidado', areas:['cuidados','mayores','ninez'], d:'Vecinos y comunidades que se organizan para cuidar.', listo:true},
  {id:'empleo', n:'Capacitación y empleo', areas:['trabajo','ninez','mayores','inclusion','seguridad'], listo:true, d:'Buscar trabajo cuesta más a los jóvenes, a los mayores de 50 y a quien vuelve después de una pausa.'},
  {id:'emprendedores', n:'Emprendedores', areas:['trabajo','inclusion'], listo:true, d:'Pequeños negocios que sostienen a familias y barrios.'},
  {id:'buen-trato-trabajo', archivo:'buen-trato', n:'Buen trato en el trabajo', areas:['trabajo','salud','inclusion','cuidados'], d:'Acoso laboral, salud mental y cómo conciliar trabajo y cuidados, desde lo que puede hacer un compañero.', listo:true},
  {id:'fin-de-mes', n:'Llegar a fin de mes', areas:['trabajo','ninez','ambiente'], listo:true, d:'Hogares donde no alcanza la comida, deudas que crecen y vergüenza de pedir ayuda.'},
  {id:'calle-vivienda', n:'Vivienda y situación de calle', areas:['trabajo','salud','ninez','inclusion'], listo:true, d:'Personas en situación de calle, campamentos y familias que viven hacinadas o allegadas.'},
  {id:'violencia', n:'Violencia y apoyo a víctimas', areas:['seguridad','ninez','inclusion'], listo:true, d:'Escuchar a quien vive violencia sin juzgar, y saber dónde pedir ayuda.'},
  {id:'reinsercion', n:'Reinserción', areas:['seguridad','ninez','trabajo'], listo:true, d:'Acompañar a quien sale de la cárcel para que vuelva a empezar.'},
  {id:'seguridad-barrio', n:'Seguridad en el barrio', areas:['seguridad','inclusion','ninez'], listo:true, d:'Lo que los vecinos pueden hacer juntos para cuidar su cuadra.'},
  {id:'incendios', n:'Incendios, emergencias y primeros auxilios', areas:['ambiente','salud'], listo:true, d:'Estar preparado para un incendio, un terremoto o una emergencia médica.'},
  {id:'clima-extremo', n:'Clima extremo', areas:['ambiente','cuidados','trabajo'], listo:true, d:'Olas de calor, inundaciones y falta de agua que no golpean a todos por igual.'},
  {id:'agua-residuos', n:'Agua y residuos', areas:['ambiente','seguridad'], d:'Cuidar el agua y reducir la basura desde la casa y el barrio.', listo:true},
  {id:'animales', n:'Animales abandonados', areas:['ambiente'], d:'Perros y gatos en la calle, y la tenencia responsable.', listo:true}
];

/* Desafíos y causas que existían antes del mapa: los enlaces viejos llevan al que los reemplaza. */
window.ALIAS_TEMA = {'ciberacoso':'pantallas', 'abuso-en-linea':'pantallas', 'contenido-temprano':'pantallas', 'ia-ninez':'pantallas', 'desercion':'convivencia-escolar', 'soledad-adolescentes':'salud-mental-jovenes'};
window.ALIAS_AREA = {'discapacidad':'inclusion', 'convivencia':'inclusion', 'pobreza':'trabajo'};
