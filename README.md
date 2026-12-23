# EXPEDIENTE 028 — Una historia de amor, mentiras y secretos
## Versión 4.0 — En todas mis páginas · Vercel + Supabase

**Si ya instalaste el proyecto anterior, comienza por ACTUALIZACION.md.** No crees nuevas tablas ni vuelvas a subir los medios originales.

Este proyecto conserva la estética y el contenido de la experiencia: 22 desafíos, seis sospechosos, carrusel de sobres, seis habitaciones, hallazgos secretos, objetos reutilizables, cartas, ilustración de Chimuelo y álbum final con 54 fotos, 25 videos optimizados y 25 miniaturas cifradas nuevas. Incluye enlaces a los siete regalos anteriores.

La aplicación original de ChatGPT Sites sigue intacta. Esta actualización está destinada a la versión de Vercel: conserva la configuración compatible de Supabase y aplica automáticamente la reparación de los expedientes 08, 09 y 13 y el nuevo álbum interactivo de cumpleaños. Los nuevos enlaces personales inician partidas independientes.

## Antes de comenzar

- Cuenta de GitHub (u otro proveedor Git admitido por Vercel).
- Cuenta de Vercel.
- Proyecto nuevo de Supabase.
- Opcional para desarrollo local: Node.js 22 y Git.
- **El archivo separado de variables privadas** que acompaña esta entrega. No está dentro del ZIP para evitar que accidentalmente se suba a Git.

**IMPORTANTE: el repositorio debe ser PRIVADO.** El código del servidor incluye las soluciones y la historia completa. La protección en ejecución no impide que alguien con acceso al repositorio lea el código. El contenido multimedia de origen está cifrado; su clave se configura exclusivamente en el entorno del servidor.

## 1. Preparar Supabase

1. Ve a https://supabase.com/dashboard y crea un proyecto nuevo.
2. Dentro del proyecto abre **SQL Editor** > **New query**.
3. Abre en tu computadora el archivo `supabase/01-install.sql`. Copia todo el contenido, pégalo en el editor y pulsa **Run**.
4. El SQL crea tres tablas privadas y la función de acceso limitada usada por el servidor:
   - `exp028_config`: configuración del autor y del álbum.
   - `exp028_progress`: avance, pistas, hallazgos e inventario derivado.
   - `exp028_attempts`: limitación básica de intentos de acceso.
   - `exp028_execute`: operación predefinida accesible únicamente con el rol de servicio.
   - Bucket privado `expediente-028-privado` para adjuntos que agregues desde el panel.
5. Confirma en **Table Editor** que las tres tablas existen y tienen RLS activado; en **Storage**, confirma que el bucket no es público.
6. Ve a **Settings > API Keys** y copia la URL HTTPS del proyecto y la clave secreta del servidor (preferiblemente la clave legacy `service_role`, JWT, o una clave de tipo secret compatible). No uses la clave publishable/anon para el backend. Nunca compartas esta clave con Diana ni la pegues en el JavaScript cliente.
7. Conserva la contraseña de la base de datos en tu gestor de contraseñas; este proyecto no requiere conexión directa de PostgreSQL ni esa contraseña.

No es necesario subir manualmente las 54 fotos y los 25 videos originales a Supabase: ya están incluidos en el repositorio como archivos cifrados. Solo los nuevos adjuntos del autor utilizan Storage.

## 2. Crear el repositorio privado

Descomprime el ZIP. En GitHub, crea un repositorio **Private**, por ejemplo `expediente-028`.

Sube el contenido de la carpeta del ZIP, no el archivo ZIP completo. Debes ver `package.json`, `app/`, `lib/`, `public/` y `supabase/` en la raíz. No subas el archivo separado de variables privadas.

Si usas GitHub Desktop, añade el directorio como repositorio local y publícalo como privado. Si conoces Git, abre una terminal en esa carpeta:

```bash
git init
git add .
git commit -m "Expediente 028 - versión Vercel"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/expediente-028.git
git push -u origin main
```

Sustituye la URL por la de tu propio repositorio. La lista de archivos está preparada para que Git ignore los entornos locales, las claves y los archivos de compilación.

## 3. Configurar Vercel

1. Abre https://vercel.com/dashboard.
2. Selecciona **Add New > Project** e importa el repositorio privado.
3. Framework: **Next.js**. Root Directory: la carpeta que contiene `package.json` (normalmente la raíz). Node.js 22.x. Install: `npm ci`. Build: `npm run build`. Deja el Output Directory predeterminado de Next.js.
4. En **Environment Variables**, añade las siguientes variables sin prefijo NEXT_PUBLIC:

| Variable | Valor / origen |
|---|---|
| `SUPABASE_URL` | URL de tu proyecto de Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Clave secreta de servicio, solo servidor |
| `SUPABASE_MEDIA_BUCKET` | `expediente-028-privado` |
| `PLAYER_PASSWORD` | Obsoleta. Se puede dejar como está o eliminar; no se solicita a Diana |
| `ADMIN_PASSWORD` | Contraseña de autor del archivo privado; no compartir |
| `SESSION_SECRET` | Secreto de sesión del archivo privado; no compartir |
| `ALBUM_MEDIA_KEY` | Clave del álbum del archivo privado; no cambiar ni compartir |

Activa las variables en **Production** (y Preview si deseas probar esas versiones; idealmente usa otro proyecto Supabase para Preview). Guarda y pulsa **Deploy**. Si el proyecto se creó antes de añadir las variables, ejecuta un nuevo despliegue. No pongas los valores en el repositorio.

## 4. Entradas del juego y panel

Cuando esté publicado, Vercel te dará una URL.

- **Juego**: `https://TU-PROYECTO.vercel.app/`. Genera un enlace personal desde /autor > Partidas > Crear enlace para Diana. Diana lo abre directamente sin contraseña. El enlace dura un año, identifica una partida y puede reabrirse en otro dispositivo. El acceso directo a la raíz sin invitación no da acceso a la historia ni al álbum.
- **Panel secreto del autor**: `https://TU-PROYECTO.vercel.app/autor`. Introduce ADMIN_PASSWORD, la única contraseña solicitada. Encontrarás capítulos, respuestas, álbum, previsualización, partida y botón de reinicio. La sesión de autor dura 8 horas.
- El orden maestro es fijo para que los objetos y las pistas no queden incongruentes. Puedes consultar todas las respuestas y editar documentos, pistas y cartas desde el panel.
- Los 79 medios y las 25 miniaturas cifradas se abren al completar los 22 desafíos o desde la previsualización autorizada. Usa siempre HTTPS en producción.
- Se admiten archivos nuevos de hasta 4 MB desde el panel (límite conservador de las funciones de Vercel). Los videos de origen ya están incluidos en el álbum; las nuevas subidas del panel aceptan imágenes, no videos.

## 5. Prueba en tu computadora (opcional)

En la raíz:

```bash
npm ci
```

Copia `.env.example` como `.env.local` y rellena sus valores usando tu archivo privado y las credenciales de Supabase. No subas `.env.local` a Git.

```bash
npm run dev
```

Abre http://localhost:3000. Los navegadores modernos permiten cookies Secure en localhost; si usas una IP local diferente o un teléfono, prueba con la URL HTTPS de Vercel para las sesiones y Web Crypto.

Para comprobar el motor sin gastar solicitudes en Supabase:

```bash
npm test
npm run typecheck
npm run build
```

Los tests de Node utilizan SQLite en memoria como doble de prueba de las operaciones. No requieren credenciales ni alteran tu base de datos real. El archivo SQL de Supabase deberá ejecutarse en el proyecto real, y la integración deberá verificarse después de configurarlo.

## 6. Comprobación final antes de enviar el regalo

- Accede a la raíz sin clave: debe aparecer la invitación privada.
- Desde /autor crea un enlace de prueba, ábrelo en un navegador privado y verifica que no se solicita contraseña. El estado inicial debe ser 0/22.
- Prueba una respuesta incorrecta, la exploración por habitaciones y un objeto guardado.
- Accede a /autor sin contraseña: no deben verse las soluciones; verifica también que una sesión de jugadora no permita entrar a la API del autor.
- Realiza una partida completa en un entorno de prueba desde cero y confirma que el álbum abre únicamente al terminar, muestra 54 fotografías y permite reproducir los 25 videos. Comprueba las siete referencias de regalos.
- Comprueba el carrusel, la navegación, los acertijos de orden y el álbum en el teléfono de destino.
- Usa un enlace de prueba distinto y crea uno nuevo para Diana. También puedes reiniciar una partida desde /autor > Partidas.
- Crea un enlace NUEVO de invitación para Diana y comparte únicamente ese enlace. No compartas el vínculo al repositorio, /autor ni el archivo de variables privadas.

## Estructura
```
app/                  Interfaz, acceso privado, administrador y API
lib/case-data.ts      Acertijos, respuestas y ruta maestra (solo servidor)
lib/story.ts          Historia, cartas de amor y recuerdos
lib/exploration.ts    Habitaciones, hallazgos y objetos
lib/game-server.ts    Motor de desbloqueo y autorización
lib/vercel-auth.ts    Cookies firmadas y acceso de Diana
lib/supabase-store.ts Adaptador privado de PostgREST y Storage
public/               Fondos, ilustraciones, medios AES-GCM
supabase/01-install.sql Esquema y RPC de Supabase
tests/                Pruebas automatizadas del motor
.env.example          Nombres de variables sin secretos
vercel.json           Configuración de despliegue
```

### Seguridad y alcance

- El repositorio contiene el código de las respuestas; mantenlo privado.
- Los datos de autor, claves y álbum se validan del lado del servidor. El progreso solo se incrementa junto con la etapa esperada.
- Las cookies de acceso son HttpOnly, Secure y SameSite=Strict y tienen firma HMAC. No se confía en encabezados de identidad suministrados por el navegador.
- Las fotos y videos incluidos están cifrados AES-256-GCM con una clave exclusiva de esta versión, distinta de la del sitio original. Una vez autorizado, el navegador descifra la copia para mostrarla. Ninguna solución puede impedir que una persona autorizada capture o conserve recursos que ya puede ver.
- No reemplaces ALBUM_MEDIA_KEY: los archivos incluidos quedarían ilegibles. Los datos cargados posteriormente se mantienen en el bucket privado de Supabase.
- Se han verificado el build Next.js, TypeScript, la ruta de 22 etapas (incluyendo sopa, francés y crucigrama), los bloqueos por evidencias, las simulaciones de autor, el acceso por invitación, el bloqueo de API y el descifrado de los 79 medios. La portada y 37 páginas iniciales del álbum incluyen interacciones y navegación adaptable. La prueba visual en un teléfono real y la partida interactiva en producción siguen pendientes. La disponibilidad del servicio Supabase y de Vercel en tu cuenta requiere completar el despliegue y el checklist anterior. No se incluye ninguna cuenta, instancia ni contraseña de terceros.

### Documentación oficial consultada

- Next.js en Vercel: https://vercel.com/docs/frameworks/full-stack/nextjs
- Variables de entorno: https://vercel.com/docs/environment-variables/managing-environment-variables
- Límites de Vercel Functions: https://vercel.com/docs/functions/limitations
- Supabase desde entornos serverless: https://supabase.com/docs/guides/database/connecting-to-postgres/serverless-drivers
