import { readFile,writeFile,mkdir } from 'node:fs/promises';
import path from 'node:path';
import { extraCatalog } from '../chayai/extra-locales.js';

const pages = [
 ['esencia','navEssence'],['agua-bienestar','waterPage'],['naturaleza','naturePage'],
 ['proyecto','navProject'],['galeria','galleryPage'],['preguntas','faqTitle'],['contacto','contactPage'],
 ['aviso-legal','legalPage'],['privacidad','privacyPage'],['cookies','cookiesPage'],
 ['accesibilidad','accessPage'],['condiciones','termsPage']
];
const href=slug=>'/chayai/'+slug+'/';
const ig='https://www.instagram.com/chayai__/';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export async function publishChayai(target){
 const source=await readFile('chayai/index.html','utf8');
 const raw=await readFile('chayai/i18n.js','utf8');
 const old=JSON.parse(raw.slice(raw.indexOf('const catalog = ')+16,raw.indexOf(';\nconst supported')));
 const catalog={...old,...extraCatalog};
 const tr=(key,tag='span',legal=false)=>'<'+tag+' data-i18n="'+key+'"'+(legal?' data-legal-text':'')+'>'+esc(catalog[key].es)+'</'+tag+'>';
 const link=(slug,key)=>'<a href="'+href(slug)+'">'+tr(key)+'</a>';
 const group=items=>items.map(([s,k])=>link(s,k)).join('');
 const section=klass=>{const start=source.indexOf('<section class="'+klass);if(start<0)throw Error('Missing source section '+klass);return source.slice(start,source.indexOf('</section>',start)+10)};
 const nav='<nav aria-label="Navegación principal" data-i18n-attr="navLabel"><a href="/">'+tr('home')+'</a><details class="nav-dropdown"><summary>'+tr('resortNav')+'</summary><div class="nav-panel">'+link('esencia','navEssence')+link('naturaleza','naturePage')+'</div></details><details class="nav-dropdown"><summary>'+tr('experienceNav')+'</summary><div class="nav-panel">'+link('agua-bienestar','waterPage')+link('galeria','galleryPage')+'</div></details>'+link('proyecto','navProject')+link('galeria','galleryNav')+'</nav>';
 const footer='<footer class="site-footer"><div class="shell footer-layout"><div class="footer-brand"><strong>CHAYAI</strong><small>Resort &amp; Spa</small><p>'+tr('locationFooter')+'</p><p>'+tr('footer')+'</p></div><div><h2>'+tr('footerDiscover')+'</h2>'+group(pages.slice(0,3))+link('galeria','galleryPage')+'</div><div><h2>'+tr('footerInfo')+'</h2>'+group([pages[3],pages[5],pages[6]])+'</div><div><h2>'+tr('footerLegal')+'</h2>'+group(pages.slice(7))+'</div></div><div class="shell footer-bottom"><a href="/">CHAYAI Resort &amp; Spa</a><a href="'+ig+'" target="_blank" rel="noopener noreferrer">@chayai__ ↗</a><a href="#inicio">'+tr('back')+'</a><small>'+tr('visualVersion')+'</small><small class="developer-credit">ALI-TIO-TECHB©</small></div></footer>';
 const clean=source.replace(/<nav\b[\s\S]*?<\/nav>/,nav)
 .replace(/<footer\b[\s\S]*?<\/footer>/,footer)
 .replace('href="./chayai.css"','href="/chayai/chayai.css"><link rel="stylesheet" href="/chayai/visual-v05.css"><link rel="stylesheet" href="/chayai/responsive-v051.css"')
 .replace('class="brand" href="#inicio"','class="brand" href="/"')
 .replace('</a></div>\n</header>','</a><a class="header-contact" href="'+href('contacto')+'">'+tr('contactPage')+'</a></div>\n</header>')
 .replace('<p class="section-kicker">La visión</p>','<p class="section-kicker">'+tr('visionKicker')+'</p>')
 .replace('<p class="section-kicker">El proyecto</p>','<p class="section-kicker">'+tr('projectKicker')+'</p>');
 const top=clean.slice(0,clean.indexOf('<main id="contenido">'));
 const end=clean.slice(clean.indexOf('</main>'));
 const review='<p class="language-review" hidden data-i18n="review">'+esc(catalog.review.es)+'</p>';
 const cta=(slug,key)=>'<a class="button button-dark" href="'+href(slug)+'">'+tr(key)+'</a>';
 const instagram='<a class="button button-dark" href="'+ig+'" target="_blank" rel="noopener noreferrer">'+tr('projectButton')+'</a>';
 const home=clean.replace('href="#esencia"','href="'+href('esencia')+'"')
 .replace('</section>\n<section class="essence','</section>\n<section class="essence')
 .replace('</main>','<section class="shell page-directory"><h2>'+tr('discover')+'</h2><div>'+group(pages.slice(0,7))+'</div></section></main>');
 
 const plan=section('project shell').match(/<figure class="plan">[\s\S]*?<\/figure>/)?.[0];
 if(!plan)throw Error('Missing plan');
 const figure='<figure class="gallery-art"><div class="gallery-landscape" role="img" aria-label="'+esc(catalog.heroArt.es)+'" data-i18n-attr="heroArt"></div><figcaption>'+tr('heroFig')+'</figcaption></figure>';
 const comparator='<div class="comparison shell"><h2>'+tr('compareTitle')+'</h2><p>'+tr('compareNote')+'</p><div class="compare-visual"><div class="compare-layer compare-base">'+plan.replaceAll('id="grid"','id="compare-grid"').replaceAll('url(#grid)','url(#compare-grid)')+'</div><div class="compare-layer compare-reveal">'+figure+'</div></div><div class="compare-controls"><span>'+tr('compareBefore')+'</span><label class="sr-only" for="compare-range">'+tr('compareLabel')+'</label><input id="compare-range" type="range" min="0" max="100" value="50"><span>'+tr('compareAfter')+'</span></div></div>';

 const img=(name,key,klass='',eager=false)=>'<img class="'+klass+'" src="/chayai/media/'+name+'.webp" alt="'+esc(catalog[key].es)+'" data-i18n-alt="'+key+'" '+(eager?'fetchpriority="high"':'loading="lazy"')+' decoding="async">';
 const logo=source.match(/<a class="brand"[\s\S]*?<\/a>/)?.[0].match(/<svg[\s\S]*?<\/svg>/)?.[0]??'';
 const heroNew='<section class="cinematic-hero" aria-labelledby="hero-title">'+img('hero','heroArt','cinematic-photo',true)+'<div class="cinematic-shade"></div><div class="shell cinematic-content"><div class="hero-lockup" aria-hidden="true">'+logo+'<span>CHAYAI<small>RESORT &amp; SPA</small></span></div><p class="cinematic-status">'+tr('status')+'</p><h1 id="hero-title">'+tr('heroTitle')+'</h1><p class="cinematic-description">'+tr('heroNewCopy')+'</p><div class="hero-actions"><a class="button aqua-button" href="'+href('proyecto')+'">'+tr('heroProject')+' <span aria-hidden="true">→</span></a><a class="button ghost-button" href="'+ig+'" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▷</span> '+tr('heroFilm')+'</a></div></div><a class="explore-scroll" href="#esencia"><span aria-hidden="true">⌄</span>'+tr('exploreScroll')+'</a><p class="cinematic-note">'+tr('heroNewNote')+'</p></section>';
 const mountains='<svg class="mountains" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><path fill="#d2e6e9" d="M0 50L60 23 110 46 170 36 250 65 330 52 420 75 500 63 600 85 710 68 800 72 910 50 980 63 1070 25 1130 42 1200 10V90H0Z"/><path fill="#8ebcc8" d="M0 75L30 61 85 70 130 48 180 67 260 77 400 85 600 90 800 80 950 65 1020 74 1110 48 1200 65V90H0Z"/></svg>';
 const essenceNew='<section class="identity-band" id="esencia">'+mountains+'<div class="shell identity-grid"><div><p class="section-kicker">'+tr('essenceKicker')+'</p><h2>'+tr('essenceNewTitle')+'</h2></div><p>'+tr('essenceNewCopy')+'</p></div></section>';
 const cards=[['water','agua-bienestar','cardWaterTitle','cardWaterText','♒'],['nature','naturaleza','cardNatureTitle','cardNatureText','△'],['wellness','agua-bienestar','cardExperienceTitle','cardExperienceText','✧']];
 const cardsNew='<section class="experience-band" id="experiencia"><div class="shell photo-cards">'+cards.map(([name,slug,title,body,icon])=>'<a class="photo-card" href="'+href(slug)+'">'+img(name,title)+'<div class="photo-card-copy"><span class="card-symbol" aria-hidden="true">'+icon+'</span>'+tr(title,'h2')+tr(body,'p')+'<span aria-hidden="true">→</span></div></a>').join('')+'<p class="photo-caption">'+tr('artCaption')+'</p></div></section>';
 const projectNew='<section class="project-band shell" id="proyecto"><div class="project-intro"><p class="section-kicker">'+tr('projectKicker')+'</p>'+tr('projectNewTitle','h2')+tr('projectNewCopy','p')+'<a class="button outline-aqua" href="'+href('proyecto')+'">'+tr('projectNewLink')+' <span aria-hidden="true">→</span></a></div><figure>'+img('construction','photo1Alt')+'</figure><figure>'+img('construction-detail','photo2Alt')+'</figure></section>';
 const visualCompare='<section class="compare-band"><div class="shell visual-compare"><p class="section-kicker">'+tr('compareEyebrow')+'</p>'+tr('compareNewTitle','h2')+tr('compareNewNote','p')+'<div class="photo-compare"><div class="photo-compare-before">'+img('construction-detail','photo2Alt')+'</div><div class="photo-compare-after compare-reveal">'+img('hero','heroArt')+'</div><label class="sr-only" for="compare-range">'+tr('compareLabel')+'</label><input id="compare-range" class="photo-compare-input" type="range" min="0" max="100" value="50"><span class="compare-handle" aria-hidden="true">‹ ›</span><span class="compare-label left">'+tr('compareReal')+'</span><span class="compare-label right">'+tr('compareFuture')+'</span></div></div></section>';
 const homeDoc=top.replace('<body>','<body class="home-page photo-home">')+'<main id="contenido">'+heroNew+review+essenceNew+cardsNew+projectNew+visualCompare+'</main>'+end;

 const legalBlocks={
 'aviso-legal':[['legal1Title','legal1Body']],
 'privacidad':[['privacy1Title','privacy1Body'],['privacy2Title','privacy2Body']],
 'cookies':[['cookie1Title','cookie1Body']],
 'accesibilidad':[['access1Title','access1Body']],
 'condiciones':[['terms1Title','terms1Body']]
 };
 const legalBody=slug=>'<article class="shell legal-copy"><p class="draft-note">'+tr('legalDraft')+'</p><p class="legal-language" hidden>'+tr('legalLanguage')+'</p>'+legalBlocks[slug].map(([t,p])=>'<section>'+tr(t,'h2',true)+tr(p,'p',true)+'</section>').join('')+(slug==='cookies'?'<button type="button" class="button button-dark" id="reset-language">'+tr('resetLanguage')+'</button><p id="reset-feedback" role="status" hidden></p>':'')+(slug==='privacidad'?'<p><a href="https://www.spdp.gob.ec/" target="_blank" rel="noopener noreferrer">SPDP Ecuador</a> · <a href="https://commission.europa.eu/law/law-topic/data-protection_en" target="_blank" rel="noopener noreferrer">RGPD / GDPR</a></p>':'')+cta('contacto','contactPage')+'</article>';
 const article=(title,body)=>'<article class="shell editorial-copy">'+tr(title,'h2')+tr(body,'p')+'</article>';
 const bodies={
 esencia:section('essence shell')+'<div class="shell page-next">'+cta('naturaleza','naturePage')+'</div>',
 'agua-bienestar':article('waterTitle','waterBody')+section('vision')+article('diningTitle','diningBody')+'<div class="shell page-next">'+cta('galeria','galleryPage')+'</div>',
 naturaleza:article('natureTitle','natureBody')+'<div class="shell">'+figure+'</div>'+article('calmTitle','calmBody')+'<div class="shell page-next">'+cta('agua-bienestar','waterPage')+'</div>',
 proyecto:projectNew+visualCompare+section('project shell').replace('id="proyecto"','id="esquema-proyecto"'),
 galeria:'<div class="shell gallery-grid">'+figure+plan+'</div>'+article('galleryPage','galleryIntro')+visualCompare+cardsNew,
 preguntas:section('questions shell').replace('</div></section>',[['faqLocationQ','faqLocationA'],['faqDiningQ','faqDiningA'],['faqAudienceQ','faqAudienceA']].map(([q,a])=>'<details><summary>'+tr(q)+'</summary>'+tr(a,'p')+'</details>').join('')+'</div></section>'),
 contacto:'<article class="shell editorial-copy">'+tr('contactIntro','p')+'<p class="contact-note">'+tr('contactNote')+'</p>'+instagram+'</article>',
 };
 for(const [slug,key] of pages){
   const legal=Object.hasOwn(legalBlocks,slug);
   const main='<main id="contenido">'+review+'<section class="subhero'+(legal?' legal-hero':'')+'"><div class="shell"><a class="breadcrumb" href="/">'+tr('home')+' / CHAYAI</a>'+tr(key,'h1')+'</div></section>'+(legal?legalBody(slug):bodies[slug]);
   if(!legal&&!bodies[slug])throw Error('Missing page '+slug);
   const page=top.replace('<body>','<body data-page="'+slug+'" data-page-title="'+key+'"'+(legal?' data-legal-page':'')+'>').replace(/<title>[\s\S]*?<\/title>/,'<title>'+esc(catalog[key].es)+' | CHAYAI</title>')+main+end;
   const dir=path.join(target,'chayai',slug);await mkdir(dir,{recursive:true});await writeFile(path.join(dir,'index.html'),page);
 }
 await writeFile(path.join(target,'index.html'),homeDoc);
 await writeFile(path.join(target,'chayai','index.html'),homeDoc);
}
