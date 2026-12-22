# Minga Social (+1): cómo se trabaja en este sitio

## Siempre, sin que haya que pedirlo
Antes de escribir o cambiar cualquier texto del sitio, cargar estas tres skills y seguirlas:
1. **minga-tono**: la voz.
2. **minga-foco**: el ángulo, qué puede hacer cada persona.
3. **minga-desarrollar-desafio**: la estructura de cada página.

Si alguna no está disponible, decirlo antes de empezar y seguir al menos las reglas de más abajo. Si una skill y este archivo se contradicen, vale la regla más estricta y se avisa.

## Reglas que no se rompen
- **Ninguna cifra de dinero**: ni precios, ni sueldos, pensiones, bonos, fondos, deudas, estafas o presupuestos, tampoco en notas ni noticias. Se dice con palabras, porcentajes o comparaciones.
- **Nada coloquial**: «dinero», nunca «plata»; «trabajo», nunca «pega». Los subtítulos nombran el tema con sobriedad: «El acceso al tratamiento», no «Cuando falta la plata». Las citas textuales se respetan.
- **Sin culpables ni política**, sin asustar y sin culpar al lector.
- **Toda cifra lleva su nota**, con una fuente que se abrió y se leyó.
- **El mapa manda.** Si los datos lo contradicen, se avisa antes de cambiarlo. No se agregan acciones que no estén en el mapa sin preguntar.
- `js/datos/acciones.js` y `js/datos/orgs-desafios.js` los genera GitHub: no se editan a mano.

## Revisión obligatoria antes de publicar
1. Correr `python3 herramientas/revisar.py <página>` en cada página cambiada. Los errores se corrigen; los avisos se miran uno por uno.
2. Leer en voz de lector la lista de subtítulos que entrega. Si uno suena coloquial o efectista, se cambia.
3. Releer el texto nuevo completo con las listas finales de las tres skills:
   - **Tono**: las preguntas de «Revisión antes de entregar».
   - **Foco**: las preguntas de «Prueba antes de entregar».
   - **Desarrollar desafío**: «Al terminar», y que cada acción tenga respaldo.
4. Al contar los cambios, decir en una línea por skill qué se revisó y qué se corrigió. Si algo no se cumple o no se pudo revisar, se dice.

El paso 1 además se ejecuta solo antes de cada `git push` (`.claude/settings.json`) y lo detiene si hay errores. No se salta ni se desactiva para poder publicar.
