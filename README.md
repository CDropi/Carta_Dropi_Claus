# Carta a Dropi Claus · Stand de los Deseos

App web estática (HTML, CSS y JavaScript) para la feria La Plaza de WEIN. No necesita npm ni compilar.

## Estructura
- `index.html`: punto de entrada.
- `css/estilos.css`: estilos (naranja con damero, Anton y Montserrat).
- `js/config.js`: **todo lo editable**: enlaces, imágenes, copys, preguntas, soluciones, regalos fijos.
- `js/app.js`: pantallas, cálculo de los regalos, envío a Google Sheets e imagen para historias.
- `apps-script/Codigo.gs`: código que se pega en el Google Sheets para recibir las cartas.
- `media/`: logos, Codi e isotipos. `fonts/`: Montserrat.

## Antes de publicar
1. **Google Sheets**: sigue las instrucciones al inicio de `apps-script/Codigo.gs` y pega la URL `/exec` en `AJUSTES.sheetsUrl`.
2. **Formulario del CRM**: pega el enlace en `AJUSTES.formularioUrl`.
3. **Codi Papá Noel**: cuando lleguen los PNG, cámbialos en `IMG` (hoy están los de Codi doctor).

Mientras `sheetsUrl` esté vacío no se guarda nada: el JSON que se enviaría se ve en la consola del navegador (F12 → Console).

## Qué se guarda
Una fila por carta: nombre, las 5 respuestas, los puntos de cada solución y las 3 soluciones que le recomendó la carta.
La misma fila se marca con "Sí" cuando la persona abre el formulario del CRM y cuando comparte su carta.

## Soluciones y regalos
Los únicos regalos son los 3 fijos (`REGALOS_FIJOS`). La carta, además, recomienda 3 soluciones de Dropi según las respuestas:
- Cada opción de las preguntas 2 a 5 suma 1 punto a su solución.
- Solución 1: la del sueño (pregunta 2).
- Soluciones 2 y 3: las dos con más puntos sin contar la primera. Empates y relleno: Dropi Brands, Chatea Pro, Confío Pagos, DropiPay, ROAX (campo `orden` en `SOLUCIONES`).

## Probar en local
Con Live Server en VS Code o `npx serve .`. Abriendo `index.html` con doble clic funciona todo menos "Compartir mi carta" (el navegador bloquea crear la imagen desde archivos locales).

## Publicar en GitHub Pages
Sube el contenido de esta carpeta a la raíz del repositorio → Settings → Pages → Branch: `main` / `(root)`.
