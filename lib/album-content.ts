export type LoveNote={title:string;text:string};
export type BookSettings={
 title:string;subtitle:string;recipient:string;from:string;dedication:string;startDate:string;coverPhotoId:string;
 reasons:LoveNote[];wishes:LoveNote[];openWhen:LoveNote[];dates:LoveNote[];coupons:LoveNote[];
}
export const ALBUM_FINAL_LETTER='Mi princesa Diana:\n\nHoy quiero celebrar algo mucho más importante que una fecha: tu vida. Celebro a la persona que eres, tus sueños, tu manera de observar el mundo y todas esas pequeñas cosas que hacen que seas tú. Me emociona pensar que puedo acompañarte en un día tan especial y regalarte algo que puedas volver a abrir siempre que lo necesites.\n\nCada una de estas fotografías guarda un momento que agradezco haber vivido contigo. Algunas nacieron entre risas, otras entre abrazos, otras simplemente mientras disfrutábamos de estar juntos. No necesitamos que cada día sea extraordinario para que nuestra historia sea hermosa. Hay felicidad en los detalles pequeños: en una conversación, en una mirada y en el tiempo que elegimos compartir.\n\nMe encanta sorprenderte con cartas, flores y pequeños regalos. Quiero que este álbum sea un lugar para todos esos recuerdos y también para lo que aún no ha sucedido. Ojalá sigamos celebrando tus logros, acompañándonos en los días difíciles, descubriendo nuevos rincones y aprendiendo a querernos mejor.\n\nEn este nuevo año de tu vida deseo que te sientas libre de perseguir lo que más amas, que encuentres tranquilidad cuando la necesites, que tengas motivos para sentirte orgullosa de ti y que nunca olvides lo valiosa que eres. No quiero que este regalo te diga que tienes que ser perfecta: quiero que te recuerde que mereces cariño siendo exactamente quien eres.\n\nFeliz cumpleaños, mi bella princesa. Gracias por compartir conmigo tantas páginas de tu vida. Te amo, Diana.\n\nCon todo mi amor, Keneth.';
export const ALBUM_LAST_LETTER='Mi Diana:\n\nAunque estas páginas tengan una última hoja, lo más bonito de nuestra historia es que todavía quedan muchísimas por escribir. Me gusta imaginar todas las fotos que aún no hemos tomado, las canciones que escucharemos, las risas que todavía no conocemos y las conversaciones que nos esperan.\n\nSi algún día necesitas volver a un instante feliz, este libro estará aquí. Abre una carta, mira nuestras fotos o lee una de las razones que me hacen agradecer tenerte en mi vida. No tienes que esperar una fecha especial para recordarte lo querida que eres.\n\nDeseo que este cumpleaños sea el comienzo de un año lleno de sueños, tranquilidad y alegría. Gracias por ser mi princesa, mi compañera y una persona que admiro. Te quiero en los días de sol y en los días de lluvia, en las grandes celebraciones y en las pequeñas conversaciones.\n\nQue siempre nos sobren ganas de seguir construyendo recuerdos, y que nunca nos falte el cariño para cuidar lo que somos. Feliz cumpleaños, mi amor.\n\nSiempre tuyo, Keneth.';
export const ALBUM_BIRTHDAY_LETTERS:LoveNote[]=[
 {title:'Hoy celebro tu vida',text:'Diana, deseo que este día te abrace con la misma ternura con la que quiero abrazarte yo. Que recibas cariño, que te rías hasta que te duelan las mejillas y que puedas mirar todo lo que has logrado con orgullo. Es un privilegio poder celebrar tu existencia. Feliz cumpleaños, mi princesa.'},
 {title:'La suerte de coincidir',text:'Me gusta pensar que, entre tantas personas, tuvimos la suerte de conocernos. No necesito que todos nuestros momentos sean perfectos. Me basta con que sean nuestros, con que encontremos tiempo para escucharnos y con que podamos seguir descubriendo las cosas que nos hacen felices.'},
 {title:'Nuestros pequeños universos',text:'Cada carta, flor, foto y regalo representa una manera distinta de decirte algo muy sencillo: me importas. Gracias por darle significado a los detalles. Me ilusiona pensar en todas las cosas bonitas que todavía nos faltan por vivir.'},
 {title:'Mi lugar seguro',text:'Quiero que puedas encontrar conmigo un espacio para ser tú, sin tener que fingir que todo va bien. Cuando necesites hablar, reír, descansar o simplemente estar en silencio, deseo acompañarte con paciencia. Gracias por los momentos en que nos hacemos sentir en casa.'},
 {title:'Para todos tus sueños',text:'Admiro tu creatividad y la manera en que persigues tus metas. En este año nuevo para ti, deseo que encuentres oportunidades que te emocionen y motivos para celebrar cada pequeño avance. Quiero verte crecer a tu propio ritmo, con libertad y confianza.'},
 {title:'Muchas páginas más',text:'Hoy te regalo un pedacito de nuestra historia, pero lo que más me emociona es todo lo que aún no hemos vivido. Ojalá sigamos encontrando nuevas razones para reír, nuevos lugares que fotografiar y nuevas maneras de cuidarnos. Te amo, Diana. Siempre tuyo, Keneth.'}
];
export const DEFAULT_BOOK:BookSettings={
 title:'En todas mis páginas',subtitle:'Un libro de recuerdos, escrito con amor.',recipient:'Diana',from:'Keneth',dedication:'Para mi princesa. Para tus días felices, para tus días tranquilos y para todos aquellos momentos en los que quieras recordar cuánto te amo.',startDate:'',coverPhotoId:'',
 reasons:[
 {title:'Tu sonrisa',text:'Porque hay sonrisas tuyas que me alegran el día sin que tengas que decir una sola palabra.'},
 {title:'Tu creatividad',text:'Admiro cómo conviertes una idea pequeña en algo que tiene tu propia personalidad.'},
 {title:'Tus ocurrencias',text:'Me encanta que siempre podamos encontrar una razón para reír juntos.'},
 {title:'Tu curiosidad',text:'Porque tienes una forma única de observar las cosas y descubrir detalles que otros no ven.'},
 {title:'Tu ternura',text:'Me gustan esos pequeños gestos de cariño que hacen que un momento cotidiano sea especial.'},
 {title:'Tu fortaleza',text:'Admiro que sigas adelante, incluso cuando las cosas no salen de la manera que esperabas.'},
 {title:'Tu forma de soñar',text:'Me emociona verte hablar de aquello que te inspira, de tus ideas y de lo que quieres construir.'},
 {title:'Tu autenticidad',text:'Me encanta conocerte tal y como eres, no como una versión perfecta de ti.'},
 {title:'Nuestra complicidad',text:'Por todas las miradas y risas que no necesitan una explicación.'},
 {title:'Tus detalles',text:'Porque haces que el cariño se sienta también en las cosas pequeñas.'},
 {title:'Tus abrazos',text:'Porque a tu lado el tiempo parece pasar un poquito más despacio.'},
 {title:'Simplemente tú',text:'No necesitas hacer nada extraordinario para merecer amor. Eres Diana, y eso ya es precioso.'}
 ],
 wishes:[
 {title:'Que florezcan tus sueños',text:'Que cada proyecto que emprendas te acerque a una vida que te haga ilusión vivir.'},
 {title:'Que encuentres calma',text:'Que tengas días para respirar, cuidarte y descansar sin culpa.'},
 {title:'Que nunca falten risas',text:'Que la alegría te encuentre también en los detalles más sencillos.'},
 {title:'Que brilles a tu manera',text:'Que nunca sientas que debes compararte para reconocer lo especial que eres.'},
 {title:'Que te rodee el cariño',text:'Que siempre encuentres personas que sepan escucharte, respetarte y celebrarte.'},
 {title:'Que vivas aventuras',text:'Que conozcas lugares, historias y momentos que después quieras recordar con una sonrisa.'}
 ],
 openWhen:[
 {title:'Cuando tengas un día difícil',text:'No tienes que resolverlo todo hoy, mi princesa. Pausa, respira y date el tiempo que necesites. Un día difícil no define tu vida ni tu valor. Aquí tienes un abrazo guardado para ti.'},
 {title:'Cuando extrañes un abrazo',text:'Cierra los ojos un momento. Imagíname acercándome y abrazándote despacio, sin apuro. Ojalá estas palabras puedan hacerte sentir un poquito acompañada.'},
 {title:'Cuando dudes de ti',text:'Mira todo lo que has aprendido y las cosas que has superado. Estoy orgulloso de que seas capaz de intentar una vez más. No olvides que tu valor existe incluso cuando no consigues todo lo que esperabas.'},
 {title:'Cuando estés muy feliz',text:'¡Celebra, princesa! Guarda este instante en tu corazón. Me encantaría compartir tu alegría y escucharte contarme cada detalle de aquello que te hizo sonreír.'},
 {title:'Cuando quieras recordar lo nuestro',text:'Abre alguna foto de este libro. Aquí están pequeños fragmentos de una historia que me encanta compartir contigo. Todo lo que hemos vivido merece un lugar.'},
 {title:'Cuando empieces una nueva etapa',text:'Que tus decisiones te acerquen a lo que deseas. Confía en tu capacidad de aprender, pedir ayuda y empezar de nuevo. Estoy feliz de verte crecer.'}
 ],
 dates:[
 {title:'Noche de pelis',text:'Elijamos una película, algo rico para comer y un lugar cómodo. Tú eliges la peli.'},
 {title:'Un paseo sin prisa',text:'Caminemos juntos y hagamos fotos de las pequeñas cosas que nos llamen la atención.'},
 {title:'Cita creativa',text:'Pintemos, dibujemos o hagamos algo con nuestras manos, aunque no quede perfecto.'},
 {title:'Picnic de nosotros',text:'Algo delicioso, un lugar bonito y tiempo para contarnos lo que nos ha pasado.'},
 {title:'Café y conversaciones',text:'Un rato para hablar de nuestros planes, nuestras ideas y las cosas que nos alegran.'},
 {title:'Un día de recuerdos',text:'Miremos fotos antiguas, volvamos a abrir nuestras cartas y hagamos otra foto para el álbum.'}
 ],
 coupons:[
 {title:'Un abrazo largo',text:'Para un abrazo que dure lo que necesites.'},
 {title:'Tú eliges la película',text:'Una noche de cine con tu película favorita.'},
 {title:'Cita sorpresa',text:'Un plan bonito que prepararemos para disfrutar juntos.'},
 {title:'Una flor inesperada',text:'Un pequeño detalle para recordarte cuánto te quiero.'},
 {title:'Una tarde sin prisa',text:'Tiempo para disfrutar juntos y olvidarnos un ratito del reloj.'},
 {title:'Mil palabras bonitas',text:'Una carta nueva, hecha especialmente para ti.'}
 ]
};
export const ALBUM_PHOTO_MESSAGES=[
'Un abrazo, una sonrisa y un pedacito de nuestra historia.','Qué bonito es poder mirar hacia atrás y vernos juntos.','Me encantan las fotos que no necesitan una gran explicación.','Una mirada puede guardar más cariño que mil palabras.','No importa de qué lado quede el mundo, me gusta estar a tu lado.','Me gusta que podamos hacer tonterías y convertirlas en recuerdos.','Cada pequeño abrazo tiene un lugar especial en mi corazón.','Me gusta cómo un gesto pequeño se convierte en algo inolvidable.','Entre conversaciones y momentos sencillos, vamos escribiendo algo hermoso.','Manos que crean juntas: una de mis formas favoritas de coleccionar recuerdos.','Guardaría este instante en una carta, para volver a abrirla contigo.','Hay besos que hacen que el tiempo parezca detenerse.','Mi princesa, esta foto es otra razón para sonreír.','Los momentos tranquilos también cuentan una historia preciosa.','Me gusta vernos así: simplemente nosotros.','Lo bonito de compartir un día es que hasta lo cotidiano se vuelve especial.','Me encanta tu forma de hacerme reír.','Un abrazo tuyo hace que cualquier foto tenga sentido.','Gracias por cada momento en que me permites acompañarte.','Cada pequeño beso es una palabra que no necesita escribirse.','Qué bonito es descansar cerquita de ti.','Hay momentos sencillos que quisiera guardar para siempre.','La tranquilidad de estar juntos también es una manera de amar.','Esta foto me recuerda que la felicidad a veces llega en silencio.','Gracias por los instantes en los que solo necesitamos estar.','Que nunca nos falte tiempo para acurrucarnos y descansar.','Me gustaría poder volver a este instante con solo cerrar los ojos.','Una página más de nosotros, una razón más para agradecer.','Me encanta cuando estamos tan cerca que sobran las palabras.','Tu sonrisa merece un lugar en todas mis páginas.','Un besito, una mirada y mucho cariño.','Ojalá sigamos tomando fotos de nuestros momentos más sencillos.','Lo más bonito de esta imagen es compartir el momento contigo.','Hay recuerdos que se sienten como volver a casa.','Entre colores, flores y cariño, siempre encuentro una razón para sonreír.','Quiero seguir compartiendo tardes bonitas contigo.','Los pequeños viajes y paseos dejan huellas enormes en el corazón.','Cada momento a tu lado tiene su propio color.','Me encanta guardar los días de sol que compartimos.','Mi princesa, gracias por llenar estas páginas de alegría.','Las fotos son nuestra forma de decirle al tiempo que espere un poquito.','Ojalá nos falten muchos horizontes por conocer juntos.','Un recuerdo frente al cielo, y una historia que aún tiene tanto por vivir.','Me encanta pensar en todas las aventuras que todavía nos esperan.','Las flores se ven aún más bonitas cuando las comparto contigo.','Hay besos que se sienten como un regalo.','Gracias por hacer especial un día cualquiera.','En cualquier lugar, un abrazo tuyo es mi rincón favorito.','Me gusta mirarnos y recordar todo lo que hemos construido.','Qué suerte tener tantos fragmentos de nosotros para guardar.','Me gusta cómo hasta los instantes más cotidianos merecen una fotografía.','Aquí hay algo que no cabe en una foto: todo el cariño que siento por ti.','Que sigan existiendo días tan bonitos que queramos fotografiarlos.','Y esta no será nuestra última fotografía. Quedan muchas páginas por escribir.'
];
