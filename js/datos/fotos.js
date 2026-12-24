/* Fotos por tema: personas comunes, rostros cercanos, aspecto chileno o latino.
   La primera va en la portada del tema y en su baldosa; las otras, entre capítulos.
   Muchas vienen de la web anterior (web-masuno), con el mismo encuadre. */
(function(){
  function U(id, pos, alt){ return { src: 'https://images.unsplash.com/photo-' + id + '?w=1400&q=70&auto=format&fit=crop', pos: pos || '50% 40%', alt: alt }; }
  function P(id, pos, alt){ return { src: 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=1400', pos: pos || '50% 40%', alt: alt }; }
  window.FOTOS = {
    'soledad-mayores': [
      U('1763467669416-3b82470c7e73', '50% 30%', 'Mujer mayor con sombrero habla por teléfono'),
      U('1670251684279-67cc41b1758c', '60% 25%', 'Mujer mayor mira por la ventana de su casa'),
      U('1593100126453-19b562a800c1', '50% 35%', 'Una abuela abraza a una niña')
    ],
    'proteccion-mayores': [
      U('1704475686860-ab71b444df6b', '50% 35%', 'Una mujer mayor y una mujer joven trabajan juntas en el jardín')
    ],
    'brecha-digital': [
      U('1583777458845-047acbeb7d21', '50% 40%', 'Una mujer joven le muestra a una pareja de personas mayores cómo usar el celular')
    ],
    'nivelacion': [
      P('35703821', '50% 40%', 'Un hombre mayor escribe en un cuaderno en su casa')
    ],
    'leer-comprender': [
      U('1786293424429-c181dea1d5f3', '50% 45%', 'Una mujer mayor le muestra un libro ilustrado a un grupo de niños')
    ],
    'cuidar-a-quien-cuida': [
      U('1764006145420-df3006edf060', '65% 45%', 'Una mujer joven acompaña a un hombre mayor que camina apoyado en una silla de ruedas')
    ],
    'redes-de-cuidado': [ U('1562709911-a355229de124', '55% 40%', 'Un hombre joven le entrega fruta a una mujer mayor en la puerta de su casa') ],
    'edadismo': [
      P('5710527', '55% 35%', 'Hombre mayor en su casa'),
      P('8441791', '55% 40%', 'Mujer mayor en una entrevista de trabajo'),
      U('1764173039543-f9f197744e1b', '50% 35%', 'Dos personas mayores conversan con amigos')
    ],
    'salud-mental-jovenes': [
      U('1553013605-04db0a7a7cb3', '50% 30%', 'Joven pensativa, apoyada en un muro'),
      U('1615657713461-8c4226108a8d', '50% 35%', 'Una madre conversa con su hijo adolescente'),
      P('4060682', '50% 30%', 'Joven serio apoyado en un muro, en Punta Arenas')
    ],
    'primera-infancia': [
      U('1641867943064-51eb03c560b8', '50% 40%', 'Una madre mira de frente a su guagua'),
      U('1763478868195-1c61e84a6949', '60% 22%', 'Una madre abraza a su guagua'),
      P('13967748', '50% 35%', 'Una abuela sostiene a su nieta guagua')
    ],
    'pantallas': [
      U('1752652013112-6734bf1a682a', '50% 35%', 'Una madre y su hija miran juntas un celular'),
      U('1517940322679-2b003a168fd2', '50% 40%', 'Niña sola frente a su celular'),
      P('17797691', '50% 35%', 'Adolescente sentada en el pasto mira su celular')
    ],
    'convivencia-escolar': [
      U('1589206946274-929e4da3996b', '50% 40%', 'Una profesora acompaña a un niño que muestra su cuaderno en la sala de clases'),
      P('17061221', '50% 40%', 'Niña pensativa en su sala de clases'),
      P('8342278', '60% 40%', 'Una madre acompaña a su hijo con las tareas'),
      U('1758687127405-f45f90509902', '50% 40%', 'Una madre acompaña a su hijo afligido en el sillón')
    ],
    'pobreza-infantil': [
      U('1456439663599-95b042d50252', '50% 35%', 'Una niña de Icalma, en La Araucanía, sonríe apoyada en una cama')
    ],
    'riesgos-adolescencia': [
      U('1596479042353-6c83567a1d00', '50% 30%', 'Un joven con camisa a cuadros mira de frente a la cámara'),
      U('1760574756267-ad17f96cea76', '50% 45%', 'Tres jóvenes conversan sentados en una escalera')
    ],
    'proyecto-de-vida': [
      P('9883889', '50% 30%', 'Adolescente sonríe con su mochila al hombro'),
      U('1758270704763-22072a90d3b6', '50% 45%', 'Estudiantes en clases'),
      P('37021101', '50% 45%', 'Estudiantes conversan sentados en una escalera'),
      U('1615657713461-8c4226108a8d', '50% 35%', 'Un joven escucha con atención a una mujer adulta que le habla')
    ],
    'violencia-colegios': [
      U('1552869094-903012a0c862', '50% 62%', 'Tres compañeras con mochila se encuentran camino a casa y una le tiende la mano a otra')
    ],
    'proteccion-infancia': [
      P('7282773', '50% 30%', 'Una madre sostiene a su hijo en brazos'),
      U('1568295448224-f5c0aad9ddc4', '50% 30%', 'Una abuela abraza a una guagua dormida'),
      U('1705598141124-3feb2b46ba5b', '50% 50%', 'Una mujer conversa con un niño en un banco')
    ],
    /* Desafíos en preparación: una foto para su baldosa en la página del área. */
    'soledad-adolescentes': [P('29765590', '50% 35%', 'Una niña camina sola al colegio con su mochila')],
    'ciberacoso': [U('1477773265277-18890e138cfe', '50% 50%', 'Un niño sentado solo en una escalera mira su celular')],
    'abuso-en-linea': [U('1778097106215-29eb1d87a01f', '50% 45%', 'Un niño mira una tableta en una pieza a oscuras')],
    'contenido-temprano': [U('1771185716729-721013147a15', '50% 40%', 'Un niño concentrado en una tableta')],
    'ia-ninez': [U('1759646827278-27c5733e0cee', '50% 50%', 'Las manos de un niño escriben en el teclado de un computador')],
    'desercion': [P('33940741', '50% 40%', 'Una persona estudia de noche con una lámpara')],
    'neurodivergencias': [U('1796274329616-35605402519d', '40% 45%', 'Cuatro estudiantes sentados en sus puestos durante una clase'), U('1494451930944-8998635c2123', '50% 40%', 'Una madre junta su cara con la de su hijo')],
    'suicidio': [U('1544486927-c903fcc7dcc3', '50% 40%', 'Dos hombres conversan sentados frente a frente en la mesa de un café'), P('20459084', '50% 35%', 'Dos personas conversan sentadas a una mesa')],
    'estigma': [
      U('1760976353573-c1cbf1b74bc3', '50% 45%', 'Dos personas sentadas de espaldas en la banca de una plaza; una abraza a la otra por los hombros'),
      U('1758274252296-a63b1d7d4bb8', '50% 40%', 'Dos mujeres conversan en una mesa al aire libre')
    ],
    'adicciones': [U('1654432008892-5cf90d13df6b', '50% 40%', 'Dos hombres jóvenes conversan sentados al aire libre'), P('3760284', '55% 30%', 'Un hombre mira su celular en su pieza')],
    'duelo': [U('1505189014261-0148f9aefa85', '50% 35%', 'Un hombre mayor abraza a una mujer en un parque'), U('1484973768669-7fb6b5451095', '50% 45%', 'Una persona consuela a otra en un sillón')],
    'donacion': [U('1578496780896-7081cc23c111', '50% 35%', 'Una familia conversa sentada a la mesa'), U('1615461066159-fea0960485d5', '50% 50%', 'Una persona dona sangre')],
    'enfermedades-graves': [U('1620665482975-7c093e11a3a8', '55% 45%', 'Una mujer joven y una mayor se abrazan con las frentes juntas, al aire libre')],
    'ninos-hospitalizados': [U('1723031840495-57a7154b191b', '60% 70%', 'Una niña pequeña de pie en su cama de hospital'), U('1745556376741-0633dae55f7a', '60% 40%', 'Un hombre le lee un cuento a una niña')],
    'alimentacion': [U('1782218950117-e47d3b455938', '50% 72%', 'Un grupo de vecinos camina por el sendero de un parque de barrio')],
    'trastornos-alimentarios': [U('1727819291553-58e42c71f5d8', '50% 60%', 'Dos jóvenes conversan sentados en una banca')],
    'buen-trato-trabajo': [U('1719329468392-2a1a5687a3a4', '50% 30%', 'Tres compañeros de trabajo en la cocina de un restaurante')],
    'trato-digno': [U('1772723246506-6fd0892fbb9a', '50% 25%', 'Dos amigas sonríen apoyadas una en la otra')],
    'calle-vivienda': [U('1649887221640-481c952df72e', '50% 35%', 'Dos mujeres ordenan ropa sobre una mesa larga')],
    'empleo': [U('1769353086138-19ee65291a04', '50% 40%', 'Un hombre trabaja en su taller')],
    'fin-de-mes': [U('1710092784814-4a6f158913b8', '50% 0%', 'Una mujer le entrega un plato de comida a otra')],
    'emprendedores': [U('1543746664-014668858688', '50% 60%', 'Dos mujeres junto a un puesto de frutas y verduras')],
    'cohesion': [U('1660847426374-d0bbab07e1f0', '50% 30%', 'Tres jóvenes conversan y se ríen al aire libre')],
    'convivencia': [P('16817337', '50% 28%', 'Una vendedora de delantal amarillo sonríe a alguien desde su puesto en el mercado')],
    'migrantes': [U('1534818113099-dbe2b2e800ae', '50% 35%', 'Una mujer joven y una niña se abrazan y sonríen')],
    'indigenas': [U('1578314874366-1975eac6e32a', '50% 50%', 'Manos tejiendo a telar una tela de colores')],
    'reinsercion': [U('1679797850019-3d0d8659a695', '50% 45%', 'Un hombre de barba trabaja una tabla de madera con las manos')],
    'seguridad-barrio': [U('1529456559600-c3e56a82b3e1', '50% 60%', 'Vecinos caminan por una calle de casas bajas pintadas de colores')],
    'violencia': [U('1609703244163-8a9b0056e2a3', '50% 35%', 'Una mujer joven de pelo oscuro mira hacia un lado')],
    'incendios': [U('1705763924764-73f32e8db95c', '50% 40%', 'Un bombero sube por una escala durante un ejercicio')],
    'agua-residuos': [U('1616680214084-22670de1bc82', '50% 45%', 'Voluntarios limpian una playa')],
    'animales': [U('1729707014853-bbbf52a97781', '50% 18%', 'Tres perros descansan en la vereda junto a unos hombres sentados en bancas azules, en Vicuña')]
  };
  /* Foto de cada área en la portada. Las que no están aquí usan la primera foto de su primer desafío listo. */
  window.FOTOS_AREA = {
    'discapacidad': P('7495965', '50% 35%', 'Mujer en silla de ruedas trabaja en su mesa'),
    'cuidados': P('7659543', '50% 30%', 'Una mujer acompaña a otra que está enferma'),
    'pobreza': P('37276554', '50% 35%', 'Mujer cosecha tomates en el campo'),
    'trabajo': U('1753164597612-5e71b83fda91', '50% 35%', 'Mujer trabaja en su taller con el computador'),
    'ambiente': U('1544928938-6852c1925194', '50% 35%', 'Dos voluntarias sonríen con herramientas para limpiar el barrio'),
    'inclusion': P('37021101', '50% 45%', 'Estudiantes conversan sentados en una escalera'),
    'seguridad': U('1705598141124-3feb2b46ba5b', '50% 50%', 'Una mujer conversa con un niño en un banco')
  };
})();
