# Actualizar Expediente 028 — versión 5.0
## Importante: antes de compartir la invitación con Diana

Esta es una copia nueva del proyecto Next.js existente, no un despliegue realizado en tu cuenta. Conserva el álbum de cumpleaños: su código, diseño, mensajes, 54 fotos, 25 videos, miniaturas cifradas, enlaces y configuraciones personalizadas. No cambies la clave original de cifrado.

### 1. Respalda tu proyecto
- Conserva el repositorio anterior y las variables que ya utilizas en Vercel.
- Si tenías cambios privados posteriores en el repositorio que no aparecen en el ZIP enviado, revisa el diff antes de sustituir archivos.
- Mantén el repositorio de código **privado**; el panel de autor y el código incluyen las soluciones.

### 2. Migración obligatoria en Supabase
Si el proyecto ya funcionaba con la versión anterior, entra al SQL Editor del mismo proyecto y ejecuta el archivo `supabase/02-migracion-28.sql`. Solo amplía la restricción de pasos de 22 a 29 (28 desafíos y la acusación final).

No elimina tablas, archivos, progreso anterior, configuraciones ni datos del álbum. La edición 5 utiliza un espacio de progreso nuevo por invitación para que una partida antigua jamás desbloquee capítulos de una investigación distinta. Puedes volver a utilizar tu enlace privado, pero la nueva investigación comenzará desde cero. Para una instalación nueva, basta con ejecutar `supabase/01-install.sql`.

### 3. Sustituye el código
1. Descomprime la carpeta `expediente-028-diana`.
2. Copia su contenido al repositorio privado de Next.js, aplicando también las bajas de archivos antiguos si usas Git. No subas el ZIP ni archivos de credenciales.
3. Asegúrate de conservar en Vercel exactamente tus valores de `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `ALBUM_MEDIA_KEY` y, si lo utilizabas, `SUPABASE_MEDIA_BUCKET`. **La clave de álbum debe ser la misma que en la instalación original**.
4. Sube los cambios y deja que Vercel genere un nuevo despliegue con Node 22 y `npm ci`.
5. Entra a `/autor`, verifica los 28 capítulos y sus pruebas privadas. Crea una invitación nueva de prueba y recorre el juego.

### 4. Prueba previa a la invitación real
- Abre el enlace personal de prueba en incógnito; al comenzar aparece el capítulo 12.
- Comprueba que una clave correcta sin ejercicio completo no se acepta.
- Resuelve una etapa y asegúrate de que el índice no ilumina ni identifica la siguiente estancia.
- Revisa el cuaderno sin perder el borrador del acertijo; vuelve a leer el testamento.
- Verifica la acusación, la felicitación y el botón «Obtén tu regalo».
- Revisa en tu despliegue real las fotografías, videos y enlaces originales del álbum. Solo el servidor autorizado puede entregar la clave de medios.
- Crea una invitación nueva para Diana. Comparte solamente el enlace personal, no el repositorio ni `/autor`.

### Qué se conserva y qué cambia
- Estética oscura de la mansión, personajes, nombre de la víctima, panel de autor, acceso por enlace privado, progreso guardado y álbum original.
- 28 etapas, índice de capítulos desordenados, acertijos multietapa, pistas recuperables, un único culpable y reunión final.
- Configuración personalizada anterior del álbum: se mantiene. Los desafíos personalizados anteriores se sustituyen por los nuevos; el progreso de la investigación anterior queda separado.
- Fotografías nuevas de referencia en `public/evidencias/`, con fuentes en CREDITOS.md.
