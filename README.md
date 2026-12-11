# SINAPSIS

Visualización interactiva de feminicidios registrados y percepción femenina de inseguridad en México, 2015–septiembre de 2026.

## Abrir la página

**Versión pública:** [Abrir SINAPSIS](https://lupe2481.github.io/SINAPSIS/). No requiere descargar archivos ni iniciar un servidor.

## Abrir desde tu computadora

Abre `index.html` directamente con doble clic. La experiencia y la reflexión funcionan desde `file://` y desde GitHub Pages, incluyendo los audios. Conserva toda la carpeta al descargarla.

Para descargarla desde GitHub: **Code → Download ZIP**, descomprime el archivo y abre `index.html` dentro de la carpeta extraída. Conserva la carpeta `recursos` junto a los archivos HTML; contiene imágenes, datos y audios.

No abras una dirección `localhost` para este modo: abre el archivo `index.html`. La cámara necesita permisos y conexión para descargar su modelo; el control manual funciona sin cámara.

Después de modificar `main.js`, sus módulos, `recursos/data.json` o la imagen neuronal, ejecuta `python3 recursos/herramientas/build_local.py` y guarda también `recursos/js/atlas.bundle.js`. El archivo generado incluye los datos y la imagen para evitar las restricciones de módulos, fetch y canvas al abrir archivos locales.

- `index.html`: primera pantalla / bienvenida.
- `experiencia.html`: atlas interactivo, con `main.js` y sus módulos.
- `reflexion.html`: reflexión y cuatro etapas del proceso, con `recursos/js/reflexion.js`.
- `estilo.css`: estilos compartidos.

Cada página funciona por URL directa. La navegación usa enlaces relativos. Al volver desde la reflexión, `experiencia.html?continuar=1` recupera año, entidad, filtro y pausa guardados en la sesión; entrar desde la bienvenida inicia el atlas en su estado predeterminado.

## Organización

Los cinco archivos principales están en la raíz. `recursos/assets/` contiene imágenes y tipografías, `recursos/js/` los módulos auxiliares, `recursos/data.json` los datos y `recursos/herramientas/` las pruebas y preparación de datos. Para compartir el sitio, incluye los cinco archivos y la carpeta `recursos` completa.

## Datos

Revisión: 11 de diciembre de 2026. Corte estadístico: septiembre de 2026.

- Totales nacionales 2015–2026: [SESNSP, página 10](https://www.gob.mx/cms/uploads/attachment/file/1020106/Info-delict-violencia_contra_las_mujeres_Sep26.pdf#page=10).
- Desglose estatal únicamente de enero–septiembre de 2026: mismo informe, página 11.
- Percepción nacional de mujeres de 18 años y más: [ENVIPE 2026, página 38](https://www.inegi.org.mx/contenidos/programas/envipe/2026/doc/envipe2026_presentacion_nacional.pdf#page=38).
- Se retiraron las cifras estatales 2015–2025 al no poder contrastar el archivo original en esta revisión. Se representan con null, nunca con cero. La vista estatal no ofrece acumulados históricos.
- No se usan alias. Se incorporan 24 nombres de la sección «Los nombres» de [FrojiMX: recuento 2022](https://froji.mx/feminicidios-recuento-infierno-dolor-2022), por Frida Guerrera, publicado el 22 de febrero de 2023. Es una selección explícita, no la base completa. No se infieren entidad, municipio ni edad. Los casos anteriores siguen retirados.
- Las fichas de los mapas Yo te nombro y Ellas Tienen Nombre no pudieron recuperarse en esta revisión. Se enlazan para consulta sin atribuirles registros importados.
- Los nombres son referencias periodísticas independientes, representadas con contorno en la vista nacional desde 2022 y en un diálogo accesible con enlaces. No se suman a las cifras SESNSP. Archivo de referencias: recursos/nombres.json.
- Cada punto es una unidad del conteo. Sus posiciones y conexiones son recursos gráficos, no ubicaciones ni relaciones reales. layoutGroup solo organiza el dibujo nacional, no atribuye entidad a un registro histórico.
- La percepción sigue siendo nacional en todas las vistas y no corresponde a las víctimas del conteo.
- Fuentes y fecha de revisión incluidas en recursos/data.json.

## Tipografía y visual

Allteco: archivo proporcionado por la usuaria, aplicado a título, cifras, estados y botones de navegación. Mozaic Geo Variable: proyecto Adobe Fonts `nzm4rzc`, peso variable 400. SVG neuronal proporcionado por la usuaria. Se rasteriza en memoria para ubicar puntos sobre las fibras; no se transforma el archivo original.

## Cámara

MediaPipe GestureRecognizer 0.10.21; carga bajo demanda de jsDelivr y modelo oficial de Google. Palma abierta revela la capa; puño cerrado la oculta. El cambio de año exige un nuevo ciclo puño/palma. Video local, sin almacenamiento ni envío de fotogramas. Se apaga al salir u ocultar la pestaña. Requiere HTTPS o localhost y autorización del navegador. La alternativa manual permite explorar sin cámara.

## Verificación

`node --check main.js`
`node recursos/herramientas/validate.mjs`

Revisión visual y funcional en el navegador: nacional, agrupaciones, Nuevo León, 2015/2025/2026, percepción manual, reinicio de la capa y metodología. Reconocimiento físico de gestos pendiente de prueba con cámara autorizada.

## Animación acumulativa

Los puntos conservan radio, tono y posición al avanzar la línea del tiempo. Solo los registros nuevos entran desde los bordes con velocidad, estelas y colisiones elásticas. Los registros ya asentados actúan como obstáculos fijos. Al retroceder, los años posteriores recorren en reversa su trayectoria de entrada, incluidas las colisiones, y salen del tejido. Se usan 12 tonos fijos, compartidos entre puntos y fibras, con una leyenda por año. El trazado SVG se divide en capas persistentes; un pulso luminoso recorre todas las fibras activas cada 1,45 segundos. La pausa y la preferencia de movimiento reducido detienen los pulsos y las colisiones.

Verificación adicional: `node recursos/herramientas/motion.test.mjs` comprueba persistencia, incorporación acumulativa, rebotes entre partículas, rebotes contra partículas retenidas, asentamiento y movimiento reducido. Referencia de movimiento: video proporcionado por la usuaria el 23 de octubre de 2026.

Al seleccionar una entidad, la cámara gráfica amplía 2,7 veces una región del tejido. Cada entidad usa un recorte estable y sus puntos se distribuyen sobre las fibras de ese recorte. La vista de las 32 entidades conserva las miniaturas completas para orientarse.

### Movimiento y percepción
Atlas plano sin rotación ni perspectiva 3D. El pellizco y el desplazamiento del touchpad, o la rueda del mouse, controlan el zoom sobre el cursor. Al ampliar, arrastrar desplaza la red dentro de límites que evitan perderla fuera de pantalla. Las teclas +/− funcionan con la red enfocada; ↺ restablece la vista. Los pulsos y la animación de entrada se conservan. La mancha nace detrás del centro y atenúa los puntos sin ocultarlos.

El tejido respira y se desplaza suavemente en 2D, sin perspectiva ni rotación. La pausa congela esta animación; movimiento reducido la desactiva. Solo los contornos de la selección periodística contienen nombres con fuente.

### Lectura de puntos
Las fichas agregadas indican año y alcance, sin nombres; los contornos muestran el nombre del recuento periodístico y un enlace al artículo. El desglose por entidad solo se muestra para 2026. La consulta de un punto conserva la pausa del tejido.

### Tercera pantalla: reflexión y proceso
Desde «Reflexión», un botón negro con borde y texto rojos en la barra inferior del atlas, separado de «Fuentes» (borde blanco y fondo negro) se abre el cierre: reflexión completa, textura neuronal a baja opacidad y cuatro accesos circulares numerados con contorno blanco y halo rojo al interactuar. Cada círculo abre una ventana modal sobre la reflexión, que permanece visible detrás con desenfoque. Permite avanzar, retroceder y cerrar con ×, Escape o clic fuera; el foco vuelve al botón de origen. Los círculos retoman el lenguaje visual de los casos del atlas. Se mantienen Allteco y Mozaic Geo. En móvil, los círculos aparecen debajo de la lectura.

Al navegar a la reflexión se abandona la página del atlas y se apaga la cámara. Volver al atlas conserva la selección; volver al inicio recupera la bienvenida. Verificación en Chrome: cuatro etapas, retorno a reflexión, Escape, conservación del año, retorno al inicio, ancho móvil de 390 px y ausencia de errores JavaScript. Capturas en `recursos/qa/closing-desktop.png`, `recursos/qa/process-desktop.png` y `recursos/qa/closing-mobile.png`.

Verificación de páginas independientes: enlaces de ida y vuelta, acceso directo a los tres HTML, cuatro diálogos, Fuentes, restauración de año/entidad/filtro y ancho móvil sin desbordamiento. Ocho pruebas de lógica aprobadas.
