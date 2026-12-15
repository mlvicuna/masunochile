/* Minga Social · desafíos relacionados (14 dic 2026).
   Cada desafío muestra al inicio los desafíos que se cruzan con él.
   Debe seguir siendo JSON válido después del signo igual: lo lee el generador de páginas. */
window.RELACIONADOS = {
  "pantallas": ["ciberacoso", "abuso-en-linea", "contenido-temprano", "ia-ninez", "salud-mental-jovenes", "convivencia-escolar", "proteccion-infancia", "soledad-adolescentes"],
  "primera-infancia": ["proteccion-infancia", "pantallas", "salud-mental-jovenes"],
  "proteccion-infancia": ["abuso-en-linea", "primera-infancia", "convivencia-escolar", "salud-mental-jovenes"],
  "convivencia-escolar": ["ciberacoso", "pantallas", "salud-mental-jovenes", "soledad-adolescentes", "desercion", "neurodivergencias"],
  "salud-mental-jovenes": ["soledad-adolescentes", "suicidio", "pantallas", "convivencia-escolar", "ciberacoso"],
  "soledad-adolescentes": ["salud-mental-jovenes", "pantallas", "convivencia-escolar", "ciberacoso"],
  "proyecto-de-vida": ["desercion", "salud-mental-jovenes", "convivencia-escolar", "soledad-adolescentes"]
};
