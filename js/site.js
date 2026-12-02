const VERSION=27;
const T={
 en:{nav_panels:'Exhibition',nav_exh:'Concept',nav_proc:'Process',nav_about:'Authors',read_full:'Read the full text',sub:'Optical and Postoptical Explorations across the Andes and the Appalachians',when:'Exhibited December 1 to 3, 2026',where:'Cyma Rubin Visualization Gallery, D. H. Hill Jr. Library, NC State University',enter:'Explore the exhibition',
 h_exh:'Concept',lead:'Inter-paisajes is a wraparound installation that brings the landscapes and native plants of the Andes and the Appalachians into view together.',
 p1:'The Cyma Rubin Visualization Gallery is a circular room with no windows, wrapped in a curved screen. As you walk the ring, a photograph of one range continues into the profile of the other, and a landscape slowly becomes the pattern of a plant.',
 p2:'Each panel closes in a circle. Four real photographs, taken in the field and under the microscope, anchor the panel, and the images between them carry the eye from one to the next. The question we asked is simple: what do lenses, microscopes, and digital processing do to what we see?',
 f_when:'When',f_where:'Where',f_who:'Authors',f_when_v:'Tuesday, December 1 to Thursday, December 3, 2026',f_where_v:'Cyma Rubin Visualization Gallery, D. H. Hill Jr. Library, NC State University',f_who_v:'Andrés Téllez and Sandra Suárez-Quintero',
 h_pan:'The panels',pan_intro:'Thirty-eight panels, in the order they were shown in the gallery. Each strip closes in a circle: the fourth photograph returns to the first. Select a panel to see its photographs.',
 panel:'Panel',all:'All panels',back:'Back to panels',prev:'Previous',next:'Next',hint:'Scroll sideways to follow the full panel.',ov_hint:'Select the panel to see it at full size.',view_full:'View the full panel',v_hint:'Scroll or drag sideways. The panel loops, as it did around the room.',close:'Close',legend:'The four outlined, numbered frames are photographs. The frames between them were generated with AI.',framedef:'Landscape: a wide view of terrain. Plant: a whole plant, tree or branch. Macro: a close-up photograph. Micro: an image made with an optical or electron microscope.',src:'Source photographs',colors:'Colors',elems:'Design elements',scheme:'Color scheme',
 foot:'Inter-paisajes | Inter-landscapes · NC State University',
 Andes:'Andes',Appalachia:'Appalachians',paisaje:'Landscape',planta:'Plant',macro:'Macro',micro:'Micro',
 'línea':'Line','patrón':'Pattern','forma':'Shape','punto':'Point','textura':'Texture','plano':'Plane','análogo':'Analogous','complementario':'Complementary','monocromático':'Monochromatic','policromo':'Polychromatic'},
 es:{nav_panels:'Exposición',nav_exh:'Concepto',nav_proc:'Proceso',nav_about:'Autores',read_full:'Leer el texto completo',sub:'Exploraciones ópticas y postópticas entre los Andes y los Apalaches',when:'Exhibida del 1 al 3 de diciembre de 2026',where:'Cyma Rubin Visualization Gallery, Biblioteca D. H. Hill Jr., NC State University',enter:'Explorar la exposición',
 h_exh:'Concepto',lead:'Inter-paisajes es una instalación envolvente que reúne a la vista los paisajes y las plantas nativas de los Andes y de los Apalaches.',
 p1:'La Cyma Rubin Visualization Gallery es una sala circular, sin ventanas, rodeada por una pantalla curva. Al recorrer el anillo, la fotografía de una cordillera continúa en el perfil de la otra, y un paisaje se convierte poco a poco en el patrón de una planta.',
 p2:'Cada panel se cierra en círculo. Cuatro fotografías reales, tomadas en campo y bajo el microscopio, anclan el panel, y las imágenes intermedias conducen la mirada de una a la siguiente. La pregunta que nos hicimos es simple: ¿qué hacen los lentes, los microscopios y el procesamiento digital con lo que vemos?',
 f_when:'Cuándo',f_where:'Dónde',f_who:'Autores',f_when_v:'Del martes 1 al jueves 3 de diciembre de 2026',f_where_v:'Cyma Rubin Visualization Gallery, Biblioteca D. H. Hill Jr., NC State University',f_who_v:'Andrés Téllez y Sandra Suárez-Quintero',
 h_pan:'Los paneles',pan_intro:'Treinta y ocho paneles, en el orden en que se proyectaron en la galería. Cada franja se cierra en círculo: la cuarta fotografía regresa a la primera. Elige un panel para ver sus fotografías.',
 panel:'Panel',all:'Todos los paneles',back:'Volver a los paneles',prev:'Anterior',next:'Siguiente',hint:'Desplázate hacia los lados para recorrer el panel completo.',ov_hint:'Selecciona el panel para verlo en tamaño completo.',view_full:'Ver el panel completo',v_hint:'Desplázate o arrastra hacia los lados. El panel da la vuelta, como en la sala.',close:'Cerrar',legend:'Los cuatro cuadros resaltados y numerados son fotografías. Los cuadros entre ellos se generaron con IA.',framedef:'Paisaje: una vista amplia del terreno. Planta: una planta entera, un árbol o una rama. Macro: una fotografía de primer plano. Micro: una imagen hecha con un microscopio óptico o electrónico.',src:'Fotografías de origen',colors:'Colores',elems:'Elementos de diseño',scheme:'Esquema de color',
 foot:'Inter-paisajes | Inter-landscapes · NC State University',
 Andes:'Andes',Appalachia:'Apalaches',paisaje:'Paisaje',planta:'Planta',macro:'Macro',micro:'Micro',
 'línea':'Línea','patrón':'Patrón','forma':'Forma','punto':'Punto','textura':'Textura','plano':'Plano','análogo':'Análogo','complementario':'Complementario','monocromático':'Monocromático','policromo':'Policromo'}};
let lang=(()=>{try{return localStorage.getItem('ip_lang')}catch(e){return null}})()||'en';
const t=k=>(T[lang][k]||k);
const BR={en:['Inter-landscapes','Inter-paisajes'],es:['Inter-paisajes','Inter-landscapes']};
const brand=()=>BR[lang][0];
function chrome(){const h=document.getElementById('hdr');if(h)h.innerHTML=`<a class="mark" href="index.html">${brand()}</a><nav><a href="exhibition.html" data-i="nav_panels"></a><a href="process.html" data-i="nav_proc"></a><a href="concept.html" data-i="nav_exh"></a><a href="about.html" data-i="nav_about"></a><span class="lang"><button data-l="en">EN</button><button data-l="es">ES</button></span></nav>`;const f=document.getElementById('ftr');if(f)f.innerHTML=`${BR[lang][0]} | ${BR[lang][1]} · NC State University · ${lang==='es'?'Versión':'Version'} ${VERSION}`;}
function apply(){chrome();document.documentElement.lang=lang;document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
 if(window.render)window.render();}
function setLang(l){lang=l;try{localStorage.setItem('ip_lang',l)}catch(e){}apply();}
document.addEventListener('click',e=>{const b=e.target.closest('.lang button');if(b)setLang(b.dataset.l)});
async function load(){return (await fetch('data/panels.json')).json()}
const name=p=>lang==='es'?p.es:p.en;
const pad=n=>String(n).padStart(2,'0');
const subj=a=>(lang==='es'?(a.subject_es||a.subject):a.subject)||'';
const hd=p=>p.strip.replace('assets/strips/','assets/strips-hd/');
function ov(p,rows){const per=32/rows;let h='';for(let k=0;k<rows;k++){let m='';[0,8,16,24].forEach((f,j)=>{if(f>=k*per&&f<(k+1)*per)m+=`<span class="pa" style="left:${(f-k*per)/per*100}%;width:${100/per}%"><span class="nb">${j+1}</span></span>`;});
 h+=`<div class="ovr" style="background-image:url(${p.strip});background-size:${rows*100}% 100%;background-position:${rows>1?k/(rows-1)*100:0}% 0;aspect-ratio:${4096/rows}/288">${m}</div>`;}
 return `<div class="ov">${h}</div>`;}
