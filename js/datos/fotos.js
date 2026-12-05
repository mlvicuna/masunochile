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
      P('17061221', '50% 40%', 'Niña pensativa en su sala de clases'),
      P('8342278', '60% 40%', 'Una madre acompaña a su hijo con las tareas'),
      U('1758687127405-f45f90509902', '50% 40%', 'Una madre acompaña a su hijo afligido en el sillón')
    ],
    'proyecto-de-vida': [
      P('9883889', '50% 30%', 'Adolescente sonríe con su mochila al hombro'),
      U('1758270704763-22072a90d3b6', '50% 45%', 'Estudiantes en clases'),
      P('37021101', '50% 45%', 'Estudiantes conversan sentados en una escalera')
    ],
    'proteccion-infancia': [
      P('7282773', '50% 30%', 'Una madre sostiene a su hijo en brazos'),
      U('1568295448224-f5c0aad9ddc4', '50% 30%', 'Una abuela abraza a una guagua dormida'),
      U('1705598141124-3feb2b46ba5b', '50% 50%', 'Una mujer conversa con un niño en un banco')
    ]
  };
  /* Foto de cada área en la portada. Las que no están aquí usan la primera foto de su primer desafío listo. */
  window.FOTOS_AREA = {
    'discapacidad': P('7495965', '50% 35%', 'Mujer en silla de ruedas trabaja en su mesa'),
    'cuidados': P('7659543', '50% 30%', 'Una mujer acompaña a otra que está enferma'),
    'pobreza': P('37276554', '50% 35%', 'Mujer cosecha tomates en el campo'),
    'trabajo': U('1753164597612-5e71b83fda91', '50% 35%', 'Mujer trabaja en su taller con el computador'),
    'ambiente': U('1544928938-6852c1925194', '50% 35%', 'Dos voluntarias sonríen con herramientas para limpiar el barrio'),
    'convivencia': P('37021101', '50% 45%', 'Estudiantes conversan sentados en una escalera'),
    'seguridad': U('1705598141124-3feb2b46ba5b', '50% 50%', 'Una mujer conversa con un niño en un banco')
  };
})();
