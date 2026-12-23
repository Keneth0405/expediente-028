export const BIRTHDAY_LETTERS=[
 {title:'Feliz cumpleaños, mi princesa',text:'Diana, hoy no quiero que el reloj sea una prueba ni que una carta esconda una respuesta. Hoy quiero que cada minuto te recuerde lo importante que eres para mí. Deseo que este cumpleaños esté lleno de momentos que te hagan reír, de abrazos que te hagan sentir en casa y de sueños que se vuelvan realidad. Gracias por existir, por tu forma de ver las cosas y por dejarme compartir este pedacito de la vida contigo. Te mereces un mundo de cosas bonitas. Feliz cumpleaños, mi amor.'},
 {title:'Para la detective de mi corazón',text:'Me encanta imaginarte mirando cada esquina de esta mansión, desconfiando de todos y celebrando cuando una pista por fin encaja. Quise construir algo que no pudieras descubrir de un solo vistazo, porque sé cuánto disfrutas los misterios. Pero el secreto que más quería dejarte no necesita acertijos: me haces feliz, y me encanta aprender a quererte un poquito mejor cada día.'},
 {title:'Nuestros pequeños universos',text:'De todos los regalos que puedo preparar, mis favoritos son los que hablan de nosotros. Una flor, una página, una foto, una carta que puedes volver a leer. No tienen que ser perfectos para importar. Quiero que al abrir este álbum recuerdes que lo que hemos construido vive también en esos detalles pequeñitos. Y que aún tenemos muchísimas páginas por escribir.'},
 {title:'Cuando necesites un abrazo',text:'Guarda esta carta para cualquier día en el que el mundo vaya demasiado rápido. Respira, mi princesa. No necesitas demostrarle nada a nadie para merecer cariño. Estoy orgulloso de ti, de lo que sueñas y de la manera en que sigues intentando. Si pudiera convertir estas palabras en algo tangible, serían un abrazo largo que te recordara que nunca tienes que cargar con todo sola.'},
 {title:'Todos los días que vienen',text:'Mi deseo para este nuevo año de tu vida es verte crecer, descubrir cosas que te emocionen y perseguir tus sueños a tu propio ritmo. Quiero que sigamos encontrando razones para reír, que haya más películas, más flores, más cartas y más recuerdos que algún día volvamos a mirar juntos. No sé qué aventuras nos esperan, pero me emociona pensar en todas las que todavía no hemos vivido.'},
 {title:'Un último secreto',text:'Entre veintidós expedientes, seis sospechosos y todos esos escondites, había algo que no estaba dispuesto a dejar en duda. Elegirte para esta historia fue la parte más sencilla. Quise regalarte una aventura, pero también un lugar al que puedas regresar cuando quieras recordar lo especial que eres para mí. Espero que esta sorpresa te haga sonreír. Te quiero, Diana. Siempre tuyo, Keneth.'}
];
const MESSAGES=[
 'Si pudiera guardar un instante en una carta, guardaría este contigo.',
 'Lo bonito de nuestros recuerdos es que siempre encuentran cómo hacerme sonreír.',
 'Mi lugar favorito no es un lugar: es estar contigo.',
 'Una pequeña prueba de que vale la pena coleccionar momentos.',
 'Gracias por ser la parte más bonita de tantas de mis historias.',
 'Que nunca perdamos las ganas de crear recuerdos juntos.',
 'Hay fotografías que se sienten como un abrazo.',
 'Entre todos los misterios, tú eres mi certeza más bonita.',
 'Esta página de nuestra historia merece un corazón.',
 'Ojalá la vida nos regale muchísimos instantes más para guardar.',
 'Me encanta poder mirar atrás y encontrar pedacitos de nosotros.',
 'Si la felicidad tuviera un álbum, tú estarías en cada página.',
 'No importa cuántas fotos tengamos: siempre quiero una más contigo.',
 'Los detalles pequeños también escriben historias enormes.',
 'Una razón más para sonreír cuando piense en nosotros.',
 'Gracias por darle un significado especial a los momentos cotidianos.',
 'Nuestro tiempo juntos es un regalo que nunca quiero dar por sentado.',
 'No hay una sola manera de decir te quiero; esta es una de las mías.'
];
export function birthdayMessage(i:number){return MESSAGES[i%MESSAGES.length];}
