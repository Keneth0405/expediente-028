# Expediente 028 — Actualización 4.0: En todas mis páginas

## Instalar en el proyecto de Vercel existente

1. Haz una copia de seguridad del repositorio de GitHub o crea una rama antes de reemplazar archivos.
2. Descomprime la actualización y copia su contenido directamente en la raíz del repositorio, combinando las carpetas y reemplazando los archivos con el mismo nombre.
3. **No elimines la carpeta public ni los archivos .bin que ya existían.** La versión ligera incluye 25 nuevas miniaturas cifradas con nombres terminados en -poster.bin dentro de public/recuerdos-cifrados. Sube también estos nuevos archivos; los 79 archivos originales permanecen intactos.
4. Haz commit y deja que Vercel despliegue la versión nueva. No vuelvas a ejecutar el SQL ni cambies las variables de entorno, especialmente ALBUM_MEDIA_KEY. No compartas las claves ni conviertas el repositorio en público.
5. Abre /autor y selecciona Álbum privado > Previsualizar álbum completo. Se abre exactamente el mismo libro que vera Diana, a pantalla completa. El botón de salida es exclusivo de la vista de autor. Revisa tanto escritorio como móvil.
6. Puedes editar título, subtítulo, nombres, portada, dedicatoria, fecha real de inicio de la relación (opcional), cartas, mensajes de cada foto y video, razones de amor, flores, estrellas, planes de citas y vales. Guarda los cambios. Si indicas la fecha real de inicio, el libro calcula los días juntos; si no, presenta un texto romántico sin inventar una fecha.
7. Para probar la experiencia de juego completa, crea un enlace privado de prueba desde Partidas y resuelve los desafíos. Después de cerrar el último caso, se abre directamente la portada del regalo. Si entras nuevamente después de completar la investigación, el libro se abre directamente, sin interfaz de investigación.
8. Crea otra invitación única para Diana cuando termines las pruebas. Ella la abre sin contraseña. El álbum solo es accesible después de completar el juego o desde el panel del autor autenticado.

## Qué cambió

- Un libro romántico independiente, con portada de tela rosa y burdeos, una fotografía auténtica, corazones flotantes, encuadernación y animaciones de cambio de página.
- 37 páginas iniciales, con índice, búsqueda, navegación por botones, teclado, barra de páginas y gesto horizontal en móvil. Dos páginas en escritorio y una por vez en móvil.
- Fotos reales organizadas en nueve cuadrículas, carrusel destacado y tira fotográfica interactiva. Las 54 fotografías tienen mensajes distintos, editables.
- Los 25 videos tienen miniaturas extraídas de los videos y cifradas con la clave original; se abren en un reproductor con su mensaje.
- Pastel interactivo con velitas y celebración, cartas emergentes, estadísticas, doce razones de amor, mensajes para rascar e iluminar, flores y estrellas de deseos, ruleta de citas, vales, planes futuros, cronología, enlaces a regalos anteriores, cápsula del tiempo descargable y último sobre romántico.
- Sin música ni elementos de misterio dentro del álbum. Las cartas de expedientes siguen existiendo en el juego, pero el libro nuevo contiene sus propias cartas de cumpleaños.
- Los textos predeterminados anteriores de cumpleaños y mensajes de fotografías se sustituyen automáticamente por los nuevos. Si editaste contenidos personales, se conservan; revisa tus cartas personalizadas para confirmar que no mencionen el juego.
- La cápsula del tiempo se descarga como archivo de texto local. No guarda lo que Diana escriba en Supabase.

## Verificación

Se probaron la secuencia completa de 22 desafíos, bloqueo del álbum, autenticación de autor/invitación, cobertura de todas las páginas y archivos, navegación lógica y compilación Next.js. Las 25 miniaturas nuevas se autenticaron después de cifrarlas con la clave original. Queda pendiente la prueba visual y táctil en el teléfono de Diana y el despliegue real en tu proyecto Vercel.

El diseño es original y se inspira en la idea de álbum interactivo de DearYou sin utilizar sus imágenes, código, textos o interfaz exacta.
