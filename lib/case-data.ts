export type Mechanic = {kind:'fields'|'order'|'matrix'|'jigsaw'; labels?:string[];items?:{label:string;tag:string;image?:string}[]; rows?:string[]; format?:'sudoku'|'nonogram'|'crossword'; marks?:number[][]; clues?:string[]; rowClues?:number[][]; colClues?:number[][]; tags?:{r:number;c:number;tag:string}[]; size?:number; image?:string; tiles?:{slice:number;tag:string}[]; colorPairs?:string[][]; binaryRows?:string[]; chess?:boolean};
export type Puzzle={id:string;title:string;type:string;intro:string;story:string;document:string;prompt:string;answer:string;clue:string;hints:string[];mechanic:Mechanic;solution:string[]|number[];images?:{src:string;caption:string}[];letter?:string;media?:string;options?:string[];items?:string[];sequence?:number[]};
export const MASTER_ROUTE=["12", "06", "04", "17", "02", "20", "09", "27", "15", "22", "03", "25", "08", "19", "01", "26", "11", "05", "24", "10", "16", "07", "23", "13", "21", "14", "18", "28"];
export const PUZZLES:Puzzle[]=[
  {
    "id": "12",
    "title": "El despacho cerrado",
    "type": "Autenticación y extracción",
    "intro": "28 de diciembre, pasada la reunión. Diana encuentra a Adrián Varela sin vida en su despacho. Una cruz descansa cerca de su reloj. Nadie puede entrar al archivo privado sin tu autorización. El acta mecanografiada contiene once tiras, algunas copiadas de un registro legítimo. Una nota del coleccionista dice que las pruebas auténticas tienen una marca aritmética.",
    "story": "28 de diciembre, pasada la reunión. Diana encuentra a Adrián Varela sin vida en su despacho. Una cruz descansa cerca de su reloj. Nadie puede entrar al archivo privado sin tu autorización. El acta mecanografiada contiene once tiras, algunas copiadas de un registro legítimo. Una nota del coleccionista dice que las pruebas auténticas tienen una marca aritmética.\nLa fotografía inicial y el reloj no constituyen por sí mismos un informe médico.",
    "document": "ACTA DE INCIDENCIAS — folio | minuto | sello alfabético | dígito de control\n57 | 19 | I | 1\n21 | 14 | L | 7\n36 | 21 | T | 3\n59 | 12 | A | 9\n18 | 16 | M | 8\n48 | 09 | S | 4\n71 | 25 | E | 6\n32 | 27 | I | 2\n82 | 13 | N | 6\n63 | 35 | O | 4\n44 | 08 | R | 6\n\nNorma de cotejo: suma los dos dígitos del folio y el minuto completo; conserva solo la cifra de unidades. El sello correcto coincide con el control. Lee los sellos de los registros válidos en orden ascendente de folio.",
    "prompt": "Autentica los registros y recupera el sustantivo oculto.",
    "answer": "LIRIO",
    "clue": "El cotejo de las tiras con la fotografía registra una cruz nueva respecto del listado original. El reloj indica una marca, no la hora de muerte. En el reverso de la foto hay una nota: «del calor al frío: rojo, ámbar, verde, azul, violeta; las posiciones reales son 4, 2, 5, 1, 3». Guarda este orden.",
    "hints": [
      "El minuto es un número completo, no dos cifras independientes.",
      "Un folio auténtico es el 21: 2+1+14 termina en 7.",
      "Los folios verdaderos son cinco. No leas letras de controles alterados."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Folios auténticos de menor a mayor, separados por espacios"
      ]
    },
    "solution": [
      "21 32 44 57 63"
    ],
    "images": [
      {
        "src": "/evidencias/cruz.png",
        "caption": "Cruz de plata, referencia de la escena"
      },
      {
        "src": "/evidencias/reloj.png",
        "caption": "Reloj de bolsillo, referencia"
      }
    ]
  },
  {
    "id": "06",
    "title": "Invernadero de cristal",
    "type": "Criptografía cromática",
    "intro": "Tres días antes de la cena, Isabela Cruz recibió una orden de retirar el catálogo de flores de su invernadero. Ocultó varias muestras por miedo a que Adrián las vendiera, pero las registró antes de salir. Bajo una bandeja de lirios Diana encuentra una clave de cinco tintas, dispuesta sin orden aparente. El coleccionista reutilizaba sus códigos en diferentes habitaciones.",
    "story": "Tres días antes de la cena, Isabela Cruz recibió una orden de retirar el catálogo de flores de su invernadero. Ocultó varias muestras por miedo a que Adrián las vendiera, pero las registró antes de salir. Bajo una bandeja de lirios Diana encuentra una clave de cinco tintas, dispuesta sin orden aparente. El coleccionista reutilizaba sus códigos en diferentes habitaciones.",
    "document": "MATRIZ DE LAS TINTAS\nA B C D E\nF G H I K\nL M N O P\nQ R S T U\nV W X Y Z\n\nCada par señala fila y columna, respectivamente. Usa la escala real de cinco tintas, no el orden de la bandeja. I y J comparten casilla.\n\nTIRAS DE PIGMENTO:",
    "prompt": "Utiliza la nota de la fotografía para asignar filas y columnas a las tintas; descifra las diez parejas.",
    "answer": "TESTAMENTO",
    "clue": "Isabela conservó un recibo de entrega fechado el 25 de diciembre. El dorso indica: «cláusula, palabra, letra; omite títulos y artículos numerados». No hay indicios de que falsificara el documento.",
    "hints": [
      "El orden útil de las tintas no es el orden de temperatura.",
      "La fotografía del despacho guarda una permutación de cinco posiciones.",
      "Azul ocupa la posición 1; cruza cada pareja sobre la matriz."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Orden real de tintas (separa por espacios)"
      ],
      "colorPairs": [
        [
          "Rojo",
          "Rojo"
        ],
        [
          "Azul",
          "Verde"
        ],
        [
          "Rojo",
          "Violeta"
        ],
        [
          "Rojo",
          "Rojo"
        ],
        [
          "Azul",
          "Azul"
        ],
        [
          "Violeta",
          "Ámbar"
        ],
        [
          "Azul",
          "Verde"
        ],
        [
          "Violeta",
          "Violeta"
        ],
        [
          "Rojo",
          "Rojo"
        ],
        [
          "Violeta",
          "Rojo"
        ]
      ]
    },
    "solution": [
      "Azul Ámbar Violeta Rojo Verde"
    ],
    "images": [
      {
        "src": "/evidencias/rosa.png",
        "caption": "Muestra de rosa"
      },
      {
        "src": "/evidencias/lirio.png",
        "caption": "Muestra de lirio"
      },
      {
        "src": "/evidencias/violeta.png",
        "caption": "Muestra de violeta"
      }
    ]
  },
  {
    "id": "04",
    "title": "La última voluntad",
    "type": "Cifrado documental",
    "intro": "24 de diciembre, despacho notarial. Adrián firma su testamento ante dos testigos. Helena esperaba que la colección se dividiera entre los herederos, pero el texto definitivo exige revisar las piezas faltantes antes de distribuir los bienes. Diana puede consultar la copia íntegra del instrumento ficticio, incluida la rúbrica y una apostilla de Adrián. Al margen aparece una anotación sin autenticar que pretende cancelar la auditoría.",
    "story": "24 de diciembre, despacho notarial. Adrián firma su testamento ante dos testigos. Helena esperaba que la colección se dividiera entre los herederos, pero el texto definitivo exige revisar las piezas faltantes antes de distribuir los bienes. Diana puede consultar la copia íntegra del instrumento ficticio, incluida la rúbrica y una apostilla de Adrián. Al margen aparece una anotación sin autenticar que pretende cancelar la auditoría.",
    "document": "TESTAMENTO DE ADRIÁN VARELA — 24 DE DICIEMBRE\n\n1. Mi sobrina Helena recibirá la residencia y sus muebles sin perjuicio de las obligaciones pendientes.\n\n2. En tanto se verifique el registro de adquisiciones ningún encargado podrá vender o retirar piezas de la colección.\n\n3. Los documentos originales quedarán bajo custodia del archivo y serán accesibles a la investigadora designada.\n\n4. Declaro que las correcciones posteriores requieren mi firma nueva y el sello del notario presente.\n\n5. La remuneración de los empleados será satisfecha antes de cualquier reparto definitivo de bienes.\n\n6. Isabela mantendrá temporalmente la custodia del jardín y las especies registradas hasta la revisión de sus contratos.\n\n7. El secretario entregará las llaves y la totalidad de los comprobantes de salida para una auditoría independiente.\n\n8. Ninguna persona podrá atribuirse poderes de representación mediante una copia sin autenticar.\n\n9. Ordeno abrir el anexo de inventarios ante todos los beneficiarios y los dos testigos designados.\n\nFirmado: Adrián Varela. Certificación notarial: R. Alba, acta 284.\nTestigos: N. Solís y C. Paredes.\n\nAPOSTILLA SIN FIRMA: «Se suspende la auditoría».\n\nMarca del anexo: 6-3-3 · 4-2-3 · 8-7-4 · 7-17-9 · 7-17-3 · 7-8-6 · 6-9-2 · 9-15-6 · 7-8-2",
    "prompt": "Extrae las letras del anexo y decide qué disposición prevalece.",
    "answer": "MERIDIANO",
    "clue": "El testamento auténtico exige la auditoría independiente y condiciona el reparto de la colección. La apostilla sin firma es inválida. El margen notarial añade una tabla para el reloj: 1=F, 2=I, 3=L, 4=G, 5=R, 6=A, 7=N, 8=O, 9=S.",
    "hints": [
      "La regla de coordenadas está en el recibo del invernadero.",
      "Cada grupo contiene tres posiciones; las palabras se cuentan desde el inicio del texto de cada cláusula.",
      "Prueba el primer grupo en la cláusula correspondiente y repite exactamente nueve veces."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Disposición vigente: ¿qué revisión independiente exige el testamento?"
      ]
    },
    "solution": [
      "AUDITORIA"
    ]
  },
  {
    "id": "17",
    "title": "Galería del tiempo",
    "type": "Sudoku de extracción",
    "intro": "27 de diciembre. El relojero certificó la revisión de los relojes familiares, cuya precisión Adrián apreciaba. Una hoja de cuadrículas estaba guardada en el reloj de pie junto a un apunte de calibración. Alguien escribió que la esfera de bolsillo podía detenerse sin que ello estableciese cuándo ocurrió la muerte. Diana debe recuperar la tabla de las casillas vacías.",
    "story": "27 de diciembre. El relojero certificó la revisión de los relojes familiares, cuya precisión Adrián apreciaba. Una hoja de cuadrículas estaba guardada en el reloj de pie junto a un apunte de calibración. Alguien escribió que la esfera de bolsillo podía detenerse sin que ello estableciese cuándo ocurrió la muerte. Diana debe recuperar la tabla de las casillas vacías.",
    "document": "Cada fila, columna y bloque de 3 × 3 debe contener los números del 1 al 9 una sola vez. Las nueve casillas doradas tienen un orden indicado. El margen del instrumento notarial contiene una correspondencia entre dígitos y letras.",
    "prompt": "Completa toda la cuadrícula y traduce las nueve casillas marcadas.",
    "answer": "FILIGRANA",
    "clue": "El relojero confirma que la esfera detenida no certifica la hora de muerte. La lámina de mantenimiento lleva una rúbrica auténtica y una copia posterior, distinta.",
    "hints": [
      "Este sudoku requiere eliminación de candidatos. Empieza por bloques y cruza las restricciones de fila y columna.",
      "Los números dorados se leen según sus pequeñas etiquetas, no por fila.",
      "La tabla dígito-letra está en el reverso del testamento."
    ],
    "mechanic": {
      "kind": "matrix",
      "rows": [
        "100007090",
        "030020008",
        "009600500",
        "005300900",
        "010080002",
        "600004000",
        "300000010",
        "040000007",
        "007000300"
      ],
      "marks": [
        [
          7,
          2
        ],
        [
          5,
          1
        ],
        [
          4,
          2
        ],
        [
          3,
          5
        ],
        [
          2,
          4
        ],
        [
          1,
          0
        ],
        [
          8,
          4
        ],
        [
          6,
          4
        ],
        [
          7,
          7
        ]
      ],
      "format": "sudoku"
    },
    "solution": [
      "162857493",
      "534129678",
      "789643521",
      "475312986",
      "913586742",
      "628794135",
      "356478219",
      "241935867",
      "897261354"
    ],
    "images": [
      {
        "src": "/evidencias/reloj.png",
        "caption": "Reloj registrado por el taller"
      }
    ]
  },
  {
    "id": "02",
    "title": "Gabinete de orfebrería",
    "type": "Deducción con fotografías",
    "intro": "21 de diciembre. Victoria Salvatierra revisó joyas, relojes y objetos del gabinete para una tasación. Su firma figura en el registro, aunque durante la cena negó saber de la venta cancelada. El catálogo de Adrián contiene ocho fichas sin posiciones. Las fotografías son referencias; las letras grabadas pertenecen a las fichas ficticias.",
    "story": "21 de diciembre. Victoria Salvatierra revisó joyas, relojes y objetos del gabinete para una tasación. Su firma figura en el registro, aunque durante la cena negó saber de la venta cancelada. El catálogo de Adrián contiene ocho fichas sin posiciones. Las fotografías son referencias; las letras grabadas pertenecen a las fichas ficticias.",
    "document": "ORDEN DEL CATÁLOGO\n• La rosa está inmediatamente entre la cruz y el anillo, en ese orden.\n• Hay exactamente una ficha entre la llave y la cruz; la llave precede a la cruz.\n• El lirio va inmediatamente después del anillo.\n• El tablero está después del lirio y antes de la violeta.\n• El reloj no se encuentra después de la rosa.\n• Ninguna ficha antecede a la llave.\n\nNo hay dos objetos con la misma posición. Cuando toda la colección quede ordenada, lee las marcas de las fichas.",
    "prompt": "Ordena las ocho fichas mediante las restricciones.",
    "answer": "NEGATIVO",
    "clue": "Victoria sí tasó un anillo el 21 de diciembre, pero el recibo del comprador confirma que la venta fue cancelada antes de la reunión. La cruz no está en el inventario firmado.",
    "hints": [
      "Empieza por los grupos de tres piezas consecutivas.",
      "Llave y cruz tienen exactamente un espacio entre ellas.",
      "Los últimos objetos quedan determinados por lirio, tablero y violeta."
    ],
    "mechanic": {
      "kind": "order",
      "items": [
        {
          "label": "Reloj",
          "image": "/evidencias/reloj.png",
          "tag": "E"
        },
        {
          "label": "Violeta",
          "image": "/evidencias/violeta.png",
          "tag": "O"
        },
        {
          "label": "Anillo",
          "image": "/evidencias/anillo.png",
          "tag": "T"
        },
        {
          "label": "Lirio",
          "image": "/evidencias/lirio.png",
          "tag": "I"
        },
        {
          "label": "Rosa",
          "image": "/evidencias/rosa.png",
          "tag": "A"
        },
        {
          "label": "Llave",
          "image": "/evidencias/llave.png",
          "tag": "N"
        },
        {
          "label": "Tablero",
          "image": "/evidencias/ajedrez.png",
          "tag": "V"
        },
        {
          "label": "Cruz",
          "image": "/evidencias/cruz.png",
          "tag": "G"
        }
      ]
    },
    "solution": [
      5,
      0,
      7,
      4,
      2,
      3,
      6,
      1
    ]
  },
  {
    "id": "20",
    "title": "Cuarto de revelado",
    "type": "Rompecabezas de 25 fragmentos",
    "intro": "28 de diciembre. Diana recupera una hoja de contacto fotográfico, rota en 25 fragmentos, que reúne seis imágenes del interior de la mansión. El fotógrafo había documentado la escalera, las estanterías, el despacho, el jardín, el archivo y el comedor. Las piezas llevan anotaciones diminutas destinadas a conservar referencias de los documentos fotografiados. Reconstruir la lámina permitirá hallar la siguiente pieza del caso.",
    "story": "28 de diciembre. Diana recupera una hoja de contacto fotográfico, rota en 25 fragmentos, que reúne seis imágenes del interior de la mansión. El fotógrafo había documentado la escalera, las estanterías, el despacho, el jardín, el archivo y el comedor. Las piezas llevan anotaciones diminutas destinadas a conservar referencias de los documentos fotografiados. Reconstruir la lámina permitirá hallar la siguiente pieza del caso.",
    "document": "La fotografía se rasgó en 25 cuadros. Intercambia fragmentos hasta restaurar las seis escenas de la hoja de contacto. Después lee las letras de las posiciones, contando por filas desde 1: 2, 4, 8, 10, 12, 15, 18, 20, 23, 25.",
    "prompt": "Restaura la fotografía y extrae la palabra entre las marcas de las piezas.",
    "answer": "INVENTARIO",
    "clue": "La hoja de contacto tiene autenticación del 28 de diciembre. Muestra que el archivo privado existía antes de la supuesta modificación del registro.",
    "hints": [
      "Busca las esquinas, los cortes entre fotografías y las líneas de la arquitectura interior.",
      "Primero recompón las filas exteriores, después el centro.",
      "Cuando esté completa, las posiciones se cuentan por filas de izquierda a derecha."
    ],
    "mechanic": {
      "kind": "jigsaw",
      "size": 5,
      "image": "/rooms.webp",
      "tiles": [
        {
          "slice": 4,
          "tag": "Y"
        },
        {
          "slice": 2,
          "tag": "K"
        },
        {
          "slice": 9,
          "tag": "E"
        },
        {
          "slice": 19,
          "tag": "R"
        },
        {
          "slice": 15,
          "tag": "Z"
        },
        {
          "slice": 5,
          "tag": "E"
        },
        {
          "slice": 20,
          "tag": "K"
        },
        {
          "slice": 13,
          "tag": "M"
        },
        {
          "slice": 14,
          "tag": "T"
        },
        {
          "slice": 7,
          "tag": "V"
        },
        {
          "slice": 12,
          "tag": "Z"
        },
        {
          "slice": 23,
          "tag": "L"
        },
        {
          "slice": 18,
          "tag": "N"
        },
        {
          "slice": 10,
          "tag": "X"
        },
        {
          "slice": 6,
          "tag": "V"
        },
        {
          "slice": 17,
          "tag": "A"
        },
        {
          "slice": 1,
          "tag": "I"
        },
        {
          "slice": 0,
          "tag": "M"
        },
        {
          "slice": 21,
          "tag": "N"
        },
        {
          "slice": 3,
          "tag": "N"
        },
        {
          "slice": 8,
          "tag": "A"
        },
        {
          "slice": 22,
          "tag": "I"
        },
        {
          "slice": 24,
          "tag": "O"
        },
        {
          "slice": 16,
          "tag": "I"
        },
        {
          "slice": 11,
          "tag": "N"
        }
      ]
    },
    "solution": [
      17,
      16,
      1,
      19,
      0,
      5,
      14,
      9,
      20,
      2,
      13,
      24,
      10,
      7,
      8,
      4,
      23,
      15,
      12,
      3,
      6,
      18,
      21,
      11,
      22
    ]
  },
  {
    "id": "09",
    "title": "Almacén de la colección",
    "type": "Auditoría contable",
    "intro": "23 de diciembre. Una auditoría preliminar detecta diferencias entre las cantidades y los cargos del registro. Adrián remitió una copia a su notario. A Diana le interesa distinguir errores sistemáticos de simples diferencias de precio: cada línea tiene una rebaja legítima y un total contabilizado. Seis renglones han sido incrementados indebidamente.",
    "story": "23 de diciembre. Una auditoría preliminar detecta diferencias entre las cantidades y los cargos del registro. Adrián remitió una copia a su notario. A Diana le interesa distinguir errores sistemáticos de simples diferencias de precio: cada línea tiene una rebaja legítima y un total contabilizado. Seis renglones han sido incrementados indebidamente.",
    "document": "FOLIO | UNIDADES | PRECIO | REBAJA TOTAL | TOTAL REGISTRADO | CLAVE\nV-32 | 2 | 32 | 6 | 58 | M\nV-30 | 3 | 18 | 1 | 53 | D\nV-10 | 7 | 39 | 1 | 279 | V\nV-14 | 3 | 24 | 2 | 105 | A\nV-34 | 2 | 29 | 5 | 53 | N\nV-12 | 7 | 43 | 2 | 320 | T\nV-33 | 2 | 49 | 5 | 93 | O\nV-35 | 2 | 28 | 3 | 53 | I\nV-31 | 6 | 49 | 3 | 291 | E\nV-13 | 5 | 49 | 1 | 272 | R\nV-36 | 6 | 19 | 1 | 113 | O\nV-11 | 9 | 32 | 1 | 301 | I\nV-15 | 7 | 45 | 6 | 351 | L\n\nTotal auténtico = unidades × precio − rebaja total. Ordena las líneas alteradas por el exceso (registrado menos auténtico), del menor al mayor.",
    "prompt": "Encuentra las diferencias, ordénalas y lee sus claves.",
    "answer": "VITRAL",
    "clue": "La auditoría documenta seis cargos artificialmente incrementados; Adrián ordenó retener la colección. El duplicado del libro indica que los códigos estaban bajo custodia del secretario, pero aún no demuestra cuándo los utilizó.",
    "hints": [
      "Las rebajas ya son totales; no las multipliques por unidades.",
      "Cinco diferencias o siete indican un error de cálculo.",
      "Los excesos auténticos son múltiplos de siete."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Suma de todos los excesos",
        "Folios alterados, ordenados y separados por espacios"
      ]
    },
    "solution": [
      "147",
      "V-10 V-11 V-12 V-13 V-14 V-15"
    ]
  },
  {
    "id": "27",
    "title": "Capilla de los vitrales",
    "type": "Nonograma 10 × 10",
    "intro": "La capilla guarda un pequeño plano cuadriculado, oculto detrás de un vidrio coloreado. El encargado de mantenimiento explicó que Adrián usaba patrones de vidrio opaco y transparente como una forma de recordar dónde dejaba sus papeles. Diana encuentra una serie de letras en el plano, algunas impresas detrás de los vidrios transparentes para despistar.",
    "story": "La capilla guarda un pequeño plano cuadriculado, oculto detrás de un vidrio coloreado. El encargado de mantenimiento explicó que Adrián usaba patrones de vidrio opaco y transparente como una forma de recordar dónde dejaba sus papeles. Diana encuentra una serie de letras en el plano, algunas impresas detrás de los vidrios transparentes para despistar.",
    "document": "Los números de cada fila y columna representan grupos consecutivos de casillas negras, separados por al menos una blanca. Completa la figura. Solo las letras impresas en casillas negras se conservan; léelas por filas, de izquierda a derecha.",
    "prompt": "Completa el patrón del vitral y recupera las letras que sobreviven.",
    "answer": "PALIMPSESTO",
    "clue": "Un vidrio opaco protegía un duplicado del acta notarial. La anotación «copiar nunca equivale a autenticar» precede a la modificación irregular del testamento.",
    "hints": [
      "Empieza por filas o columnas donde la suma de grupos y espacios ocupa casi toda la línea.",
      "Una serie de dos números exige una separación blanca.",
      "Las marcas alfabéticas no son pistas del nonograma; solo se leen después de resolverlo."
    ],
    "mechanic": {
      "kind": "matrix",
      "rows": [
        "??????????",
        "??????????",
        "??????????",
        "??????????",
        "??????????",
        "??????????",
        "??????????",
        "??????????",
        "??????????",
        "??????????"
      ],
      "format": "nonogram",
      "rowClues": [
        [
          4,
          1
        ],
        [
          1,
          5
        ],
        [
          1,
          1,
          1
        ],
        [
          3,
          1,
          2
        ],
        [
          1,
          1,
          1
        ],
        [
          1,
          4,
          3
        ],
        [
          1,
          4,
          3
        ],
        [
          2,
          2
        ],
        [
          7
        ],
        [
          1,
          2,
          3,
          1
        ]
      ],
      "colClues": [
        [
          2,
          5
        ],
        [
          1,
          1,
          2
        ],
        [
          1,
          4,
          2
        ],
        [
          1,
          1,
          2,
          2
        ],
        [
          1,
          1,
          2,
          1
        ],
        [
          1,
          1,
          2,
          2
        ],
        [
          1,
          1,
          3
        ],
        [
          1,
          3,
          1
        ],
        [
          2,
          4
        ],
        [
          3,
          2,
          1
        ]
      ],
      "tags": [
        {
          "r": 1,
          "c": 5,
          "tag": "P"
        },
        {
          "r": 2,
          "c": 9,
          "tag": "A"
        },
        {
          "r": 4,
          "c": 8,
          "tag": "L"
        },
        {
          "r": 5,
          "c": 4,
          "tag": "I"
        },
        {
          "r": 6,
          "c": 0,
          "tag": "M"
        },
        {
          "r": 6,
          "c": 2,
          "tag": "P"
        },
        {
          "r": 6,
          "c": 5,
          "tag": "S"
        },
        {
          "r": 8,
          "c": 6,
          "tag": "E"
        },
        {
          "r": 9,
          "c": 2,
          "tag": "S"
        },
        {
          "r": 9,
          "c": 3,
          "tag": "T"
        },
        {
          "r": 9,
          "c": 5,
          "tag": "O"
        },
        {
          "r": 0,
          "c": 0,
          "tag": "M"
        },
        {
          "r": 8,
          "c": 7,
          "tag": "P"
        },
        {
          "r": 4,
          "c": 4,
          "tag": "F"
        },
        {
          "r": 8,
          "c": 9,
          "tag": "R"
        },
        {
          "r": 0,
          "c": 6,
          "tag": "B"
        },
        {
          "r": 1,
          "c": 3,
          "tag": "O"
        },
        {
          "r": 7,
          "c": 3,
          "tag": "Z"
        },
        {
          "r": 2,
          "c": 1,
          "tag": "R"
        },
        {
          "r": 7,
          "c": 4,
          "tag": "B"
        }
      ]
    },
    "solution": [
      "0111100010",
      "1000011111",
      "1000100001",
      "0111010011",
      "0010001010",
      "1011110111",
      "1011110111",
      "1100001100",
      "1111111000",
      "1011011101"
    ]
  },
  {
    "id": "15",
    "title": "Archivo de escritura antigua",
    "type": "Crucigrama de columna",
    "intro": "22 de diciembre. Adrián había enviado al escribiente una hoja sobrescrita, un palimpsesto: el texto superior parecía describir solo objetos de la biblioteca. En la parte inferior Diana distingue una cuadrícula y siete definiciones. La hoja no indica una habitación ni un número. Es preciso entender el concepto que se forma al entrecruzar la primera letra de cada horizontal con el eje vertical.",
    "story": "22 de diciembre. Adrián había enviado al escribiente una hoja sobrescrita, un palimpsesto: el texto superior parecía describir solo objetos de la biblioteca. En la parte inferior Diana distingue una cuadrícula y siete definiciones. La hoja no indica una habitación ni un número. Es preciso entender el concepto que se forma al entrecruzar la primera letra de cada horizontal con el eje vertical.",
    "document": "Resuelve las siete definiciones. Las líneas horizontales comparten su primera casilla con la columna dorada; esa columna también forma una palabra con significado propio. No se escribe tilde en la cuadrícula.",
    "prompt": "Completa el crucigrama y lee su columna inicial.",
    "answer": "GAMBITO",
    "clue": "La hoja confirma que Adrián y su secretario compartían códigos para la colección. La última anotación dice: «el caballo no visita dos veces la misma casilla».",
    "hints": [
      "Las horizontales no son nombres de sospechosos.",
      "La cuarta respuesta es un término de geometría.",
      "El eje vertical debe nombrar una estrategia en la que se ofrece algo a cambio de una ventaja."
    ],
    "mechanic": {
      "kind": "matrix",
      "rows": [
        "........",
        ".......",
        "..........",
        ".........",
        ".......",
        ".......",
        "........"
      ],
      "format": "crossword",
      "clues": [
        "Habitación destinada a trabajo reservado, también órgano de consejeros de un gobierno.",
        "Exposición razonada que sostiene una tesis ante un tribunal.",
        "Texto original trazado a mano, no una edición impresa.",
        "Semirrecta que divide un ángulo en dos ángulos de igual medida.",
        "Hecho conocido del que puede inferirse otro desconocido.",
        "Persona que aporta conocimiento directo de un hecho.",
        "Figura retórica que junta términos de sentido aparentemente contradictorio."
      ]
    },
    "solution": [
      "GABINETE",
      "ALEGATO",
      "MANUSCRITO",
      "BISECTRIZ",
      "INDICIO",
      "TESTIGO",
      "OXIMORON"
    ]
  },
  {
    "id": "22",
    "title": "Estudio de ajedrez",
    "type": "Ruta del caballo",
    "intro": "26 de diciembre, después de una partida de ajedrez. Adrián anotó una apertura favorita y una secuencia en el tablero. Tomás aseguró que había estado jugando solo cuando la reunión se interrumpió. Sin embargo, el registro de juego conserva únicamente una partida anterior. Diana halla ocho casillas grabadas con sellos alfabéticos.",
    "story": "26 de diciembre, después de una partida de ajedrez. Adrián anotó una apertura favorita y una secuencia en el tablero. Tomás aseguró que había estado jugando solo cuando la reunión se interrumpió. Sin embargo, el registro de juego conserva únicamente una partida anterior. Diana halla ocho casillas grabadas con sellos alfabéticos.",
    "document": "El caballo se desplaza dos casillas en una dirección y una perpendicular; puede saltar otras piezas. Parte de A1. Visita exactamente una vez cada casilla marcada y no pases por ninguna casilla adicional. La secuencia de sellos se lee en el orden de visita.",
    "prompt": "Reconstruye la única ruta válida del caballo sin repetir casillas.",
    "answer": "HERBARIO",
    "clue": "El tablero no prueba la coartada de la noche: la hoja pertenece al día 26. Al margen Adrián anotó «clave de la botánica: NERUDA».",
    "hints": [
      "En cada salto la diferencia absoluta debe ser 1 y 2.",
      "Traza las conexiones válidas entre las ocho casillas antes de elegir.",
      "No hay que mover ningún peón ni conocer una apertura concreta."
    ],
    "mechanic": {
      "kind": "order",
      "items": [
        {
          "label": "B1",
          "tag": "B"
        },
        {
          "label": "E8",
          "tag": "O"
        },
        {
          "label": "A3",
          "tag": "R"
        },
        {
          "label": "B5",
          "tag": "R"
        },
        {
          "label": "A1",
          "tag": "H"
        },
        {
          "label": "C3",
          "tag": "A"
        },
        {
          "label": "C7",
          "tag": "I"
        },
        {
          "label": "C2",
          "tag": "E"
        }
      ],
      "chess": true
    },
    "solution": [
      4,
      7,
      2,
      0,
      5,
      3,
      6,
      1
    ],
    "images": [
      {
        "src": "/evidencias/ajedrez.png",
        "caption": "Tablero del estudio"
      }
    ]
  },
  {
    "id": "03",
    "title": "Archivo botánico",
    "type": "Vigenère de clave recuperada",
    "intro": "20 de diciembre. Isabela conservaba un libro con el inventario de especies y recibos de acceso. En las guardas hay una frase cifrada que no pertenece a su cuaderno de trabajo. Adrián había escrito la clave de esta cifra en un lugar que apreciaba especialmente. Diana debe recuperarla de sus documentos anteriores y no confundir una flor con una acusación.",
    "story": "20 de diciembre. Isabela conservaba un libro con el inventario de especies y recibos de acceso. En las guardas hay una frase cifrada que no pertenece a su cuaderno de trabajo. Adrián había escrito la clave de esta cifra en un lugar que apreciaba especialmente. Diana debe recuperarla de sus documentos anteriores y no confundir una flor con una acusación.",
    "document": "TEXTO CIFRADO: TYRLG ARPIY JIFXI IGEBV ZYQTN GZIQB EYAOO A\n\nAlfabeto A=0, B=1, …, Z=25. Repite la palabra clave hasta igualar la longitud del texto. Resta el valor de cada letra de la clave al del texto cifrado; si el resultado es negativo, suma 26.",
    "prompt": "Descifra el mensaje completo y escribe la palabra final.",
    "answer": "BRUJULA",
    "clue": "El cuaderno auténtico sitúa a Isabela fuera de la zona privada durante la franja relevante. En una lámina de orientación aparece «N sube filas; E aumenta columnas; origen C3».",
    "hints": [
      "La clave no aparece en este libro.",
      "Revisa la anotación que acompaña al registro de la partida de ajedrez.",
      "Con A=0, la primera letra del cifrado menos la primera de la clave se convierte en G."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Mensaje completo, sin espacios"
      ]
    },
    "solution": [
      "GUARDAELREGISTRODEORIENTACIONBRUJULA"
    ]
  },
  {
    "id": "25",
    "title": "Gabinete de cartografía",
    "type": "Recorrido de coordenadas",
    "intro": "27 de diciembre. El plano del ala de servicio muestra pasos y estancias, pero carece de nombres. Mateo insiste en que custodió las llaves principales y no la de servicio. Diana encuentra nueve movimientos anotados en el cuaderno de recorridos de Adrián. Debe aplicar la orientación registrada en otro documento.",
    "story": "27 de diciembre. El plano del ala de servicio muestra pasos y estancias, pero carece de nombres. Mateo insiste en que custodió las llaves principales y no la de servicio. Diana encuentra nueve movimientos anotados en el cuaderno de recorridos de Adrián. Debe aplicar la orientación registrada en otro documento.",
    "document": "CUADRÍCULA, columnas A–F; filas 1–6 de arriba abajo\n    A B C D E F\n1   Y Q O P K H\n2   W N G R A O\n3   X H T K M O\n4   A M I U O F\n5   O E L O N W\n6   G U R D Y J\n\nTRAYECTO: N · E · E · S · E · S · O · S · O\nEl punto de partida se conserva en una lámina botánica. Lee solamente las casillas de llegada, no la inicial.",
    "prompt": "Traza el recorrido y registra la última coordenada.",
    "answer": "GRAMOFONO",
    "clue": "El plano confirma que la llave de servicio 09 permitía entrar al pasillo del despacho sin usar la puerta principal. El registro del cuaderno usa una marca de letras que no incluye la Ñ.",
    "hints": [
      "La lámina de orientación contiene el origen.",
      "N disminuye el número de fila; E aumenta la letra.",
      "Marca cada llegada y confirma que el trayecto termina dentro del plano."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Secuencia de nueve coordenadas, separadas por espacios"
      ]
    },
    "solution": [
      "C2 D2 E2 E3 F3 F4 E4 E5 D5"
    ]
  },
  {
    "id": "08",
    "title": "Sala del gramófono",
    "type": "Código Morse",
    "intro": "26 de diciembre. Un gramófono fue reparado y el técnico dejó marcas de pulsos en una tira. Adrián prefería dejar ciertas indicaciones sin voz. Diana tiene una transcripción de cada golpe corto y largo; no necesita escuchar sonido ni música. La factura demuestra que el aparato no estuvo en uso durante el hallazgo del cuerpo.",
    "story": "26 de diciembre. Un gramófono fue reparado y el técnico dejó marcas de pulsos en una tira. Adrián prefería dejar ciertas indicaciones sin voz. Diana tiene una transcripción de cada golpe corto y largo; no necesita escuchar sonido ni música. La factura demuestra que el aparato no estuvo en uso durante el hallazgo del cuerpo.",
    "document": "PISTA DE PULSOS\n.-. . ...- .. ... .- / .-.. .- ... / -. --- - .- ... / -.. . .-.. / . ... -.-. .-. .. - --- .-. .. ---\n\nTABLA DE REFERENCIA\nA .-   B -...   C -.-.   D -..   E .   F ..-.   G --.   H ....   I ..   J .---   K -.-   L .-..   M --   N -.   O ---   P .--.   Q --.-   R .-.   S ...   T -   U ..-   V ...-   W .--   X -..-   Y -.--   Z --..\nUn espacio separa letras; la barra separa palabras.",
    "prompt": "Traduce la transmisión completa.",
    "answer": "ESCRITORIO",
    "clue": "La factura del gramófono prueba que el ruido de la noche que algunos atribuyeron a música provenía de la sala contigua. El recibo tiene una marca: «orden alfabético de la palabra LACRE, sin repetir columnas».",
    "hints": [
      "Cada grupo de pulsos representa una sola letra.",
      "Empieza por el primer grupo .-.",
      "Los cinco grupos de palabras componen una orden breve."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Frase completa, con espacios"
      ]
    },
    "solution": [
      "REVISA LAS NOTAS DEL ESCRITORIO"
    ]
  },
  {
    "id": "19",
    "title": "Estudio privado de Adrián",
    "type": "Transposición columnar",
    "intro": "28 de diciembre, antes de la cena. Adrián deja un mensaje en su escritorio. El original estaba separado en columnas que alguien reordenó al fotografiarlo. Diana sabe que el día anterior se había solicitado una revisión de la colección, pero la copia visible no conserva los encabezados. Un recibo de otra sala señala cómo deben reponerse.",
    "story": "28 de diciembre, antes de la cena. Adrián deja un mensaje en su escritorio. El original estaba separado en columnas que alguien reordenó al fotografiarlo. Diana sabe que el día anterior se había solicitado una revisión de la colección, pero la copia visible no conserva los encabezados. Un recibo de otra sala señala cómo deben reponerse.",
    "document": "COLUMNAS CIFRADAS (grupos de igual tamaño)\nOVIERLJ NAAECEO EONMDPX CRPTAEE SCALOSX\n\nColoca cada grupo en la columna correspondiente según el orden alfabético de la clave recuperada. Luego lee por filas de izquierda a derecha; descarta las X finales de relleno si sobran.",
    "prompt": "Reconstruye el comunicado y extrae su último objeto.",
    "answer": "ESPEJO",
    "clue": "Adrián dejó una copia certificada fuera de alcance. La nota de su escritorio dice: «el reflejo invierte primero, luego A se mira en Z, B en Y».",
    "hints": [
      "Recupera la palabra de cinco letras anotada en la factura del gramófono.",
      "Las columnas fueron entregadas en orden A, C, E, L, R.",
      "Reponlas bajo la palabra original (L A C R E), y lee horizontalmente."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Mensaje restaurado sin espacios ni relleno"
      ]
    },
    "solution": [
      "CONSERVACOPIAANTEELMARCODELESPEJO"
    ]
  },
  {
    "id": "01",
    "title": "Salón de los reflejos",
    "type": "Atbash e inversión",
    "intro": "19 de diciembre. Helena consultó una copia informal del reparto frente a un espejo del salón. La copia certificada demuestra que la heredera no ganaba nada retirando piezas antes de la auditoría; su beneficio dependía del procedimiento regular. Diana observa una inscripción escrita al revés sobre una etiqueta del marco, con un segundo artificio de ocultación.",
    "story": "19 de diciembre. Helena consultó una copia informal del reparto frente a un espejo del salón. La copia certificada demuestra que la heredera no ganaba nada retirando piezas antes de la auditoría; su beneficio dependía del procedimiento regular. Diana observa una inscripción escrita al revés sobre una etiqueta del marco, con un segundo artificio de ocultación.",
    "document": "INSCRIPCIÓN: LRIZWMVOZXOVWLRIZRWOVZXHFY\n\nNo es suficiente leerla de derecha a izquierda. La nota del escritorio describe una segunda transformación del alfabeto.",
    "prompt": "Deshaz ambas transformaciones; recupera la orden completa.",
    "answer": "CALENDARIO",
    "clue": "La heredera había solicitado un anticipo, pero la cláusula vigente no le permitía vender la colección. El reverso del espejo conserva la referencia de calendario: «1 de diciembre = lunes; usa este calendario ficticio, no el año real».",
    "hints": [
      "Primero invierte toda la cadena.",
      "El escritorio habla de letras que se miran en el otro extremo del alfabeto.",
      "A↔Z, B↔Y; tras invertir y sustituir obtendrás palabras en español."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Mensaje completo sin espacios"
      ]
    },
    "solution": [
      "BUSCAELDIARIODELCALENDARIO"
    ]
  },
  {
    "id": "26",
    "title": "Mesa del diario",
    "type": "Cálculo de calendario",
    "intro": "Diana encuentra el calendario de trabajo de Adrián, con las citas de sus últimas semanas marcadas mediante reglas en lugar de fechas. Las cinco citas señalan distintos momentos de la preparación de la auditoría. Entre anotaciones falsas también hay marcas legítimas de una agenda ficticia.",
    "story": "Diana encuentra el calendario de trabajo de Adrián, con las citas de sus últimas semanas marcadas mediante reglas en lugar de fechas. Las cinco citas señalan distintos momentos de la preparación de la auditoría. Entre anotaciones falsas también hay marcas legítimas de una agenda ficticia.",
    "document": "REGLAS DE CITAS\nI. Segundo lunes del mes.\nII. Miércoles inmediatamente posterior a I.\nIII. Segundo sábado del mes.\nIV. Jueves de la tercera semana (cada semana comienza lunes).\nV. Tercer domingo del mes.\n\nSELLOS DEL ALMANAQUE\n6 M · 8 L · 9 N · 10 A · 11 U · 12 S · 13 C · 14 G · 16 V · 17 P · 18 R · 19 T · 20 I · 21 E · 22 O · 24 D\nEl principio del mes está anotado en un documento anterior.",
    "prompt": "Calcula las fechas de las cinco citas. Lee los sellos en orden cronológico.",
    "answer": "LACRE",
    "clue": "El diario confirma que la auditoría estaba prevista antes de que los invitados recibieran la convocatoria. La cita del día 21 corresponde al tasador y no al médico. Nota para correspondencia: «una inicial por cada dirección de artículo: palabra, letra».",
    "hints": [
      "El calendario es ficticio y empieza el lunes primero.",
      "Los lunes son 1, 8, 15, 22 y 29.",
      "Localiza las cinco marcas concretas, no todos los días que cumplan parcialmente las reglas."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Fechas exactas en orden, separadas por espacios"
      ]
    },
    "solution": [
      "8 10 13 18 21"
    ]
  },
  {
    "id": "11",
    "title": "Gabinete de correspondencia",
    "type": "Extracción por correspondencia",
    "intro": "Del 16 al 20 de diciembre. Los borradores de cinco cartas de Adrián fueron guardados en un gabinete. Las fechas se preservan, pero las líneas aparecen mezcladas. Diana advierte una semejanza con la forma en que el testamento referenciaba palabras. La nota del calendario permite interpretar las abreviaturas del lacre.",
    "story": "Del 16 al 20 de diciembre. Los borradores de cinco cartas de Adrián fueron guardados en un gabinete. Las fechas se preservan, pero las líneas aparecen mezcladas. Diana advierte una semejanza con la forma en que el testamento referenciaba palabras. La nota del calendario permite interpretar las abreviaturas del lacre.",
    "document": "FRAGMENTOS (día, texto y marca)\n19 dic. · Ningún colaborador debe sustituir originales por calcas. [2:4]\n\n16 dic. · Las cuentas llevan una cifra retirada sin autorización. [6:8]\n\n20 dic. · El orden secreto guarda la fecha de cada recibo. [3:1]\n\n17 dic. · Al final de la tarde guardamos copia de los recibos. [5:1]\n\n18 dic. · La inspección requiere acceder al libro de referencia. [1:1]\n\nOrdena por fecha. Cada marca se aplica sobre las palabras del fragmento, excluyendo la fecha. No cuenta la puntuación.",
    "prompt": "Recupera las cinco letras; registra las palabras de donde las extrajiste.",
    "answer": "ATLAS",
    "clue": "Las cartas confirman que Adrián exigió conservar recibos originales. En la carta del día 20 añadió «en el atlas, las referencias son página y palabra; lee la primera letra de cada palabra».",
    "hints": [
      "La primera cifra de cada marca identifica una palabra.",
      "Una vez ordenadas, empieza por el fragmento del 16.",
      "La segunda cifra empieza a contar en 1 dentro de esa palabra."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Palabras fuente, en orden, separadas por espacios"
      ]
    },
    "solution": [
      "retirada tarde La colaborador secreto"
    ]
  },
  {
    "id": "05",
    "title": "Biblioteca de mapas",
    "type": "Cifrado de libro",
    "intro": "Adrián numeró páginas de un atlas doméstico, hoy separado de la colección. Diana localiza una tira de referencias sin palabras, pero conserva seis transcripciones y las hojas suplementarias. Solo quien recuperó la correspondencia sabe cómo obtener las letras de una referencia.",
    "story": "Adrián numeró páginas de un atlas doméstico, hoy separado de la colección. Diana localiza una tira de referencias sin palabras, pero conserva seis transcripciones y las hojas suplementarias. Solo quien recuperó la correspondencia sabe cómo obtener las letras de una referencia. Entre las guardas del atlas hay un dibujo de un pequeño dragón, una de esas curiosidades que Adrián guardaba sin intención de vender.",
    "document": "PÁGINA 1: En la sala de mapas cada visitante conserva una referencia precisa.\n\nPÁGINA 2: Las horas anotadas por el bibliotecario no acreditan ningún fallecimiento.\n\nPÁGINA 3: Cada original guarda las marcas del registro de adquisiciones.\n\nPÁGINA 4: Un acta notarial siempre distingue copia, firma y fecha.\n\nPÁGINA 5: Ninguna pieza desaparecida puede trasladarse antes de revisión.\n\nPÁGINA 6: El archivo central conserva notas de la restauración.\n\nPÁGINA 7: Zonas de depósito constan en el plano de la finca.\n\nTIRA DE REFERENCIAS: 2:6 · 2:3 · 2:1 · 2:3 · 2:9 · 7:1 · 5:6",
    "prompt": "Busca cada referencia y descifra la palabra de paso.",
    "answer": "BALANZA",
    "clue": "El atlas remite al libro de pesos de la colección. En el margen se lee «el peso correcto se expresa en unidades enteras; las cifras de inventario no son precios».",
    "hints": [
      "La carta del día 20 establece cómo leer las referencias.",
      "Cada número izquierdo indica una página, no un capítulo.",
      "Toma la primera letra de cada palabra encontrada."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Siete palabras fuente separadas por espacios"
      ]
    },
    "solution": [
      "bibliotecario anotadas Las anotadas ningún Zonas antes"
    ],
    "images": [
      {
        "src": "/chimuelo.webp",
        "caption": "Lámina del guardián de los libros, conservada en la biblioteca"
      }
    ]
  },
  {
    "id": "24",
    "title": "Laboratorio de pesas",
    "type": "Sistema de ecuaciones",
    "intro": "22 de diciembre. Victoria tasó varias piezas con una balanza que ya conocía el mayordomo. La fotografía del pesaje es anterior a la cena; por sí sola no indica culpabilidad. Diana encuentra cinco placas cuyo peso conjunto se conoce y una serie de igualdades originales.",
    "story": "22 de diciembre. Victoria tasó varias piezas con una balanza que ya conocía el mayordomo. La fotografía del pesaje es anterior a la cena; por sí sola no indica culpabilidad. Diana encuentra cinco placas cuyo peso conjunto se conoce y una serie de igualdades originales.",
    "document": "Placas A, B, C, D y E (pesos enteros positivos diferentes).\nA + C = 18\nB + E = 19\nC = B + 4\nD = A − 5\nA + B + C + D + E = 40\n\nSellos de las placas: A=L, B=E, C=A, D=T, E=R. Ordena las placas de menor a mayor peso.",
    "prompt": "Resuelve el sistema y ordena los sellos por peso.",
    "answer": "TELAR",
    "clue": "Las pesas demuestran que algunas piezas fueron sustituidas por réplicas más ligeras; el acta de Victoria solo registra la tasación original y no posteriores salidas. En la mesa queda una nota del telar: «oscuro = 1, claro = 0; cada grupo se lee con valores 16, 8, 4, 2, 1».",
    "hints": [
      "Las primeras dos ecuaciones suman cuatro de las cinco placas.",
      "Resta esa suma del total para hallar D; después resuelve A.",
      "Las cinco letras del sello se ordenan por el resultado, no por nombre."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Pesos de A B C D E, separados por espacios"
      ]
    },
    "solution": [
      "8 6 10 3 13"
    ]
  },
  {
    "id": "10",
    "title": "Sala de tapices",
    "type": "Patrón binario",
    "intro": "Una cinta de tejido antigua rodea los muestrarios de tapicería. Adrián usó una codificación de hilos claros y oscuros para distinguir los catálogos que debían revisarse. Diana reconoce una relación con las notas del laboratorio de pesas; la cifra que busca se esconde entre las puntadas.",
    "story": "Una cinta de tejido antigua rodea los muestrarios de tapicería. Adrián usó una codificación de hilos claros y oscuros para distinguir los catálogos que debían revisarse. Diana reconoce una relación con las notas del laboratorio de pesas; la cifra que busca se esconde entre las puntadas.",
    "document": "Cada grupo de cinco hilos representa una letra (A=1, …, Z=26). Usa la equivalencia de color registrada en otra habitación, suma los pesos correspondientes y traduce cada grupo. Los grupos se leen de arriba abajo.",
    "prompt": "Descodifica los ocho grupos de puntadas.",
    "answer": "CATALOGO",
    "clue": "El tejido es una referencia al catálogo de las piezas faltantes. Adrián escribió «solo autenticar los sellos con número de serie y control de reverso».",
    "hints": [
      "La balanza dejó una equivalencia entre hilo y bit.",
      "Cada grupo tiene cinco posiciones, de mayor a menor valor.",
      "Un grupo claro, claro, claro, oscuro, oscuro equivale a 3."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Ocho valores decimales separados por espacios"
      ],
      "binaryRows": [
        "00011",
        "00001",
        "10100",
        "00001",
        "01100",
        "01111",
        "00111",
        "01111"
      ]
    },
    "solution": [
      "3 1 20 1 12 15 7 15"
    ]
  },
  {
    "id": "16",
    "title": "Galería de tasaciones",
    "type": "Control de autenticidad",
    "intro": "23 de diciembre. La galería tiene las copias de los comprobantes de venta que Victoria nunca llegó a ejecutar. Ocho sellos son auténticos. Otros ocho fueron copiados de un catálogo posterior, en el que las piezas dejan de aparecer como propiedad de Adrián. La tasación de Victoria es compatible con el original, no con la copia alterada.",
    "story": "23 de diciembre. La galería tiene las copias de los comprobantes de venta que Victoria nunca llegó a ejecutar. Ocho sellos son auténticos. Otros ocho fueron copiados de un catálogo posterior, en el que las piezas dejan de aparecer como propiedad de Adrián. La tasación de Victoria es compatible con el original, no con la copia alterada.",
    "document": "SERIE | REVERSO | MARCA\n49 | 17 | E\n37 | 26 | R\n45 | 16 | E\n51 | 27 | O\n48 | 06 | R\n46 | 27 | N\n43 | 06 | I\n52 | 07 | S\n42 | 26 | J\n31 | 15 | J\n30 | 04 | R\n39 | 05 | O\n33 | 25 | E\n34 | 05 | A\n36 | 15 | L\n40 | 16 | D\n\nControl: multiplica el número de serie por siete, suma once y toma el residuo al dividir entre 31. Conserva los que coinciden y ordénalos por serie ascendente.",
    "prompt": "Autentica los sellos y lee sus marcas.",
    "answer": "RELOJERO",
    "clue": "Los sellos auténticos acreditan que las piezas pertenecían todavía a Adrián cuando se tasaron. El registro de acceso al gabinete está asociado con la llave 09. Una nota del taller dice «para sus engranajes, usa A=1 y descarta vueltas completas de 26».",
    "hints": [
      "Residuo es lo que sobra en una división entera.",
      "Para serie 30, (30×7+11) = 221; al dividir entre 31, el residuo es 4.",
      "Los auténticos deben ser exactamente ocho y su serie termina antes de la copia siguiente."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Ocho series auténticas en orden"
      ]
    },
    "solution": [
      "30 33 36 39 42 45 48 51"
    ]
  },
  {
    "id": "07",
    "title": "Taller de relojería",
    "type": "Aritmética modular",
    "intro": "27 de diciembre. La factura del relojero señala que dos relojes tenían registros independientes. El de bolsillo, utilizado en la habitación de Adrián, no ofrece una certificación médica: su mecanismo podía detenerse durante la manipulación. Diana encuentra ocho anotaciones de calibración con una convención recuperada en la galería.",
    "story": "27 de diciembre. La factura del relojero señala que dos relojes tenían registros independientes. El de bolsillo, utilizado en la habitación de Adrián, no ofrece una certificación médica: su mecanismo podía detenerse durante la manipulación. Diana encuentra ocho anotaciones de calibración con una convención recuperada en la galería.",
    "document": "ENGRANAJES\n1. 20 × 2 + 40\n2. 25 × 3 + 44\n3. 30 × 4 + 30\n4. 35 × 5 + 42\n5. 40 × 6 + 37\n6. 45 × 7 + 44\n7. 50 × 8 + 51\n8. 55 × 9 + 39\n\nTras calcular cada expresión, elimina ciclos completos de 26. El residuo 0 representa 26. Traduce los valores al alfabeto sin Ñ.",
    "prompt": "Calcula los ocho valores finales.",
    "answer": "BOTIQUIN",
    "clue": "El relojero conserva una factura del 27 y una anotación fechada el 28: la marca de la esfera no prueba el momento del fallecimiento.",
    "hints": [
      "Primero las multiplicaciones, después las sumas.",
      "La nota de tasaciones explica las vueltas completas.",
      "Un valor de 28 deja 2 y corresponde a B."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Ocho residuos separados por espacios"
      ]
    },
    "solution": [
      "2 15 20 9 17 21 9 14"
    ]
  },
  {
    "id": "23",
    "title": "Gabinete médico",
    "type": "Comparación forense",
    "intro": "28 de diciembre. Gabriel Moreau entrega su informe original: la causa del fallecimiento se investiga y la hora exacta queda indeterminada. Una segunda hoja asegura que todo ocurrió a las 23:28. El doctor niega haberla escrito. El sello original permaneció con la enfermera y la segunda versión no tiene autenticación. Diana debe comparar campos sin tomar ninguna afirmación sin respaldo como cierta.",
    "story": "28 de diciembre. Gabriel Moreau entrega su informe original: la causa del fallecimiento se investiga y la hora exacta queda indeterminada. Una segunda hoja asegura que todo ocurrió a las 23:28. El doctor niega haberla escrito. El sello original permaneció con la enfermera y la segunda versión no tiene autenticación. Diana debe comparar campos sin tomar ninguna afirmación sin respaldo como cierta.",
    "document": "CAMPO | ORIGINAL SELLADO | COPIA SIN SELLO | MARCA\nReferencia | M-17 | M-17 | P\nEstado de escena | Sin evaluación | Certeza horaria | A\nFecha | 28 dic. | 28 dic. | D\nHora de fallecimiento | Indeterminada | 23:28 | N\nVersión | 1 | 2 | I\nDoctor | G. Moreau | G. Moreau | C\nAutenticación | Firma manuscrita | Firma reproducida | L\nOrigen de hora | No consta | Esfera del reloj | L\nCustodia | Copia sellada | Hoja sin sello | O\nFolio de consulta | 03-R | 03-R | T\n\nConserva únicamente las marcas de los campos que cambiaron, en orden de lectura.",
    "prompt": "Señala todos los campos alterados y recupera su clave.",
    "answer": "ANILLO",
    "clue": "El informe original no certifica una hora. La revisión 2 porta una firma reproducida; el médico no la autorizó y la enfermera confirma la entrega sellada. El reverso del informe dice «alfabeto de cuadro: VARELA primero, sin repetir; I/J juntas».",
    "hints": [
      "No cambian todos los campos.",
      "Compara literalmente cada valor, incluida la autenticación.",
      "Hay seis diferencias, no seis personas implicadas."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Números de las filas alteradas, separados por espacios"
      ]
    },
    "solution": [
      "2 4 5 7 8 9"
    ]
  },
  {
    "id": "13",
    "title": "Vitrina del sello familiar",
    "type": "Polibio con alfabeto permutado",
    "intro": "24 de diciembre. El notario entregó a Adrián un anillo de sello familiar. Diana encuentra una inscripción de ocho parejas numéricas debajo de la base de la vitrina. Adrián usaba una tabla reservada del alfabeto, con un prefijo diferente del habitual. El anillo nunca salió de la colección antes del registro original.",
    "story": "24 de diciembre. El notario entregó a Adrián un anillo de sello familiar. Diana encuentra una inscripción de ocho parejas numéricas debajo de la base de la vitrina. Adrián usaba una tabla reservada del alfabeto, con un prefijo diferente del habitual. El anillo nunca salió de la colección antes del registro original.",
    "document": "CUADRO 5 × 5: escribe la palabra de clave sin letras repetidas; después completa alfabéticamente con las letras que falten (I y J comparten una posición). Cada pareja señala fila y columna empezando en 1.\n\nINSCRIPCIÓN: 21 32 45 12 22 41 13 12",
    "prompt": "Reconstruye el cuadro y recupera la palabra cifrada.",
    "answer": "BITACORA",
    "clue": "El sello de anillo original distingue las copias certificadas de las hojas impugnadas. En sus iniciales figura la referencia 09, el número de la llave de servicio.",
    "hints": [
      "El prefijo del alfabeto está anotado en el informe original.",
      "No repitas A al copiar VARELA; la primera fila queda V A R E L.",
      "Completa las 25 letras y lee cada pareja."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Alfabeto del cuadro sin espacios"
      ]
    },
    "solution": [
      "VARELBCDFGHIKMNOPQSTUWXYZ"
    ],
    "images": [
      {
        "src": "/evidencias/anillo.png",
        "caption": "Anillo de sello de la familia, referencia"
      }
    ]
  },
  {
    "id": "21",
    "title": "Sala del personal",
    "type": "Cronología lógica de testimonios",
    "intro": "Mateo entrega una bitácora de eventos de los días anteriores y de la noche del hallazgo. Su primera declaración omitía una llave porque temía que lo despidieran por no registrar la devolución. Diana sabe que el orden no puede inferirse de la numeración de los capítulos; tiene que cotejar fechas y relaciones.",
    "story": "Mateo entrega una bitácora de eventos de los días anteriores y de la noche del hallazgo. Su primera declaración omitía una llave porque temía que lo despidieran por no registrar la devolución. Diana sabe que el orden no puede inferirse de la numeración de los capítulos; tiene que cotejar fechas y relaciones.",
    "document": "El documento de Helena precede a la cancelación de Victoria. El registro ordinario llega inmediatamente después de la cancelación. El recibo de Isabela es posterior al registro de llaves y anterior al informe preliminar de salud. La reiteración de la solicitud de auditoría ocurre inmediatamente después del informe preliminar. El préstamo 09 sucede después de la reiteración y antes del hallazgo. La revisión sin sello se presenta después del hallazgo. Ningún evento es simultáneo. Ordena los nueve asientos y lee las marcas.",
    "prompt": "Reúne la secuencia completa sin confundir el registro ordinario con la llave de servicio.",
    "answer": "FOTOCOPIA",
    "clue": "El préstamo 09 a Tomás no tiene devolución registrada. Los registros independientes sitúan a Helena en recepción, a Victoria en galería, a Isabela en el invernadero, a Gabriel con la enfermera y a Mateo con dos empleados durante la franja relevante. Tomás no tiene confirmación independiente. Sello de la bitácora: «serie original W28; cotejo de imprenta = (serie × 3 + 2) mod 17».",
    "hints": [
      "Separa los tres eventos posteriores a la solicitud.",
      "Los tres primeros tienen una relación obligatoria de precedencia.",
      "La copia médica alterada no puede anteceder al hallazgo."
    ],
    "mechanic": {
      "kind": "order",
      "items": [
        {
          "label": "Se registra el hallazgo de Adrián",
          "tag": "I"
        },
        {
          "label": "Mateo recibe el registro ordinario de llaves",
          "tag": "T"
        },
        {
          "label": "Adrián reitera su solicitud de auditoría (27 dic.)",
          "tag": "O"
        },
        {
          "label": "Isabela deja el recibo de muestras",
          "tag": "O"
        },
        {
          "label": "Gabriel recibe su copia del informe preliminar de salud",
          "tag": "C"
        },
        {
          "label": "Victoria firma la cancelación de la tasación",
          "tag": "O"
        },
        {
          "label": "Préstamo de la llave 09 a Tomás",
          "tag": "P"
        },
        {
          "label": "Entrega de copia de la cláusula a Helena",
          "tag": "F"
        },
        {
          "label": "Aparece la revisión médica sin sello",
          "tag": "A"
        }
      ]
    },
    "solution": [
      7,
      5,
      1,
      3,
      4,
      2,
      6,
      0,
      8
    ],
    "images": [
      {
        "src": "/evidencias/llave.png",
        "caption": "Llave de servicio, referencia"
      }
    ]
  },
  {
    "id": "14",
    "title": "Cuarto de copias",
    "type": "Verificación de procedencia",
    "intro": "28 de diciembre, después del hallazgo. Una hoja alterada salió de la copiadora del estudio. Diana encuentra el registro de impresión, pero hay documentos de dos series diferentes y sellos correctos mezclados con sellos ilegítimos. La copia auténtica del registro de personal conserva la convención que permite restaurar las nueve marcas correctas.",
    "story": "28 de diciembre, después del hallazgo. Una hoja alterada salió de la copiadora del estudio. Diana encuentra el registro de impresión, pero hay documentos de dos series diferentes y sellos correctos mezclados con sellos ilegítimos. La copia auténtica del registro de personal conserva la convención que permite restaurar las nueve marcas correctas.",
    "document": "PROTOCOLO | CONTROL | MARCA\nW28/48 | 10 | D\nZ12/64 | 07 | S\nW28/40 | 03 | V\nW28/52 | 05 | C\nW28/41 | 07 | D\nW28/47 | 08 | L\nW28/45 | 02 | P\nZ12/61 | 15 | U\nW28/53 | 09 | A\nW28/55 | 15 | D\nW28/54 | 11 | T\nW28/46 | 04 | E\nW28/42 | 09 | E\nW28/43 | 13 | U\nW28/56 | 00 | O\nW28/44 | 15 | R\nW28/49 | 14 | I\nZ12/62 | 01 | D\nW28/57 | 04 | O\nW28/50 | 16 | I\nW28/51 | 03 | C\nZ12/63 | 04 | A\nZ12/60 | 12 | D\n\nFiltra por serie original y control auténtico según la bitácora. Ordena por número de serie.",
    "prompt": "Descarta las copias que no pertenecen a la serie original, comprueba los controles y recupera la clave.",
    "answer": "VEREDICTO",
    "clue": "La hoja de revisión falsa salió de la cola de impresión asignada al gabinete privado del secretario; un registro independiente confirma que Gabriel no solicitó ni autorizó la impresión. No es una segunda muerte ni un segundo asesino.",
    "hints": [
      "Hay dos filtros: una serie concreta y una comprobación aritmética.",
      "Una hoja Z12 puede tener control correcto y aun así ser irrelevante.",
      "Revisa la fórmula del sello de la bitácora, no la de la galería."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Nueve números de serie válidos, sin prefijo, en orden"
      ]
    },
    "solution": [
      "40 42 44 46 48 50 52 54 56"
    ]
  },
  {
    "id": "18",
    "title": "Sala de deliberación y reconstrucción",
    "type": "Reconstrucción cronológica",
    "intro": "Diana revisa la colección de hechos fechados. Algunos documentos describían hechos anteriores y otros posteriores; el orden de visita nunca fue el orden en que sucedieron. Ahora debe reconstruir la cadena documental que conecta el móvil, el acceso y el encubrimiento. El informe médico no confirmó la hora que figuraba en el reloj.",
    "story": "Diana revisa la colección de hechos fechados. Algunos documentos describían hechos anteriores y otros posteriores; el orden de visita nunca fue el orden en que sucedieron. Ahora debe reconstruir la cadena documental que conecta el móvil, el acceso y el encubrimiento. El informe médico no confirmó la hora que figuraba en el reloj.",
    "document": "Reordena hechos por sus fechas acreditadas en el archivo. La reconstrucción debe ir desde el primer interés patrimonial hasta la falsificación posterior al hallazgo. Consulta el diario y la evidencia de cada estancia. No utilices la hora de la esfera como prueba de fallecimiento.\n\nDistingue la auditoría preliminar del 23 de la reiteración administrativa del 27.",
    "prompt": "Reconstruye los ocho hitos en orden real.",
    "answer": "JUSTICIA",
    "clue": "La cronología reúne el móvil de la auditoría, el acceso documentado y la falsificación posterior. Las coartadas sólo son válidas cuando otra fuente las corrobora. Falta autenticar el anexo definitivo de las pruebas.",
    "hints": [
      "Consulta las fechas del salón de reflejos, orfebrería y almacén.",
      "La firma del testamento es posterior a la auditoría preliminar.",
      "La calibración es anterior al hallazgo; la impresión irregular es posterior."
    ],
    "mechanic": {
      "kind": "order",
      "items": [
        {
          "label": "Victoria realiza tasación de piezas",
          "tag": "U"
        },
        {
          "label": "El despacho queda bajo custodia con la llave 09 prestada",
          "tag": "C"
        },
        {
          "label": "El relojero registra la calibración de los relojes",
          "tag": "I"
        },
        {
          "label": "Auditoría preliminar detecta faltantes",
          "tag": "S"
        },
        {
          "label": "Adrián es hallado sin vida",
          "tag": "I"
        },
        {
          "label": "Una copia médica no autenticada aparece en el registro de impresión",
          "tag": "A"
        },
        {
          "label": "Helena solicita anticipo, sin autorización de venta",
          "tag": "J"
        },
        {
          "label": "Adrián firma su última voluntad y ordena revisión",
          "tag": "T"
        }
      ]
    },
    "solution": [
      6,
      0,
      3,
      7,
      2,
      1,
      4,
      5
    ]
  },
  {
    "id": "28",
    "title": "Anexo de justicia",
    "type": "Metacertijo de evidencias cruzadas",
    "intro": "Diana está a punto de reunir a los seis sospechosos. Antes de abrir el salón, debe acreditar que no se ha dejado llevar por una mentira secundaria ni por la aparente precisión de un reloj. Adrián había preparado un anexo con seis referencias, cada una verificable en un documento distinto. El anexo no nombra al culpable: únicamente obliga a sostener la hipótesis con hechos.",
    "story": "Diana está a punto de reunir a los seis sospechosos. Antes de abrir el salón, debe acreditar que no se ha dejado llevar por una mentira secundaria ni por la aparente precisión de un reloj. Adrián había preparado un anexo con seis referencias, cada una verificable en un documento distinto. El anexo no nombra al culpable: únicamente obliga a sostener la hipótesis con hechos.",
    "document": "ANEXO DEFINITIVO\nI. Número de la llave de servicio que no volvió.\nII. Identificador del informe médico auténtico (sin revisión).\nIII. Número del acta notarial que valida el testamento.\nIV. Suma monetaria de los excesos del inventario.\nV. Protocolo de impresión original.\nVI. Hora visible en la esfera, que no constituye hora de muerte.\n\nConviértelos en una contraseña numérica siguiendo esta regla: toma las cifras de cada referencia, elimina sus signos y letras, conserva en orden las de cada referencia. Une los seis grupos, sin espacios.",
    "prompt": "Recupera las seis referencias exactas y escribe la contraseña numérica del anexo.",
    "answer": "0917284147282328",
    "clue": "Anexo autenticado. El peritaje independiente determina que la muerte de Adrián fue un homicidio, no un accidente. Las cinco coartadas externas están confirmadas durante el intervalo relevante; la llave 09 era la única que permanecía fuera de custodia y su registro coincide con el despacho. El impreso falso no fue autorizado por el médico y salió del gabinete que administraba los comprobantes cuestionados. La reunión puede comenzar.",
    "hints": [
      "Revisa las pruebas de la bitácora, el gabinete médico, el testamento y la auditoría.",
      "Para la referencia M-17 conserva 17; para W28 conserva 28.",
      "La última clave tiene seis grupos: 2, 2, 3, 3, 2 y 4 cifras."
    ],
    "mechanic": {
      "kind": "fields",
      "labels": [
        "Llave",
        "Informe",
        "Acta notarial",
        "Exceso",
        "Protocolo",
        "Marca visible del reloj"
      ]
    },
    "solution": [
      "09",
      "M-17",
      "284",
      "147",
      "W28",
      "23:28"
    ]
  }
];
export const SUSPECTS=[
  {
    "name": "Helena Varela",
    "role": "La heredera",
    "relation": "Sobrina de Adrián",
    "motive": "El reparto estaba condicionado a una auditoría.",
    "statement": "Estuve en el salón esperando la lectura.",
    "alibi": "Recepción; pendiente de cotejo."
  },
  {
    "name": "Tomás Bell",
    "role": "El secretario",
    "relation": "Secretario personal",
    "motive": "Administraba los comprobantes de salida.",
    "statement": "Jugué ajedrez y devolví todas las llaves.",
    "alibi": "Gabinete; declaración propia."
  },
  {
    "name": "Gabriel Moreau",
    "role": "El médico",
    "relation": "Médico de la familia",
    "motive": "Su reputación dependía de sus informes.",
    "statement": "Mi informe original quedó sellado.",
    "alibi": "Con la enfermera; pendiente de cotejo."
  },
  {
    "name": "Isabela Cruz",
    "role": "La botánica",
    "relation": "Encargada de los jardines",
    "motive": "Adrián pensaba retirar especies del invernadero.",
    "statement": "Mis muestras constan en un recibo.",
    "alibi": "Invernadero; pendiente de cotejo."
  },
  {
    "name": "Victoria Salvatierra",
    "role": "La marchante",
    "relation": "Asesora de arte",
    "motive": "Una venta de piezas fue cancelada.",
    "statement": "Mi tasación no tuvo efecto.",
    "alibi": "Galería; pendiente de cotejo."
  },
  {
    "name": "Mateo Ríos",
    "role": "El mayordomo",
    "relation": "Mayordomo de la residencia",
    "motive": "Temía perder su empleo.",
    "statement": "Custodié las llaves principales.",
    "alibi": "Con empleados; pendiente de cotejo."
  }
];
export const FINAL_LETTER = 'Mi querida Diana:\n\nSi has llegado hasta aquí, has descubierto cada secreto que escondía esta historia.\n\nPero hay algo que quiero confesarte.\n\nEste misterio fue construido pensando en ti.\n\nCada carta, cada detalle y cada pequeño desafío fueron preparados para regalarte algo diferente.\n\nQuería que fueras protagonista de una historia que no olvidaras.\n\nPorque, entre todos los misterios que existen, hay uno que no necesito resolver: lo mucho que significas para mí.\n\nFeliz cumpleaños, mi amor.\n\nTe amo.';
export const DEFAULT_ALBUM = {photos:[] as {key:string;caption:string;message?:string}[],letters:[] as {title:string;text:string}[],music:[] as {title:string;url:string;key?:string}[],timeline:[] as {date:string;text:string}[],lastLetter:'Diana: gracias por protagonizar esta historia. Que nunca nos falten misterios que resolver, risas que compartir y recuerdos que escribir juntos.',finalLetter:FINAL_LETTER};

export const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/\s+/g,' ').toUpperCase();
const compact=(s:string)=>normalize(s).replace(/[^A-Z0-9]/g,'');
export function assertRoute(route:string[],puzzles:Puzzle[]){
 if(route.length!==28||new Set(route).size!==28||puzzles.length!==28||new Set(puzzles.map(p=>p.id)).size!==28||route.some(id=>!puzzles.find(p=>p.id===id)))throw Error('Deben existir los 28 capítulos una sola vez.');
 if(JSON.stringify(route)!==JSON.stringify(MASTER_ROUTE))throw Error('La ruta narrativa debe conservar su orden: las pistas dependen de él.');
 const answers=puzzles.map(p=>compact(p.answer));if(answers.some(a=>!a)||new Set(answers).size!==28)throw Error('Cada clave debe ser única.');
}
export function validatePuzzle(p:Puzzle,answer:string,interaction?:number[],mechanics:{values?:unknown}={}){
 if(typeof answer!=='string'||compact(answer)!==compact(p.answer))return false;
 const submitted=(p.mechanic.kind==='order'||p.mechanic.kind==='jigsaw')?interaction:mechanics.values;
 if(!Array.isArray(submitted)||submitted.length!==p.solution.length)return false;
 return p.solution.every((v,i)=>typeof v==='number'?submitted[i]===v:typeof submitted[i]==='string'&&compact(submitted[i])===compact(v));
}
export function publicPuzzle(p:Puzzle){const {answer,hints,solution,clue,sequence,...safe}=p;return safe;}
export function publicSuspects(solved:string[]){
 return SUSPECTS.map((s,i)=>({...s,...(solved.includes('21')?{alibi:['Confirmada por recepción.','Sin confirmación independiente.','Confirmada por enfermera.','Confirmada por registro del invernadero.','Confirmada por catálogo.','Confirmada por dos empleados.'][i]}:{} )}));
}
export const CULPRIT='Tomás Bell';
export function validAccusation(name:string){return normalize(name)==='TOMAS BELL';}
