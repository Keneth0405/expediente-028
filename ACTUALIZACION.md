# Actualizar Expediente 028 — versión 5.1
## Importante: antes de compartir la invitación con Diana

Esta es una copia nueva del proyecto Next.js existente, no un despliegue realizado en tu cuenta. Conserva el álbum de cumpleaños: su código, diseño, mensajes, 54 fotos, 25 videos, miniaturas cifradas, enlaces y configuraciones personalizadas. No cambies la clave original de cifrado.

### 1. Respalda tu proyecto
- Conserva el repositorio anterior y las variables que ya utilizas en Vercel.
- Si tenías cambios privados posteriores en el repositorio que no aparecen en el ZIP enviado, revisa el diff antes de sustituir archivos.
- Mantén el repositorio de código **privado**; el panel de autor y el código incluyen las soluciones.

### 2. Migración obligatoria en Supabase
Si ya instalaste la edición de 28 desafíos (5.0), abre el SQL Editor del mismo proyecto y ejecuta **solo `supabase/03-exploracion-libre.sql`**. Actualiza la función RPC para guardar cada capítulo resuelto en cualquier orden, usando una columna que ya existe.

Si todavía tienes la edición anterior de 22 capítulos, ejecuta primero `supabase/02-migracion-28.sql` y después la 03. En una instalación nueva, basta `supabase/01-install.sql`, que incluye ambos cambios.

No se eliminan tablas, archivos, progreso, configuraciones ni datos del álbum. La edición 5.1 conserva las partidas de la 5.0: su progreso secuencial anterior se reconoce y puede continuar libremente. Las partidas de 22 capítulos permanecen separadas.

### 3. Sustituye el código
1. Descomprime la carpeta `expediente-028-diana`.
2. Copia su contenido al repositorio privado de Next.js, aplicando también las bajas de archivos antiguos si usas Git. No subas el ZIP ni archivos de credenciales.
3. Asegúrate de conservar en Vercel exactamente tus valores de `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `ALBUM_MEDIA_KEY` y, si lo utilizabas, `SUPABASE_MEDIA_BUCKET`. **La clave de álbum debe ser la misma que en la instalación original**.
4. Sube los cambios y deja que Vercel genere un nuevo despliegue con Node 22 y `npm ci`.
5. Entra a `/autor`, verifica los 28 capítulos y sus pruebas privadas. Crea una invitación nueva de prueba y recorre el juego.

### 4. Prueba previa a la invitación real
- Abre el enlace personal de prueba en incógnito; al comenzar aparece el carrusel de los 28 capítulos; el despacho es solo el punto sugerido.
- Comprueba que una clave correcta se acepta sin solicitar resultados intermedios y una incorrecta no.
- Abre y resuelve capítulos fuera de la ruta sugerida; verifica que se archiven individualmente y no se cuenten dos veces.
- Revisa el cuaderno sin perder el borrador del acertijo; vuelve a leer el testamento.
- Verifica la acusación, la felicitación y el botón «Obtén tu regalo».
- Revisa en tu despliegue real las fotografías, videos y enlaces originales del álbum. Solo el servidor autorizado puede entregar la clave de medios.
- Crea una invitación nueva para Diana. Comparte solamente el enlace personal, no el repositorio ni `/autor`.

### Qué se conserva y qué cambia
- Estética oscura de la mansión, personajes, nombre de la víctima, panel de autor, acceso por enlace privado, progreso guardado y álbum original.
- 28 etapas, carrusel de capítulos desordenados y accesibles, acertijos con clave final, expedientes animados, pistas recuperables, un único culpable y reunión final.
- Configuración personalizada anterior del álbum: se mantiene. Las personalizaciones y el progreso de la versión 5.0 se conservan; la edición original de 22 capítulos sigue separada.
- Fotografías nuevas de referencia en `public/evidencias/`, con fuentes en CREDITOS.md.

Para reemplazar solo los cambios de la 5.0, basta aplicar el ZIP de actualización de archivos (no hace falta volver a cargar public). El manual PDF se entrega aparte; es confidencial y no se publica en la web.
