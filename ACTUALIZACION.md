# Expediente 028 — Actualización 3.0 de cumpleaños

## Si Vercel y Supabase ya están funcionando

1. Guarda una copia de tu repositorio anterior o crea una rama de respaldo en GitHub.
2. Descomprime el ZIP. Si usas el paquete de actualización ligera, copia TODAS sus carpetas y archivos a la raíz de tu repositorio existente, reemplazando los que tengan el mismo nombre. Si usas el paquete completo, puedes hacer lo mismo; las imágenes cifradas no cambiaron.
3. Conserva la carpeta `public/` y todo su contenido. No subas node_modules, .next, archivos .env.local ni el archivo de credenciales privadas.
4. Haz commit en la rama conectada a Vercel (normalmente main). Espera que Vercel complete el nuevo despliegue. No cambies las variables de entorno de Vercel y no vuelvas a ejecutar el SQL.
5. Entra a `https://TU-DOMINIO/autor`. Usa la contraseña ADMIN_PASSWORD que ya configuraste.
6. En **Expedientes**, selecciona cualquier capítulo y pulsa **Previsualizar y probar**. El simulador ejecuta el validador del juego, incluidas las mecánicas interactivas y los requisitos de evidencia. No escribe en la partida de Diana. Puedes cambiar los textos y las cartas y previsualizar el borrador antes de guardarlo. En 08, 09 y 13 la solución interactiva está fija para no romper el ejercicio.
7. En **Álbum privado**, previsualiza tanto el desenlace como el álbum. Cambia las cartas especiales, títulos y mensajes de los 79 recuerdos, y pulsa Guardar cambios. Sigue disponible la subida privada de nuevas fotos.
8. En **Partidas**, haz clic en **Crear enlace para Diana** para generar un enlace de prueba. Cópialo. Abre el enlace en una ventana de incógnito o en tu teléfono. No te pedirá contraseña. Usa este enlace para una partida completa de prueba.
9. Confirma que el juego abre los 22 expedientes, que los objetos obligatorios bloquean cuando faltan, y que el álbum final abre correctamente. Revisa especialmente el 08 (inglés/francés), 09 (sopa), 13 (crucigrama) y las fotos/videos.
10. Genera un enlace NUEVO para Diana y compártelo solo con ella. Puedes reabrir ese mismo enlace para continuar la misma partida en otro dispositivo. No compartas el enlace de prueba. El enlace personal es una credencial privada equivalente a una invitación, dura un año y debe mantenerse en privado.

## Cambios

- Sopa de letras funcional: nueve palabras con un único recorrido válido por palabra y cinco letras sobrantes; el servidor verifica cada selección.
- Traducción de las dos frases originales en inglés y francés; el servidor exige las dos traducciones y la respuesta.
- Crucigrama real con cuatro horizontales y una columna destacada, relacionado con A1Z26.
- Mesa de evidencias obligatorias: recoge las notas y objetos en la mansión/documentos y usa cada elemento requerido antes de comprobar la solución.
- Panel del autor con prueba interactiva de cada expediente, simulación de evidencia faltante y vista del álbum/desenlace.
- Desenlace de cumpleaños, corazones flotantes, carrusel y cuadrícula de fotos, mensajes al tocar fotos, cartas emergentes, 6 cartas adicionales de cumpleaños y siete regalos anteriores. Sin banda sonora.
- Conserva la ruta secreta maestra y las mismas 54 fotos + 25 videos cifrados. No se modifica ALBUM_MEDIA_KEY.
- Acceso sin contraseña escrita mediante enlace personal; solo el autor ingresa contraseña. La variable PLAYER_PASSWORD dejó de ser necesaria; puede permanecer configurada.

## Datos existentes

La actualización no borra partidas ni configuraciones. Si guardaste configuraciones antes de esta versión, el motor repara automáticamente las mecánicas 08, 09 y 13 (sus preguntas, documentos, pistas, tipos y respuestas), preservando historias, cartas, otros expedientes y el álbum. Las partidas históricas siguen accesibles para el autor; genera un nuevo enlace para comenzar desde cero.

## Verificación realizada

- Motor: partida automatizada de los 22 expedientes, respuestas incorrectas, objetos faltantes y no seleccionados, traducción, sopa de letras y crucigrama; cada etapa legal avanza una sola vez.
- Simulador de los 22 niveles sin alterar progreso real; acceso de autor protegido y enlaces de jugadora aislados.
- Compilación de producción y TypeScript correctos.
- Los 79 archivos originales conservan sus bytes cifrados; todos autenticaron su descifrado AES-GCM con la clave original.
- Pendiente: prueba visual y táctil real en el móvil de destino, reproducción de los videos y partida completa en la instancia real de Supabase/Vercel. No compartas la invitación definitiva hasta completar estas verificaciones.
