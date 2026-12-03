import { test, expect } from '@playwright/test';
const instagram = 'https://www.instagram.com/chayai__/';
for (const width of [320,390,768,1440]) {
  test('CHAYAI responsive, navegación e Instagram a '+width, async ({page}) => {
    await page.setViewportSize({width,height:900});
    const errors:string[] = [];
    const failed:string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', r => { if(r.status()>=400 && r.url().startsWith('http://127.0.0.1:4173/')) failed.push(r.url()); });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveTitle(/CHAYAI Resort/);
    await expect(page.getByRole('heading',{level:1})).toHaveText(/El arte.*de llegar/s);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const links=page.locator('a[href*="instagram.com"]');
    expect(await links.count()).toBeGreaterThanOrEqual(3);
    for(const link of await links.all()) {
      await expect(link).toHaveAttribute('href',instagram);
      await expect(link).toHaveAttribute('rel','noopener noreferrer');
    }
    await page.getByRole('navigation').getByRole('link',{name:'El proyecto',exact:true}).click();
    await expect(page).toHaveURL(/\/chayai\/proyecto\/?$/);
    await page.goto('/chayai/preguntas/');
    const question=page.locator('summary').filter({hasText:'¿CHAYAI ya está abierto?'});
    await question.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByText('Las imágenes aportadas muestran el proyecto en construcción.',{exact:false})).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.locator('.accordion details').first()).not.toHaveAttribute('open','');
    await page.goto('/');
    await page.emulateMedia({reducedMotion:'reduce'});
    expect(await page.locator('.cinematic-content').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
    expect(errors).toEqual([]); expect(failed).toEqual([]);
    await page.screenshot({path:test.info().outputPath('chayai-'+width+'.png'),fullPage:true});
  });
}
test('ruta alternativa conserva portada y CSS',async({page})=>{
  await page.goto('/chayai/index.html');
  await expect(page).toHaveTitle(/CHAYAI Resort/);
  await expect(page.locator('.cinematic-hero')).toHaveCSS('display','flex');
});

for(const width of [320,390,768,1440]){
 test('ES EN QVI: selector, persistence, content and viewport '+width, async({page})=>{
  await page.setViewportSize({width,height:900});
  const errors:string[]=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');
  const selector=page.locator('#chayai-language');
  await expect(selector).toBeVisible();
  for(const [locale,heading] of [['es','El arte de llegar.'],['en','The art of arriving.'],['qvi','Chayana, sumakmi.']]){
   await selector.selectOption(locale);
   await expect(page.locator('html')).toHaveAttribute('lang',locale);
   await expect(page.locator('h1')).toHaveText(heading,{useInnerText:true});
   await expect(page.locator('.language-review'))[locale==='qvi'?'toBeVisible':'toBeHidden']();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   const links=page.locator('a[href*="instagram.com"]');
   for(const link of await links.all())await expect(link).toHaveAttribute('href','https://www.instagram.com/chayai__/');
   await page.reload();
   await expect(selector).toHaveValue(locale);
   await expect(page.locator('html')).toHaveAttribute('lang',locale);
   await page.screenshot({path:test.info().outputPath('chayai-'+locale+'-'+width+'.png'),fullPage:true});
  }
  expect(errors).toEqual([]);
 });
}
test('explicit language, fallback and switching after deep link',async({page})=>{
 await page.goto('/?lang=invalid');
 await expect(page.locator('html')).toHaveAttribute('lang','es');
 await page.goto('/?lang=en#proyecto');
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await page.locator('#chayai-language').selectOption('qvi');
 await expect(page).toHaveURL(/lang=qvi#proyecto$/);
 await page.reload();
 await expect(page.locator('html')).toHaveAttribute('lang','qvi');
 await page.goto('/chayai/index.html');
 await expect(page.locator('#chayai-language')).toHaveValue('qvi');
});

const routes=['esencia','agua-bienestar','naturaleza','proyecto','galeria','preguntas','contacto','aviso-legal','privacidad','cookies','accesibilidad','condiciones'];
for(const slug of routes){
 test('direct route '+slug,async({page})=>{
  const response=await page.goto('/chayai/'+slug+'/');
  expect(response?.ok()).toBe(true);
  await expect(page.locator('body')).toHaveAttribute('data-page',slug);
  await expect(page.getByRole('heading',{level:1})).toHaveCount(1);
  const selector=page.locator('#chayai-language');
  await selector.selectOption('en');
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await selector.selectOption('qvi');
  await expect(page.locator('html')).toHaveAttribute('lang','qvi');
  if(['aviso-legal','privacidad','cookies','accesibilidad','condiciones'].includes(slug)){
   await expect(page.locator('.legal-language')).toBeVisible();
   for(const node of await page.locator('[data-legal-text]').all())await expect(node).toHaveAttribute('lang','es');
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.locator('.brand').click();
  await expect(page.locator('#chayai-language')).toHaveValue('qvi');
 });
}
test('privacy controls remove language preference',async({page})=>{
 await page.goto('/chayai/cookies/?lang=en');
 await page.locator('#chayai-language').selectOption('qvi');
 await expect(page.locator('#chayai-language')).toHaveValue('qvi');
 await page.locator('#reset-language').click();
 await expect(page.locator('html')).toHaveAttribute('lang','es');
 expect(await page.evaluate(()=>localStorage.getItem('chayai.locale.v1'))).toBeNull();
 await page.reload();
 await expect(page.locator('#chayai-language')).toHaveValue('es');
});
test('gallery comparison supports keyboard input',async({page})=>{
 await page.goto('/chayai/galeria/');
 const range=page.locator('#compare-range');
 await range.focus();
 await page.keyboard.press('End');
 await expect(range).toHaveValue('100');
 const revealed=await page.locator('.compare-reveal').evaluate(el=>getComputedStyle(el).clipPath);
 expect(revealed).not.toBe('none');
 await page.keyboard.press('Home');
 await expect(range).toHaveValue('0');
 const hidden=await page.locator('.compare-reveal').evaluate(el=>getComputedStyle(el).clipPath);
 expect(hidden).not.toBe(revealed);
});

test('v0.5 photography and home comparator',async({page})=>{
 await page.goto('/');
 await expect(page.locator('.cinematic-hero')).toBeVisible();
 await expect(page.locator('.photo-card')).toHaveCount(3);
 for(const img of await page.locator('img[src*="/chayai/media/"]').all()){
  await img.scrollIntoViewIfNeeded();
  await expect.poll(()=>img.evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBe(true);
 }
 const range=page.locator('#compare-range');
 await range.focus();await page.keyboard.press('End');
 await expect(range).toHaveValue('100');
 await page.keyboard.press('Home');await expect(range).toHaveValue('0');
 await expect(page.locator('.site-footer')).toContainText('v0.5.3');
});

test('confirmed business content and shared developer credit',async({page})=>{
 await page.goto('/?lang=es');
 await expect(page.locator('.cinematic-description')).toContainText('Otavalo');
 await expect(page.locator('.cinematic-description')).toContainText('Imbabura');
 await expect(page.locator('.project-intro')).toContainText('octubre');
 await expect(page.locator('.developer-credit')).toHaveText('ALI-TIO-TECHB©');
 for(const locale of ['es','en','qvi']){
  await page.goto('/chayai/agua-bienestar/?lang='+locale);
  await expect(page.locator('html')).toHaveAttribute('lang',locale);
  await expect(page.locator('[data-i18n="diningBody"]')).toBeVisible();
  await expect(page.locator('.developer-credit')).toHaveText('ALI-TIO-TECHB©');
 }
 await page.goto('/chayai/preguntas/?lang=es');
 await expect(page.locator('.accordion details')).toHaveCount(6);
});
