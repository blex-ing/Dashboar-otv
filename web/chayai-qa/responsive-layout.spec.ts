import { test, expect, type Page } from '@playwright/test';

const widths = [320,360,390,480,600,680,681,768,820,900,980,1000,1001,1024,1100,1150,1151,1280,1440,1920];
const locales = ['es','en','qvi'];
const routes = ['esencia','agua-bienestar','naturaleza','proyecto','galeria','preguntas','contacto','aviso-legal','privacidad','cookies','accesibilidad','condiciones'];

async function inspectLayout(page:Page){
 return page.evaluate(()=>{
  const errors:string[]=[];
  const root=document.documentElement;
  const viewport=root.clientWidth;
  const rect=(el:Element)=>el.getBoundingClientRect();
  const inside=(el:Element,parent:Element,label:string,content=false)=>{
    const a=rect(el), b=rect(parent), style=getComputedStyle(parent);
    const left=b.left+(content?parseFloat(style.paddingLeft)||0:0);
    const right=b.right-(content?parseFloat(style.paddingRight)||0:0);
    if(a.left<left-1||a.right>right+1)errors.push(label+': '+a.left+'..'+a.right+' vs '+left+'..'+right);
  };
  if(root.scrollWidth>viewport+1)errors.push('document width '+root.scrollWidth+' > '+viewport);
  // A fixed-width child can violate the shell even without expanding the viewport.
  for(const shell of document.querySelectorAll('.shell')){
    inside(shell,root,'shell '+shell.className);
    for(const child of shell.children){
      if(child.getBoundingClientRect().width)inside(child,shell,'child '+child.className,true);
    }
  }
  for(const grid of document.querySelectorAll('.project-band')){
    const figures=[...grid.querySelectorAll('figure')];
    for(const figure of figures){
      inside(figure,grid,'project image cell',true);
      const img=figure.querySelector('img');if(img)inside(img,figure,'project photo');
    }
    if(figures.length===2){
      const a=rect(figures[0]),b=rect(figures[1]);
      if(b.left<a.right-1)errors.push('project image overlap');
      if(Math.abs(a.width-b.width)>1||Math.abs(a.height-b.height)>1)errors.push('unequal project photos');
    }
  }
  const header=document.querySelector('.header');
  if(header){
    inside(header,root,'header');
    for(const el of header.querySelectorAll('.brand,nav,.header-actions,.header-contact,.language-switch')){
      if(rect(el).width)inside(el,header,'header '+el.className,true);
    }
  }
  const hero=document.querySelector('.cinematic-content');
  if(hero&&header&&window.scrollY===0&&rect(hero).top<rect(header).bottom-1)errors.push('header overlaps hero content');
  const sections=[...document.querySelectorAll('.identity-grid,.photo-cards,.project-band,.visual-compare')].filter(e=>e.closest('main'));
  if(document.body.classList.contains('photo-home')&&sections.length>1){
    const first=rect(sections[0]);for(const section of sections.slice(1)){const s=rect(section);if(Math.abs(s.left-first.left)>1||Math.abs(s.right-first.right)>1)errors.push('section alignment '+section.className);}
  }
  return errors;
 });
}

for(const locale of locales){
 for(const width of widths){
  test('home layout '+locale+' '+width,async({page})=>{
   await page.setViewportSize({width,height:900});
   await page.goto('/?lang='+locale);
   await page.waitForLoadState('networkidle');
   await expect(page.locator('html')).toHaveAttribute('lang',locale);
   await expect(page.locator('.cinematic-hero')).toBeVisible();
   expect(await inspectLayout(page)).toEqual([]);
   // Open both dropdowns separately and verify their rendered panels stay in view.
   for(const menu of await page.locator('.header .nav-dropdown').all()){
    await menu.locator('summary').click();
    const panel=menu.locator('.nav-panel');
    const box=await panel.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(-1);
    expect(box!.x+box!.width).toBeLessThanOrEqual(width+1);
    await menu.locator('summary').click();
   }
   if([390,980,1440].includes(width))await page.screenshot({path:test.info().outputPath('home-'+locale+'-'+width+'.png'),fullPage:true});
  });
 }
 for(const slug of routes){
  for(const width of [320,390,768,1024,1440]){
   test('subpage layout '+slug+' '+locale+' '+width,async({page})=>{
    await page.setViewportSize({width,height:900});
    await page.goto('/chayai/'+slug+'/?lang='+locale);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('body')).toHaveAttribute('data-page',slug);
    await expect(page.locator('html')).toHaveAttribute('lang',locale);
    expect(await inspectLayout(page)).toEqual([]);
   });
  }
 }
}
