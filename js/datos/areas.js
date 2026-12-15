/* Minga Social · áreas y temas.
   Base: doc «Minga Social — Áreas y temas» (2 dic 2026) + Salud mental en jóvenes.
   Un tema puede estar en más de un área (campo areas). El primer área es la principal.
   listo: true cuando el tema ya tiene su página en js/temas/<id>.js */

window.AREAS = [
  {id:'mayores',      n:'Personas mayores',          c:'coral',   frase:'Contra la soledad, más encuentros.'},
  {id:'ninez',        n:'Niñez y juventud',           c:'azul',    frase:'Que cada niño crezca con un adulto que esté ahí.'},
  {id:'educacion',    n:'Educación',                  c:'helecho', frase:'Que nadie se quede fuera de la sala.'},
  {id:'salud',        n:'Salud y salud mental',       c:'lila',    frase:'Hablar a tiempo, acompañar siempre.'},
  {id:'discapacidad', n:'Discapacidad',               c:'rosado',  frase:'Un país donde todos caben.'},
  {id:'cuidados',     n:'Cuidados',                   c:'durazno', frase:'Nadie debería cuidar solo.'},
  {id:'pobreza',      n:'Pobreza y vivienda',         c:'negro',   frase:'Un techo y alguien que te conozca por tu nombre.'},
  {id:'trabajo',      n:'Trabajo',                    c:'azul',    frase:'Una oportunidad cambia una vida.'},
  {id:'convivencia',  n:'Convivencia',                c:'lila',    frase:'Confiar en el que no conoces.'},
  {id:'seguridad',    n:'Seguridad y violencia',      c:'coral',   frase:'Romper el círculo, abrir una puerta.'},
  {id:'ambiente',     n:'Medio ambiente y animales',  c:'helecho', frase:'Lo que cuidas cerca también cuenta.'}
];

window.TEMAS_LISTA = [
  {id:'soledad-mayores',      n:'Soledad en personas mayores',  areas:['mayores','cuidados'], listo:true},
  {id:'edadismo',             n:'Edadismo',                     areas:['mayores','convivencia','trabajo'], listo:true},
  {id:'salud-mental-jovenes', n:'Salud mental en jóvenes',      areas:['salud','ninez'], listo:true},
  {id:'primera-infancia',     n:'Primera infancia y crianza',   areas:['ninez','cuidados'], listo:true},
  {id:'proteccion-infancia',  n:'Protección de la infancia',    areas:['ninez','seguridad'], listo:true},
  {id:'pantallas',            n:'Pantallas y redes en la niñez', areas:['ninez','educacion','salud'], listo:true},
  {id:'convivencia-escolar',  n:'Convivencia escolar',          areas:['educacion','ninez','convivencia'], listo:true},
  {id:'proyecto-de-vida',     n:'Proyecto de vida de los jóvenes', areas:['ninez','trabajo','seguridad'], listo:true},
  {id:'soledad-adolescentes', n:'Soledad en adolescentes',      areas:['ninez','salud']},
  {id:'ciberacoso',           n:'Ciberacoso',                   areas:['ninez','educacion','convivencia']},
  {id:'abuso-en-linea',       n:'Abuso sexual en línea',        areas:['ninez','seguridad']},
  {id:'contenido-temprano',   n:'Lo que ven antes de tiempo',   areas:['ninez']},
  {id:'ia-ninez',             n:'Inteligencia artificial en la niñez', areas:['ninez','educacion']},
  {id:'desercion',            n:'Deserción, ausentismo y apoyo escolar', areas:['educacion','ninez']},
  {id:'neurodivergencias',    n:'Neurodivergencias',            areas:['educacion','discapacidad','ninez']},
  {id:'suicidio',             n:'Suicidio y prevención',        areas:['salud','ninez']},
  {id:'estigma',              n:'Hablar sin estigma y acompañar', areas:['salud']},
  {id:'adicciones',           n:'Adicciones',                   areas:['salud']},
  {id:'duelo',                n:'Duelo y fin de la vida',       areas:['salud','cuidados']},
  {id:'donacion',             n:'Donación de sangre y órganos', areas:['salud']},
  {id:'trato-digno',          n:'Trato digno e inclusión',      areas:['discapacidad']},
  {id:'cuidar-a-quien-cuida', n:'Cuidar a quien cuida',         areas:['cuidados']},
  {id:'redes-de-cuidado',     n:'Redes de cuidado',             areas:['cuidados']},
  {id:'calle-vivienda',       n:'Calle y vivienda digna',       areas:['pobreza']},
  {id:'empleo',               n:'Capacitación y empleo',        areas:['trabajo']},
  {id:'emprendedores',        n:'Emprendedores',                areas:['trabajo']},
  {id:'cohesion',             n:'Tolerancia y cohesión social', areas:['convivencia']},
  {id:'migrantes',            n:'Migrantes',                    areas:['convivencia']},
  {id:'indigenas',            n:'Pueblos indígenas',            areas:['convivencia']},
  {id:'reinsercion',          n:'Reinserción',                  areas:['seguridad']},
  {id:'violencia',            n:'Violencia y apoyo a víctimas', areas:['seguridad']},
  {id:'incendios',            n:'Incendios y emergencias',      areas:['ambiente']},
  {id:'agua-residuos',        n:'Agua y residuos',              areas:['ambiente']},
  {id:'animales',             n:'Animales abandonados',         areas:['ambiente']}
];
