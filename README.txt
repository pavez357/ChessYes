CHESSYES v3 — paquete para GitHub Pages

CONTENIDO
- index.html: aplicación web.
- manifest.webmanifest: metadatos de instalación PWA.

PUESTA EN MARCHA
1. Descomprime ChessYes-v3.zip.
2. Sube index.html y manifest.webmanifest a la raíz del repositorio GitHub Pages.
3. En GitHub: Settings > Pages, publica desde la rama y carpeta que uses (normalmente main / root).
4. Abre la URL publicada y recarga.

NOTAS IMPORTANTES
- El motor de reglas usa chess.js 1.4.0 servido desde cdnjs; la primera carga y el juego requieren conexión a Internet.
- El progreso y los puntos se guardan en localStorage de ese navegador/dispositivo; no hay clasificación global entre usuarios.
- La IA incluida es heurística sencilla, no un motor de nivel competitivo.
- Los retos y lecciones disponibles comprueban movimientos concretos en el tablero.
- Los puntos se otorgan al completar objetivos, no al abrirlos.
- El reloj es manual: se inicia y pausa desde el botón del reloj.
