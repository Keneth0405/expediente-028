export type PageKind='dedication'|'index'|'letter'|'stats'|'feature'|'photos'|'strip'|'reasons'|'flowers'|'scratch'|'wishes'|'dates'|'coupons'|'timeline'|'letters'|'openwhen'|'videos'|'gifts'|'capsule'|'cake'|'light'|'plans'|'end';
export type BookPage={id:string;kind:PageKind;title:string;section:string;start?:number;end?:number;letter?:'first'|'last'};
const photoTitles=['Risas y abrazos','Los pequeños detalles','Juntos, siempre','Cerca de ti','Besos que guardo','Nuestros días bonitos','Sol y colores','Recuerdos al aire libre','Pedacitos de nosotros'];
export function buildBookPages(counts:{photos:number;videos:number;letters:number;gifts:number}):BookPage[]{
 const p:BookPage[]=[
 {id:'dedication',kind:'dedication',title:'Un libro para ti',section:'Para Diana'},
 {id:'index',kind:'index',title:'Contenido',section:'Para Diana'},
 {id:'birthday',kind:'letter',title:'Feliz cumpleaños, mi amor',section:'Para Diana',letter:'first'},
 {id:'cake',kind:'cake',title:'Pide un deseo, princesa',section:'Para Diana'},
 {id:'stats',kind:'stats',title:'Todo lo que guardamos',section:'Para Diana'},
 {id:'feature',kind:'feature',title:'Mis instantes favoritos',section:'Nuestros recuerdos'},
 ];
 for(let i=0;i<counts.photos;i+=6)p.push({id:'photos-'+i,kind:'photos',title:photoTitles[i/6]??'Más momentos de nosotros',section:'Nuestros recuerdos',start:i,end:Math.min(i+6,counts.photos)});
 p.push(
 {id:'strip',kind:'strip',title:'Nuestra tira de fotos',section:'Nuestros recuerdos'},
 {id:'reasons',kind:'reasons',title:'Doce cosas que adoro de ti',section:'Pequeños detalles'},
 {id:'light',kind:'light',title:'Lo que ilumina mi corazón',section:'Pequeños detalles'},
 {id:'scratch',kind:'scratch',title:'Un mensaje bajo la luna',section:'Pequeños detalles'},
 {id:'flowers',kind:'flowers',title:'Mi ramo de deseos',section:'Pequeños detalles'},
 {id:'wishes',kind:'wishes',title:'Un cielo para tus sueños',section:'Pequeños detalles'},
 {id:'dates',kind:'dates',title:'Una cita por elegir',section:'Pequeños detalles'},
 {id:'coupons',kind:'coupons',title:'Vales para dos',section:'Pequeños detalles'},
 {id:'plans',kind:'plans',title:'Páginas que aún no escribimos',section:'Nuestra historia'},
 {id:'timeline',kind:'timeline',title:'Lo que hemos construido',section:'Nuestra historia'});
 for(let i=0;i<counts.letters;i+=6)p.push({id:'letters-'+i,kind:'letters',title:i?'Más cartas para ti':'Cartas que puedes abrir',section:'Palabras de amor',start:i,end:Math.min(i+6,counts.letters)});
 p.push({id:'openwhen',kind:'openwhen',title:'Para cuando lo necesites',section:'Palabras de amor'});
 for(let i=0;i<counts.videos;i+=5)p.push({id:'videos-'+i,kind:'videos',title:i?'Recuerdos en movimiento':'Nuestras pequeñas películas',section:'Nuestro cine',start:i,end:Math.min(i+5,counts.videos)});
 for(let i=0;i<counts.gifts;i+=4)p.push({id:'gifts-'+i,kind:'gifts',title:i?'Más detalles de amor':'Regalos de otros días',section:'Regalos que vuelven',start:i,end:Math.min(i+4,counts.gifts)});
 p.push({id:'capsule',kind:'capsule',title:'Para nuestro futuro',section:'Lo que nos espera'},{id:'last',kind:'letter',title:'Hasta la próxima página',section:'Lo que nos espera',letter:'last'},{id:'end',kind:'end',title:'Continuará…',section:'Lo que nos espera'});
 return p;
}
export function pageStart(target:number,wide:boolean,length:number){const i=Math.max(0,Math.min(length-1,Math.floor(target)));return wide?i-i%2:i;}
