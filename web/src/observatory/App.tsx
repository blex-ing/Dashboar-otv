import { useEffect, useRef, useState } from 'react';
import { demoCatalog, ObservatoryService } from '../../../shared/catalog';
import type { CatalogData, CivicCandidate } from '../../../shared/catalog';
import { CandidateProfileView } from '../candidates/CandidateProfiles';
import { CatalogClient } from './catalog-client';
import { Avatar, Badge, PageHeading, Empty, time } from './common';
import { Comparison } from './Comparison';
import { Method } from './Method';
import { InterviewPanel } from './InterviewPanel';
import { readRoute, routeHref, pages, legalPages } from './routing';
import type { Page } from './routing';
import { Verification } from './Verification';
import { LegalPages } from '../legal/LegalPages';
import { ElectionGuide } from '../elections/ElectionGuide';
import { ElectionDashboard } from '../elections/ElectionDashboard';
import { RoadSafetyPage } from '../road-safety/RoadSafetyPage';

const count = new Intl.NumberFormat('es-EC');

function LegalRoute({page,place,onNavigate}:{page:Page;place:string;onNavigate:()=>void}) {
 if(page==='elecciones') return <ElectionRoute place={place} onNavigate={onNavigate}/>;
 return legalPages.includes(page)?<LegalPages page={page as 'aviso-legal'|'privacidad'|'cookies'}/>:null;
}

function menuTerritory(page:Page, current:string):string {
 return page==='elecciones'||page==='seguridad-vial'?'otavalo':current;
}
function menuEdition(page:Page, current:string):string {
 return page==='elecciones'||page==='seguridad-vial'?'':current;
}
function PageNotice({isElection,isReal,isRoadSafety}:{isElection:boolean;isReal:boolean;isRoadSafety:boolean}) {
 return isRoadSafety
  ? <div className="demo-banner"><strong>Investigación ciudadana · seguridad vial E35.</strong> Observaciones históricas y noticias documentadas, no una auditoría técnica. Sin relación con votos o candidaturas.</div>
  : isReal
  ? <div className="demo-banner"><strong>Otavalo · información electoral pública.</strong> Candidaturas reportadas en prensa. La votación está deshabilitada; las fuentes oficiales de planes siguen en revisión.</div>
  : isElection
  ? <div className="demo-banner"><strong>Guía electoral informativa.</strong> Esta vista presenta candidaturas reales reportadas por prensa local; planes aún pendientes de verificación primaria. No ofrece pronósticos ni recomendaciones de voto.</div>
  : <div className="demo-banner"><strong>Un laboratorio para decidir mejor.</strong> Candidaturas, apoyos y documentos ficticios. No es una encuesta ni un resultado electoral. La votación pública está cerrada.</div>;
}
function ElectionRoute({place,onNavigate}:{place:string;onNavigate:()=>void}) {
 if(place==='otavalo') return <ElectionGuide/>;
 return <section className="empty"><h1>Guía disponible para Otavalo</h1><p>Esta edición documental inicial solo cubre la Alcaldía de Otavalo.</p><button onClick={onNavigate}>Consultar Otavalo</button></section>;
}

function contextLabel(real:boolean):string { return real ? 'INFORMACIÓN ELECTORAL' : 'DEMOSTRACIÓN'; }
function isDemoRoute(page:Page,expected:Page,isReal:boolean):boolean {
 return page===expected && !isReal;
}
function OtavaloContent({page,active}:{page:Page;active:boolean}) {
 if(!active) return null;
 if(page==='inicio') return <ElectionDashboard/>;
 if(page==='candidatos') return <ElectionGuide/>;
 if(['comparar','verificar','fuentes'].includes(page)) return <section className="panel"><h1>Información electoral en revisión</h1><p>Las propuestas, afirmaciones y fuentes oficiales de las seis candidaturas siguen pendientes de cotejo documental. Aquí no se muestran contenidos ficticios como si fueran de Otavalo.</p><a href="?lugar=otavalo&vista=elecciones">Consultar candidaturas y fuentes ↗</a></section>;
 return null;
}

function RoadSafetyRoute({page,active,onNavigate}:{page:Page;active:boolean;onNavigate:()=>void}){
 if(page!=='seguridad-vial') return null;
 if(active) return <RoadSafetyPage/>;
 return <section className="empty"><h1>Estudio vial disponible para Otavalo</h1><p>Este expediente corresponde exclusivamente al acceso a Eugenio Espejo, en Otavalo.</p><button onClick={onNavigate}>Consultar seguridad vial de Otavalo</button></section>;
}

export function App(){
 const [route,setRoute]=useState(readRoute);const [catalog,setCatalog]=useState<CatalogData|null>(null);const [offline,setOffline]=useState(false);const [reload,setReload]=useState(0);const [simulated,setSimulated]=useState<Record<string,string>>({});const [message,setMessage]=useState('');const main=useRef<HTMLElement>(null);
 useEffect(()=>{const ctl=new AbortController();new CatalogClient().load(ctl.signal).then(r=>{setCatalog(r.data);setOffline(r.offline);}).catch(()=>{});return()=>ctl.abort();},[reload]);
 useEffect(()=>{const pop=()=>{setRoute(readRoute());setMessage('');};window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop);},[]);
 const service=new ObservatoryService(catalog??demoCatalog);const territory=service.territory(route.territory,route.edition);const invalid=!territory;const t=territory??service.territory(service.data.territories[0].id)!;
 function navigate(page:Page,candidate='',claim='',territoryId=t.id,editionId=territoryId===t.id?t.editionId:''){ history.pushState(null,'',routeHref({page,territory:territoryId,edition:editionId,candidate,claim}));setRoute(readRoute());setMessage('');window.scrollTo({top:0});main.current?.focus(); }
 function vote(candidate:CivicCandidate){setSimulated(p=>({...p,[`${t.id}:${t.editionId}`]:candidate.id}));setMessage(`Simulación: elegiste a ${candidate.name}. No se ha enviado ni guardado un voto real.`);}
 const isReal=t.id==='otavalo';
 const summary=service.summary(t),ranked=service.ranking(t);const candidate=service.candidate(t,route.candidate);const activeClaim=t.claims.find(c=>c.id===route.claim);
 return <><a className="skip" href="#main">Saltar al contenido</a><aside className="sidebar"><a className="brand" href={routeHref({page:'inicio',territory:t.id,edition:t.editionId,candidate:'',claim:''})} onClick={e=>{e.preventDefault();navigate('inicio');}}><span className="brand-symbol">◈</span><span>OTV<small>OBSERVATORIO CIUDADANO</small></span></a><p className="nav-label">EXPLORA TU COMUNIDAD</p><nav aria-label="Principal">{pages.map(([p,label,icon])=><a key={p} aria-current={route.page===p?'page':undefined} href={routeHref({page:p,territory:menuTerritory(p,t.id),edition:menuEdition(p,t.editionId),candidate:'',claim:''})} onClick={e=>{e.preventDefault();navigate(p,'','',menuTerritory(p,t.id));}}><span aria-hidden="true">{icon}</span>{label}</a>)}</nav><div className="sidebar-note"><span className="live-dot"/> Hecho para preguntar.<br/><strong>Diseñado para comprender.</strong><p>De Otavalo a cualquier comunidad.</p></div></aside>
 <div className="workspace"><header className="topbar"><div className="breadcrumb">{t.country} <span>/</span> {t.region} <span>/</span> <strong>{t.name}</strong></div><label className="territory-picker">Localidad <select value={t.id} onChange={e=>{navigate('inicio','','',e.target.value);}}>{service.data.territories.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label><label className="territory-picker">Edición <select aria-label="Edición" value={t.editionId} onChange={e=>navigate('inicio','','',t.id,e.target.value)}>{service.locality(t.id)?.editions.map(e=><option key={e.id} value={e.id}>{e.label}</option>)}</select></label><span className="demo-pill"><span className="live-dot"/> {contextLabel(isReal)}</span></header>
 <main id="main" ref={main} tabIndex={-1}>
 <PageNotice isElection={route.page==='elecciones'} isReal={isReal} isRoadSafety={route.page==='seguridad-vial'}/>
 {!catalog&&<p role="status" className="loading">Cargando el observatorio…</p>}
 {offline&&<div className="fallback" role="status">No se pudo cargar el catálogo remoto. Estás viendo una copia de demostración.<button onClick={()=>setReload(n=>n+1)}>Reintentar</button></div>}
 {invalid?<section className="empty"><h1>Localidad no encontrada</h1><p>Selecciona una localidad disponible para continuar.</p><button onClick={()=>navigate('inicio','','','otavalo')}>Ir a Otavalo</button></section>:<>
 <OtavaloContent page={route.page} active={isReal}/>
 <RoadSafetyRoute page={route.page} active={isReal} onNavigate={()=>navigate('seguridad-vial','','','otavalo')}/>
 {isDemoRoute(route.page,'inicio',isReal)&&<><div className="hero"><p className="eyebrow">TU COMUNIDAD. TUS PREGUNTAS. TUS DECISIONES.</p><h1>{t.name},<br/>con la información <em>a la vista.</em></h1><p>Conoce a quienes proponen. Compara sus ideas.<br/>Contrasta sus palabras antes de dar tu apoyo.</p><div className="hero-actions"><button className="primary" onClick={()=>navigate('comparar')}>Explorar propuestas <span>↗</span></button><button className="secondary" onClick={()=>navigate('metodo')}>Cómo funciona</button></div><div className="hero-orbit" aria-hidden="true"><span>OTV</span><small>INFORMACIÓN<br/>QUE CONECTA</small></div></div>
 <section className="stats" aria-label="Resumen del observatorio">{[[summary.candidates,'Candidaturas de ejemplo'],[summary.proposals,'Propuestas para comparar'],[summary.claims,'Afirmaciones de ejemplo'],[summary.sources,'Documentos sintéticos']].map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span><i aria-hidden="true">↗</i></div>)}</section>
 <section className="podium-section"><div className="section-title"><div><p className="eyebrow">PARTICIPACIÓN · DATOS SIMULADOS</p><h2>Así se vería el apoyo ciudadano</h2></div><span className="subtle">{count.format(summary.votes)} apoyos ficticios</span></div><p className="subtle">El podio ordena únicamente apoyos de ejemplo. No mide veracidad, capacidad ni intención de voto.</p><ol className="podium" aria-label="Podio de apoyos simulados">{ranked.map((c,i)=><li key={c.id} className={`podium-place place-${i+1} ${c.color}`}><span className="podium-caption">{i===0?'MAYOR APOYO SIMULADO':`POSICIÓN ${i+1}`}</span><Avatar candidate={c} large/><div className="pedestal"><span className="rank">{i+1}<small>º</small></span><h3>{c.name}</h3><p>{count.format(c.votes)} <span>apoyos</span></p><strong>{service.share(t,c).toFixed(0)} %</strong><button onClick={()=>navigate('candidatos',c.id)}>Conocer propuestas ↗</button></div></li>)}</ol></section>
 <section className="section-title"><div><p className="eyebrow">PERSONAS E IDEAS</p><h2>Distintas miradas. Una comunidad.</h2></div><button className="text-button" onClick={()=>navigate('candidatos')}>Ver candidaturas ↗</button></section><div className="candidate-grid">{t.candidates.map(c=><article className={`candidate-card ${c.color}`} key={c.id}><Avatar candidate={c}/><span className="tiny">CANDIDATURA FICTICIA</span><h3>{c.name}</h3><p className="group">{c.group}</p><p>{c.description}</p><button className="text-button" onClick={()=>navigate('candidatos',c.id)}>Perfil y propuestas ↗</button><button className="vote-button" onClick={()=>vote(c)} aria-pressed={simulated[`${t.id}:${t.editionId}`]===c.id}>{simulated[`${t.id}:${t.editionId}`]===c.id?'Elegido en simulación':`Simular apoyo a ${c.name.split(' ')[0]}`}</button></article>)}</div>
 {simulated[`${t.id}:${t.editionId}`]&&<button className="text-button reset" onClick={()=>{setSimulated(p=>{const next={...p};delete next[`${t.id}:${t.editionId}`];return next;});setMessage('Simulación reiniciada.');}}>Reiniciar mi simulación</button>}
 <section className="feature-strip"><div><span className="eyebrow">DE LAS PALABRAS A LA EVIDENCIA</span><h2>Una afirmación.<br/>Todo su contexto.</h2><p>Explora el momento, la explicación y los documentos. La evidencia siempre se puede consultar.</p><button className="secondary" onClick={()=>navigate('verificar')}>Entrar al verificador ↗</button></div><div className="sample-claim"><Badge verdict="supported"/><blockquote>“Se realizaron doce encuentros de trabajo.”</blockquote><p>Ejercicio ilustrativo · documento sintético</p><span className="timeline-decoration" aria-hidden="true">┃ ┃ ┃ ┃ ┃ ┃ ┃ ┃ ┃ ┃ ┃ ┃</span></div></section></>}
 
 {isDemoRoute(route.page,'candidatos',isReal)&&<><PageHeading eyebrow="CANDIDATURAS" title={candidate?candidate.name:'Conoce las propuestas'} text="Los mismos temas y la misma información para todas las candidaturas de demostración."/>{route.candidate&&!candidate?<Empty onReset={()=>navigate('candidatos')}/>:<><div className="candidate-tabs" aria-label="Seleccionar candidatura">{t.candidates.map(c=><button key={c.id} aria-pressed={candidate?.id===c.id} onClick={()=>navigate('candidatos',c.id)}>{c.name}</button>)}</div>{candidate?<><div className="profile-meta"><Avatar candidate={candidate}/><p>{candidate.group}<br/><span className="subtle">Perfil ficticio · {t.name}</span></p><button className="secondary" onClick={()=>navigate('verificar',candidate.id)}>Ver sus afirmaciones ↗</button></div><CandidateProfileView candidate={candidate}/><InterviewPanel t={t} candidate={candidate} claim={undefined} onSelect={c=>navigate('verificar',candidate.id,c.id)}/></>:<div className="candidate-grid">{t.candidates.map(c=><article className={`candidate-card ${c.color}`} key={c.id}><Avatar candidate={c}/><h2>{c.name}</h2><p>{c.description}</p><p>{c.proposals.length} propuestas · {t.claims.filter(x=>x.candidateId===c.id).length} afirmaciones de ejemplo</p><button className="primary" onClick={()=>navigate('candidatos',c.id)}>Explorar candidatura ↗</button></article>)}</div>}</> }</>}
 {isDemoRoute(route.page,'comparar',isReal)&&<Comparison t={t}/>}
 {isDemoRoute(route.page,'verificar',isReal)&&<Verification key={t.id+':'+t.editionId+':'+route.candidate} t={t} service={service} candidateId={route.candidate} claim={activeClaim} invalidClaim={!!route.claim&&!activeClaim} onSelect={c=>navigate('verificar',c.candidateId,c.id)} onBack={()=>navigate('verificar',route.candidate)} onSource={id=>navigate('fuentes','',id)}/>}
 
 {route.page==='metodo'&&<Method onSources={()=>navigate('fuentes')}/>}
 {isDemoRoute(route.page,'fuentes',isReal)&&<><PageHeading eyebrow="TRAZABILIDAD" title="La evidencia, a un clic." text="Esta edición utiliza documentos sintéticos para mostrar el recorrido completo. No son datos oficiales de Otavalo ni de Ibarra."/><div className="sources-grid">{t.sources.map(s=><article className="panel source-card" key={s.id} id={s.id}><span className="tiny">DOCUMENTO SINTÉTICO · {s.date}</span><h2>{s.title}</h2><p className="subtle">{s.publisher}</p><p>{s.excerpt}</p><button className="text-button" onClick={()=>{const c=t.claims.find(x=>x.sourceIds.includes(s.id));if(c)navigate('verificar',c.candidateId,c.id);}}>Ver una afirmación vinculada ↗</button></article>)}</div><div className="panel"><h2>Cuando incorporemos fuentes reales</h2><p>Cada documento deberá tener organismo, título, fecha, URL y el fragmento que respalda la comprobación. No basta con enlazar a la portada de una institución.</p></div></>}
 
 <LegalRoute page={route.page} place={t.id} onNavigate={()=>navigate('elecciones','','','otavalo')}/>
 </>}
 <p className="feedback" role="status" aria-live="polite">{message}</p>
 <footer><nav aria-label="Información legal"><a href={routeHref({page:'aviso-legal',territory:t.id,edition:t.editionId,candidate:'',claim:''})} onClick={e=>{e.preventDefault();navigate('aviso-legal');}}>Aviso legal</a><a href={routeHref({page:'privacidad',territory:t.id,edition:t.editionId,candidate:'',claim:''})} onClick={e=>{e.preventDefault();navigate('privacidad');}}>Privacidad</a><a href={routeHref({page:'cookies',territory:t.id,edition:t.editionId,candidate:'',claim:''})} onClick={e=>{e.preventDefault();navigate('cookies');}}>Cookies</a><a href={routeHref({page:'metodo',territory:t.id,edition:t.editionId,candidate:'',claim:''})} onClick={e=>{e.preventDefault();navigate('metodo');}}>Método y límites</a></nav><span>OTV · Información para tu comunidad · v0.8.2</span><span>Demostración · Sin votos reales</span><div className="footer-signature"><span>© 2026 Dashboard OTV</span><span>Desarrollado por ALI-TIO TECH</span></div></footer>
 </main></div></>;
}
