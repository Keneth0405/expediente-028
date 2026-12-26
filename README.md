# EXPEDIENTE 028 — Los secretos de la mansión Varela
**Versión 5.2 — 28 desafíos · seis sospechosos · una única verdad**

Una experiencia de misterio creada para Diana. Se recomienda iniciar en el capítulo 12, pero los 28 expedientes están disponibles desde el inicio y se muestran en un carrusel de orden mezclado. Cada desafío se archiva mediante su clave final; las pistas y relaciones semánticas siguen orientando el recorrido. Las mesas interactivas son herramientas opcionales de resolución. El juego conserva los documentos anteriores, las pistas y las anotaciones de Diana.

El desenlace tiene una acusación independiente después de los 28 desafíos. El álbum original permanece cerrado hasta que se escriba correctamente el nombre y apellido de la única persona responsable. Entonces aparece una felicitación y su botón de acceso al regalo.

## Actualizar un proyecto existente
**Lee ACTUALIZACION.md primero.** Si ya instalaste 5.1, no necesitas cambiar Supabase. Si vienes de 5.0, aplica 03; si vienes de 22 capítulos, aplica 02 y 03; no hace falta crear otro proyecto ni volver a cargar medios. Conserva tus variables y la clave original del álbum.

## Instalación nueva
1. Crea un proyecto de Supabase y ejecuta `supabase/01-install.sql` en su SQL Editor. Las tablas y el bucket son privados; el RPC solo está disponible para el rol de servicio.
2. Crea un repositorio Git privado y sube esta carpeta. No compartas el repositorio con la jugadora: el servidor contiene las soluciones.
3. Importa el repositorio en Vercel como aplicación Next.js con Node.js 22. Configura los nombres de variables del archivo `.env.example`. No inventes una nueva clave para los recuerdos cifrados: necesitas la clave original del proyecto entregado.
4. Publica. En `/autor`, inicia sesión con ADMIN_PASSWORD. En Partidas, copia la dirección principal del juego.
5. Abre la dirección en incógnito para probar una partida independiente; comparte con Diana la dirección principal, sin token ni contraseña.

## Desarrollo local
```bash
npm ci
# Copia .env.example a .env.local y rellena los valores reales, sin subirlo a Git.
npm run dev
```
Abre http://localhost:3000. Las cookies privadas requieren HTTPS en producción. Abre la dirección directamente para jugar; el navegador recibe automáticamente su sesión.

## Verificación
```bash
npm test
npm run typecheck
npm run build
```
Las pruebas de Node usan SQLite en memoria y un adaptador simulado: no necesitan credenciales ni alteran la base de datos real.

## Componentes principales
- `lib/case-data.ts`: los 28 capítulos, narrativa, interacciones, lógica de extracción y soluciones; exclusivamente servidor.
- `lib/game-server.ts`: comprobación de resultados, exploración libre y progreso por capítulo, persistencia, panel de autor y acceso restringido al álbum.
- `app/game.tsx` y `app/investigation.css`: interfaz de la investigación, tablero de capítulos, cuaderno, acertijos, acusación y felicitación.
- `app/birthday.tsx`, `app/love-book.css`, `lib/album-*.ts`, `lib/archive-media.ts`, `public/recuerdos-cifrados/`: regalo original, preservado.
- `supabase/02-migracion-28.sql`: amplía el límite de progreso.
- `supabase/03-exploracion-libre.sql`: habilita el registro atómico de capítulos en cualquier orden, conservando partidas anteriores.
- `public/evidencias/CREDITOS.md`: procedencia de imágenes de objetos nuevos.
- `GUIA_AUTOR_PRIVADA.md`: información reservada para configurar y comprobar los 28 capítulos. No compartir con Diana.

## Progreso y privacidad
- Los capítulos validados y las pistas se guardan en el servidor mediante una sesión individual firmada, que se crea automáticamente al entrar.
- Los borradores de interacción y las notas se guardan en el navegador. El progreso se recupera desde ese mismo navegador si conserva su cookie; el mismo URL en otro navegador/dispositivo inicia otra partida.
- Las cookies de jugador se firman en el servidor. Los enlaces antiguos ya emitidos siguen funcionando para recuperar su partida; no se crean invitaciones nuevas.
- El acceso al juego es abierto a cualquier visitante de su dirección. El álbum se mantiene bloqueado hasta superar los 28 capítulos y la acusación correcta, pero cualquier visitante que lo logre podrá verlo; evita publicar o difundir la dirección.
- Las fotos y videos reales permanecen cifrados en el repositorio y su clave solo se entrega tras la acusación correcta o al autor autenticado.
- El código de subida, panel de autor y álbum original siguen disponibles. Las claves de los desafíos y sus títulos están fijados para preservar las conexiones; no cambies los textos de las pruebas sin revisar sus soluciones.

**No se modificó ningún proyecto remoto.** Los secretos del despliegue original no venían en el ZIP, por lo que debes conservarlos en tu entorno ya configurado.
