import './parallax.js';
import { extraCatalog } from './extra-locales.js';
// CHAYAI locale catalog; Kichwa is an editorial draft, not community certified.
const catalog = {
  "skip": {
    "es": "Saltar al contenido",
    "en": "Skip to content",
    "qvi": "Killkaman riy"
  },
  "brandLabel": {
    "es": "CHAYAI, inicio",
    "en": "CHAYAI, home",
    "qvi": "CHAYAI, kallariy"
  },
  "navLabel": {
    "es": "Navegación principal",
    "en": "Main navigation",
    "qvi": "Ñawpa ñan"
  },
  "navEssence": {
    "es": "Esencia",
    "en": "Our essence",
    "qvi": "Ñukanchik kawsay"
  },
  "navVision": {
    "es": "La visión",
    "en": "Our vision",
    "qvi": "Ñukanchik yuyay"
  },
  "navProject": {
    "es": "El proyecto",
    "en": "The project",
    "qvi": "Llamkay"
  },
  "socialLabel": {
    "es": "CHAYAI en Instagram (nueva pestaña)",
    "en": "CHAYAI on Instagram (opens in a new tab)",
    "qvi": "Instagram-pi CHAYAI (mushuk pankapi)"
  },
  "status": {
    "es": "Proyecto en construcción",
    "en": "Project under construction",
    "qvi": "Llamkayka rurakun."
  },
  "heroTitle": {
    "es": "El arte\nde llegar.",
    "en": "The art\nof arriving.",
    "qvi": "Chayana,\nsumakmi."
  },
  "heroDescription": {
    "es": "El agua encuentra su camino. La naturaleza marca el ritmo. Aquí comienza la historia de CHAYAI.",
    "en": "Water finds its way. Nature sets the pace. Here, the story of CHAYAI begins.",
    "qvi": "Yaku ñanta maskan. Allpawan kawsanchik. Kaypimi CHAYAI-pa kawsay kallarikin."
  },
  "heroButton": {
    "es": "Descubrir CHAYAI",
    "en": "Discover CHAYAI",
    "qvi": "CHAYAI-ta riksiy"
  },
  "heroCaption": {
    "es": "Un lugar al que llegar. Una razón para quedarse.",
    "en": "A place to arrive. A reason to stay.",
    "qvi": "Shuk kuskaman chayay. Kaypi samay."
  },
  "heroArt": {
    "es": "Ilustración conceptual de piscinas orgánicas escalonadas entre montañas y árboles",
    "en": "Concept illustration of curved pools on different levels among mountains and trees",
    "qvi": "Urkukunawan yurakunawan yakuta charik kuskakunapa yuyay shuyu"
  },
  "heroFig": {
    "es": "Interpretación artística del concepto, no una imagen del resort terminado.",
    "en": "An artistic interpretation of the concept, not an image of the finished resort.",
    "qvi": "Kayka yuyaymanta shuyumi; mana tukurishka CHAYAI-pa shuyuchu."
  },
  "essenceKicker": {
    "es": "Nuestra esencia",
    "en": "Our essence",
    "qvi": "Ñukanchik kawsay"
  },
  "essenceTitle": {
    "es": "Llegar es volver\na lo esencial.",
    "en": "Arrive and return\nto what matters.",
    "qvi": "Chayashpa,\nkutin kawsay."
  },
  "essenceLead": {
    "es": "En kichwa, Chayai significa llegar, según la presentación de la marca. Una palabra que da sentido a un proyecto inspirado por el agua, el paisaje y la calma.",
    "en": "In Kichwa, Chayai means to arrive, according to the brand’s introduction. A word that gives meaning to a project inspired by water, landscape and calm.",
    "qvi": "CHAYAI-pa willaypika, Chayai shimi chayanata nin. Yaku, allpa, samaypash kay llamkaypa yuyaymi kan."
  },
  "essenceBody": {
    "es": "CHAYAI está tomando forma en un terreno de curvas y desniveles. Su identidad nace de ese encuentro entre el entorno y la arquitectura.",
    "en": "CHAYAI is taking shape on a landscape of curves and slopes. Its identity grows from the meeting of nature and architecture.",
    "qvi": "CHAYAI-ka patakunapi rurakun. Allpawan ruraykunawan kay llamkay wiñakun."
  },
  "word": {
    "es": "llegar / kichwa",
    "en": "to arrive / Kichwa",
    "qvi": "chayana / kichwa"
  },
  "visionKicker": {
    "es": "La visión",
    "en": "Our vision",
    "qvi": "Ñukanchik yuyay"
  },
  "visionTitle": {
    "es": "Un paisaje para\nsentir, no solo mirar.",
    "en": "A landscape to feel,\nnot just to see.",
    "qvi": "Allpata rikushpa,\nshunkuwan musyay."
  },
  "visionBody": {
    "es": "Agua, naturaleza y bienestar son los tres hilos de esta propuesta conceptual. Los servicios definitivos aún no se han confirmado.",
    "en": "Water, nature and wellbeing are the three threads of this concept. The final services have not yet been confirmed.",
    "qvi": "Yaku, allpa, alli kawsaypash kay yuyaypa kimsa anku kan. Ima ruraykuna kashkata manarak yachanchikchu."
  },
  "waterTitle": {
    "es": "Agua en movimiento.",
    "en": "Water in motion.",
    "qvi": "Yaku purikun."
  },
  "waterBody": {
    "es": "La inspiración de las curvas orgánicas y del símbolo de CHAYAI.",
    "en": "The inspiration behind CHAYAI’s flowing curves and symbol.",
    "qvi": "Yaku shina CHAYAI-pa shuyu rurashkami."
  },
  "natureTitle": {
    "es": "Naturaleza cercana.",
    "en": "Close to nature.",
    "qvi": "Allpawan kushka."
  },
  "natureBody": {
    "es": "Un paisaje que orienta la forma del proyecto.",
    "en": "A landscape that guides the shape of the project.",
    "qvi": "Allpata rikushpa kay llamkayta ruranchik."
  },
  "calmTitle": {
    "es": "Tiempo para uno mismo.",
    "en": "Time for yourself.",
    "qvi": "Kikinpak samay pacha."
  },
  "calmBody": {
    "es": "El bienestar como idea central de esta visión.",
    "en": "Wellbeing at the heart of this vision.",
    "qvi": "Alli kawsaymi kay yuyaypa shunku."
  },
  "artCaption": {
    "es": "Composiciones gráficas conceptuales.",
    "en": "Conceptual graphic illustrations.",
    "qvi": "Yuyaymanta rurashka shuyukuna."
  },
  "planArt": {
    "es": "Esquema interpretativo de tres estructuras curvas en un terreno escalonado",
    "en": "Interpretive diagram of three curved structures on terraced land",
    "qvi": "Patakunapi kimsa ruraykunapa yuyay shuyu"
  },
  "levelTop": {
    "es": "Nivel superior",
    "en": "Upper level",
    "qvi": "Hawa pata"
  },
  "levelMid": {
    "es": "Nivel medio",
    "en": "Middle level",
    "qvi": "Chawpi pata"
  },
  "levelLow": {
    "es": "Nivel inferior",
    "en": "Lower level",
    "qvi": "Uray pata"
  },
  "planCaption": {
    "es": "Esquema inspirado en las estructuras de las imágenes aportadas. No es un plano técnico.",
    "en": "Diagram inspired by the structures in the supplied images. It is not a technical plan.",
    "qvi": "Ruraykunapa shuyukunata rikushpa kayta rurashkanchik. Mana llamkaypa kikin planuchu."
  },
  "projectKicker": {
    "es": "El proyecto",
    "en": "The project",
    "qvi": "Llamkay"
  },
  "projectTitle": {
    "es": "De la idea\na la realidad.",
    "en": "From idea\nto reality.",
    "qvi": "Yuyaymanta\nrurayman."
  },
  "projectLead": {
    "es": "Cada curva cuenta una historia.",
    "en": "Every curve tells a story.",
    "qvi": "Tukuy muyuykunaka shuk willayta charin."
  },
  "projectBody": {
    "es": "Las publicaciones compartidas muestran excavaciones, estructuras curvas y trabajos de hormigón en distintos niveles del terreno.",
    "en": "The shared posts show excavation, curved structures and concrete work on different levels of the site.",
    "qvi": "Willaykunapi allpata allashkata, muyushka ruraykunata, patakunapi hormigón-wan llamkayta rikunchik."
  },
  "stepIdentity": {
    "es": "La identidad",
    "en": "The identity",
    "qvi": "Ñukanchik kawsay"
  },
  "stepWater": {
    "es": "El agua como símbolo.",
    "en": "Water as a symbol.",
    "qvi": "Yaku CHAYAI-pa shuyu kan."
  },
  "stepBuild": {
    "es": "La construcción",
    "en": "Construction",
    "qvi": "Ruray"
  },
  "stepBuildBody": {
    "es": "El proyecto empieza a tomar forma.",
    "en": "The project is beginning to take shape.",
    "qvi": "Kay llamkayka kallarishka."
  },
  "stepNext": {
    "es": "Lo que viene",
    "en": "What comes next",
    "qvi": "Shamuk pacha"
  },
  "stepNextBody": {
    "es": "Seguir la evolución en Instagram.",
    "en": "Follow the progress on Instagram.",
    "qvi": "Instagram-pi llamkayta katiy."
  },
  "projectButton": {
    "es": "Ver avances en Instagram",
    "en": "See progress on Instagram",
    "qvi": "Instagram-pi llamkayta rikuy"
  },
  "faqTitle": {
    "es": "Conoce el proyecto",
    "en": "Get to know the project",
    "qvi": "Kay llamkayta riksiy"
  },
  "faq1Q": {
    "es": "¿CHAYAI ya está abierto?",
    "en": "Is CHAYAI open yet?",
    "qvi": "CHAYAI ñachu paskarishka?"
  },
  "faq1A": {
    "es": "Las imágenes aportadas muestran el proyecto en construcción. No disponemos de una fecha de apertura confirmada.",
    "en": "The supplied images show the project under construction. We have no confirmed opening date.",
    "qvi": "Shuyukunapi CHAYAI-ta rurakushkata rikunchik. Hayka puncha paskarinkata manarak yachanchikchu."
  },
  "faq2Q": {
    "es": "¿Las imágenes muestran el resort terminado?",
    "en": "Do the images show the finished resort?",
    "qvi": "Shuyukunaka tukurishka CHAYAI-tachu rikuchin?"
  },
  "faq2A": {
    "es": "No. Las ilustraciones de esta web son interpretaciones conceptuales, no fotografías de las instalaciones terminadas.",
    "en": "No. The illustrations on this website are conceptual interpretations, not photographs of the finished facilities.",
    "qvi": "Mana. Kay web-pi shuyukunaka yuyaymanta rurashkami. Mana tukurishka CHAYAI-pa fotokunachu."
  },
  "faq3Q": {
    "es": "¿Dónde puedo seguir las novedades?",
    "en": "Where can I follow updates?",
    "qvi": "Maypitak mushuk willaykunata rikushay?"
  },
  "faq3A": {
    "es": "En el perfil de Instagram de CHAYAI,",
    "en": "On CHAYAI’s Instagram profile,",
    "qvi": "CHAYAI-pa Instagram-pi,"
  },
  "closingKicker": {
    "es": "El comienzo de una historia",
    "en": "The beginning of a story",
    "qvi": "Shuk kawsaypa kallariy"
  },
  "closingTitle": {
    "es": "Hay lugares que\nnos invitan a llegar.",
    "en": "Some places\ninvite us to arrive.",
    "qvi": "Shuk kuskakunaka\nshamuy nin."
  },
  "closingButton": {
    "es": "Seguir a CHAYAI",
    "en": "Follow CHAYAI",
    "qvi": "CHAYAI-ta katiy"
  },
  "footer": {
    "es": "Propuesta de diseño no oficial. Sin reservas ni fechas confirmadas.",
    "en": "Unofficial design concept. No confirmed bookings or dates.",
    "qvi": "Kayka yuyay shuyumi, mana oficialchu. Manarak reservakuna ni punchakuna paktachishkachu."
  },
  "back": {
    "es": "Volver arriba ↑",
    "en": "Back to top ↑",
    "qvi": "Hawaman kutiy ↑"
  },
  "title": {
    "es": "CHAYAI Resort & Spa — El arte de llegar",
    "en": "CHAYAI Resort & Spa — The art of arriving",
    "qvi": "CHAYAI Resort & Spa — Chayana, sumakmi"
  },
  "description": {
    "es": "Conoce el concepto y el proceso de construcción de CHAYAI Resort & Spa.",
    "en": "Discover the concept and construction process of CHAYAI Resort & Spa.",
    "qvi": "CHAYAI Resort & Spa-pa yuyayta, llamkaytapash riksiy."
  },
  "language": {
    "es": "Idioma",
    "en": "Language",
    "qvi": "Shimi"
  },
  "review": {
    "es": "Traducción al kichwa provisional; pendiente de revisión por hablantes de Otavalo/Imbabura.",
    "en": "Draft Kichwa translation; pending review by speakers from Otavalo/Imbabura.",
    "qvi": "Kay kichwa killkaka ñawpa ruraymi. Otavalo, Imbabura runakuna rikunarakmi."
  }
};
const supported = new Set(['es','en','qvi']);
Object.assign(catalog,extraCatalog);
const key = 'chayai.locale.v1';
const select = document.querySelector('#chayai-language');
const control = document.querySelector('.language-switch');
const review = document.querySelector('.language-review');
function saved(){try{return localStorage.getItem(key)}catch{return null}}
function apply(requested, persist=false){
 const locale=supported.has(requested)?requested:'es';
 for(const node of document.querySelectorAll('[data-i18n]')){
   const entry=catalog[node.dataset.i18n]; if(!entry)continue;
   const language=locale==='qvi'&&node.hasAttribute('data-legal-text')?'es':locale;
   node.textContent=entry[language]??entry.es;
   if(node.hasAttribute('data-legal-text'))node.lang=language;
 }
 for(const node of document.querySelectorAll('[data-i18n-attr]')){
   const entry=catalog[node.dataset.i18nAttr]; if(entry)node.setAttribute('aria-label',entry[locale]??entry.es);
 }
 for(const node of document.querySelectorAll('[data-i18n-alt]')){const entry=catalog[node.dataset.i18nAlt];if(entry)node.alt=entry[locale]??entry.es;}
 document.documentElement.lang=locale;
 const pageKey=document.body.dataset.pageTitle;
 document.title=pageKey&&catalog[pageKey]?catalog[pageKey][locale]+' | CHAYAI':catalog.title[locale];
 document.querySelector('meta[name="description"]').content=catalog.description[locale];
 select.value=locale;
 review.hidden=locale!=='qvi';
 const legalNote=document.querySelector('.legal-language');if(legalNote)legalNote.hidden=locale!=='qvi';
 const explicit=new URLSearchParams(location.search).has('lang');
 for(const a of document.querySelectorAll('a[href^="/"]')){const u=new URL(a.href);if(u.origin!==location.origin)continue;if(explicit)u.searchParams.set('lang',locale);else u.searchParams.delete('lang');a.href=u.pathname+u.search+u.hash;}
 if(persist){try{localStorage.setItem(key,locale)}catch{}}
}
const requested=new URLSearchParams(location.search).get('lang');
apply(requested??saved()??'es');
control.hidden=false;
select.addEventListener('change',()=>{
 apply(select.value,true);
 // Keep explicit shared links consistent with the new choice, including the fragment.
 const url=new URL(location.href);
 if(url.searchParams.has('lang')){
   url.searchParams.set('lang',select.value);
   history.replaceState(null,'',url);
 }
});

const reset=document.querySelector('#reset-language');
if(reset)reset.addEventListener('click',()=>{try{localStorage.removeItem(key)}catch{}const u=new URL(location.href);u.searchParams.delete('lang');history.replaceState(null,'',u);apply('es');const f=document.querySelector('#reset-feedback');f.textContent=catalog.resetDone.es;f.hidden=false;});
const range=document.querySelector('#compare-range');const reveal=document.querySelector('.compare-reveal');if(range&&reveal){const update=()=>{const value=Number(range.value);reveal.style.clipPath=reveal.classList.contains('photo-compare-after')?'inset(0 0 0 '+value+'%)':'inset(0 '+(100-value)+'% 0 0)';range.parentElement.style.setProperty('--split',value+'%');};range.addEventListener('input',update);update();}
