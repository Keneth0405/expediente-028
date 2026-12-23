export const ROOMS=[
{id:'vestibulo',name:'Vestíbulo',description:'El retrato de Adrián vigila la entrada. Hay pequeños rastros donde menos los esperas.',image:0},
{id:'biblioteca',name:'Biblioteca',description:'Entre libros, polvo y papeles, algo parece haber quedado fuera de su sitio.',image:1},
{id:'gabinete',name:'Gabinete',description:'El escritorio y sus cajones conservan huellas de la investigación.',image:2},
{id:'galeria',name:'Galería',description:'Los marcos, vitrinas y relojes cuentan una historia diferente.',image:5},
{id:'jardin',name:'Invernadero',description:'La lluvia golpea los cristales. Examina los pétalos y los escondites del jardín.',image:3},
{id:'servicio',name:'Pasillo de servicio',description:'Una puerta discreta comunica las habitaciones. Escucha lo que dicen los registros.',image:4}
];
type Item={id:string;name:string;icon:string;detail:string;targets:string[];source:string};
type Spot=Item & {room:string;x:number;y:number;requires:string[];puzzle?:string};
export const OBJECTS:Item[]=[
{id:'ring',name:'Anillo de sello',icon:'◉',source:'01',detail:'Guarda la inscripción: la cruz del disco acompaña la A interior. El mecanismo del siguiente sobre puede alinearse con ella.',targets:['05']},
{id:'disc',name:'Disco de orientación',icon:'✥',source:'05',detail:'La dirección revelada señala el archivo del ala norte. Contrasta sus registros originales con las copias.',targets:['12']},
{id:'key',name:'Llave 09',icon:'⚿',source:'15',detail:'La llave de servicio no volvió al tablero. Permite abrir el pasillo contiguo al despacho; no demuestra por sí sola quién cometió el delito.',targets:['21','19']},
{id:'cross',name:'Cruz de plata',icon:'✚',source:'20',detail:'La cruz no aparece en el inventario sellado; la fotografía posterior sí la muestra. Conserva la diferencia.',targets:['02','19']},
{id:'dragon',name:'Página del dragón',icon:'♠',source:'11',detail:'La lámina custodia un lugar lleno de libros. Los símbolos pertenecen a una clave de archivo, no al dibujo del dragón.',targets:['16','09']},
{id:'inventory',name:'Inventario B-09',icon:'▤',source:'16',detail:'El inventario registra piezas desaparecidas antes del incidente. Distingue el motivo del acceso físico.',targets:['21','19']},
{id:'clock',name:'Registro del reloj',icon:'◷',source:'07',detail:'La esfera registra 23:28, pero la anotación advierte que no prueba la hora del fallecimiento.',targets:['17','14','19']},
{id:'report',name:'Folio médico original',icon:'▧',source:'17',detail:'M-17, revisión 1, tinta azul y hora indeterminada. Tenlo a mano cuando aparezcan otras versiones.',targets:['18','14','22']},
{id:'lily',name:'Ficha del lirio',icon:'❀',source:'06',detail:'Guarda las copias del registro de acceso y del informe original, dos documentos independientes.',targets:['19','22']}
];
export const SPOTS:Spot[]=[
{id:'frame',room:'vestibulo',x:46,y:23,requires:[],name:'Nota detrás del retrato',icon:'✉',source:'Vestíbulo',detail:'Adrián escribió: «Una mentira no siempre señala a un culpable. Compara las cosas que se pueden comprobar». Y tú, princesa, nunca dejes de confiar en tu curiosidad.',targets:['12','21']},
{id:'drawer',room:'vestibulo',x:90,y:43,requires:['01'],name:'Tarjeta bajo el reloj',icon:'♧',source:'Vestíbulo',detail:'Un sello lleva dos aros y una cruz. El anillo que encontraste tiene una inscripción que puede orientar el disco.',targets:['05']},
{id:'book',room:'biblioteca',x:27,y:32,requires:['04'],name:'Margen de un libro',icon:'▤',source:'Biblioteca',detail:'«No leas los adornos como letras. Mira lo que se señala con una estrella, una luna y un cuadrado; guarda su orden».',targets:['11']},
{id:'bookmark',room:'biblioteca',x:54,y:78,requires:['11'],name:'Marcapáginas secreto',icon:'☾',source:'Biblioteca',detail:'En el marcapáginas figura una clave: B · 0 · 9. Léela como referencia de archivo (B-09), no como apellido.',targets:['16']},
{id:'desk',room:'gabinete',x:78,y:83,requires:['15'],name:'Doble fondo del escritorio',icon:'⚿',source:'Gabinete',detail:'La nota del mayordomo dice que la llave prestada comunica el servicio con el despacho. Una puerta cerrada no demuestra que nadie tuviera acceso.',targets:['21','19']},
{id:'paper',room:'gabinete',x:56,y:70,requires:['17'],name:'Copia de verificación',icon:'▧',source:'Gabinete',detail:'«M-17 / R1 / AZUL. No autenticar una copia calcada. Comparar hora, revisión y rúbrica contra el original».',targets:['14','22']},
{id:'glass',room:'galeria',x:84,y:48,requires:['20'],name:'Etiqueta bajo la vitrina',icon:'✚',source:'Galería',detail:'La cruz fue colocada después del registro sellado. No confundas un objeto añadido con un motivo.',targets:['02','21']},
{id:'clockback',room:'galeria',x:44,y:30,requires:['02'],name:'Reverso del reloj',icon:'◷',source:'Galería',detail:'Una inscripción advierte que la hora de la esfera no certifica un acontecimiento. Busca los documentos que la sustentan.',targets:['07','17','14']},
{id:'petals',room:'jardin',x:46,y:82,requires:['14'],name:'Cuaderno de flores',icon:'❀',source:'Invernadero',detail:'Una ficha habla de seis marcas y dos estrellas. Mira las dos condiciones juntas, no solo el color de las flores.',targets:['06']},
{id:'flowerletter',room:'jardin',x:78,y:35,requires:[],name:'Una flor para Diana',icon:'♥',source:'Invernadero',detail:'Si alguna vez te pierdes buscando respuestas, tómate un momento. Te elegí a ti para esta historia porque me encanta cómo miras el mundo. Esta flor no resuelve el caso; es tuya.',targets:[]},
{id:'hook',room:'servicio',x:81,y:48,requires:['12'],name:'Gancho vacío',icon:'⚿',source:'Pasillo de servicio',detail:'El gancho 09 conserva una etiqueta de préstamo. Contrasta su devolución en la lista original.',targets:['15']},
{id:'seal',room:'servicio',x:43,y:91,requires:['18'],name:'Sobre bajo la puerta',icon:'✉',source:'Pasillo de servicio',detail:'Los documentos son más fiables que una declaración aislada. Reúne motivo, acceso, reloj e informe antes de cerrar el caso.',targets:['19','22']},
{id:'reverse',room:'biblioteca',puzzle:'01',x:50,y:50,requires:[],name:'Al reverso de la primera carta',icon:'♥',source:'Sobre 01',detail:'«Mi princesa, revisa los comienzos. A veces una historia entera se esconde donde empieza una frase».',targets:['01']},
{id:'wax',room:'biblioteca',puzzle:'11',x:50,y:50,requires:['08'],name:'Sello del dragón',icon:'♠',source:'Sobre 11',detail:'«Las marcas que rodean a la criatura conducen a palabras. El dibujo es un recuerdo de tu dragón favorito».',targets:['11']},
{id:'fold',room:'gabinete',puzzle:'14',x:50,y:50,requires:['17'],name:'Nota en el doblez',icon:'▧',source:'Sobre 14',detail:'«Tres campos cambiaron. No marques los que permanecieron iguales».',targets:['14']}
];
export function exploration(solved:string[],current:string|null,discovered:string[]){
 const available=(s:Spot)=>s.requires.every(r=>solved.includes(r))&&(!s.puzzle||current===s.puzzle||solved.includes(s.puzzle));
 return {rooms:ROOMS.map(r=>({...r,spots:SPOTS.filter(s=>s.room===r.id&&!s.puzzle).map(s=>({id:s.id,x:s.x,y:s.y,available:available(s),found:discovered.includes(s.id)}))})),documentSpots:SPOTS.filter(s=>s.puzzle&&available(s)).map(s=>({id:s.id,puzzle:s.puzzle,found:discovered.includes(s.id)})),inventory:[...OBJECTS.filter(o=>solved.includes(o.source)),...SPOTS.filter(s=>discovered.includes(s.id))].map(({id,name,icon,detail,targets,source})=>({id,name,icon,detail,targets,source}))};
}

// Only earlier rewards and currently reachable discoveries can be required.
export const REQUIRED_EVIDENCE:Record<string,string[]>={
 '05':['ring','drawer'],'12':['disc','frame'],'15':['hook'],'11':['book','wax'],
 '16':['dragon','bookmark'],'21':['key','inventory','desk'],'02':['cross','glass'],
 '07':['clockback'],'09':['dragon'],'17':['clock'],'18':['report'],
 '14':['report','clock','paper','fold'],'06':['petals'],'19':['key','cross','inventory','clock','lily','seal'],'22':['report','lily','seal']
};
export function evidenceRequirements(id:string,solved:string[],discovered:string[]){
 return (REQUIRED_EVIDENCE[id]??[]).map(key=>{
 const object=OBJECTS.find(x=>x.id===key),spot=SPOTS.find(x=>x.id===key);
 const item=(object??spot)!;
 return {id:key,name:item.name,icon:item.icon,source:item.source,found:object?solved.includes(object.source):discovered.includes(key),puzzle:spot?.puzzle,room:spot?.room};
 });
}
