import { test, expect, type Page } from '@playwright/test';

async function measure(page: Page) {
 return page.evaluate(() => {
  const hero = document.querySelector('.cinematic-hero')!;
  const image = hero.querySelector('.cinematic-photo')!;
  const h = hero.getBoundingClientRect(), p = image.getBoundingClientRect();
  const t = new DOMMatrix(getComputedStyle(image).transform);
  return { y: t.m42, scale: t.a, coverage: p.top <= h.top + 1 && p.bottom >= h.bottom - 1 && p.left <= h.left + 1 && p.right >= h.right - 1,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    height: h.height, projectTop: document.querySelector('.project-band')!.getBoundingClientRect().top + scrollY };
 });
}
for(const width of [320,390,680,681,768,980,1150,1440,1920]){
 for(const locale of ['es','en','qvi']){
  test('photographic parallax '+locale+' '+width, async({page})=>{
   await page.setViewportSize({width,height:900});
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.goto('/?lang='+locale);
   await expect(page.locator('html')).toHaveAttribute('lang',locale);
   await expect.poll(async()=>page.locator('.cinematic-photo').evaluate(el=>parseFloat((el as HTMLElement).style.getPropertyValue('--parallax-scale')))).toBe(1);
   const start=await measure(page);
   await page.evaluate(()=>window.scrollTo({top:300,behavior:'instant'}));
   await expect.poll(async()=>(await measure(page)).y).toBeGreaterThan(0);
   const middle=await measure(page);
   expect(middle.scale).toBeGreaterThan(1);
   await page.evaluate(()=>window.scrollTo({top:650,behavior:'instant'}));
   await expect.poll(async()=>(await measure(page)).y).toBeGreaterThan(middle.y);
   const end=await measure(page);
   expect(end.scale).toBeGreaterThan(middle.scale);
   await page.emulateMedia({reducedMotion:'reduce'});
   await expect(page.locator('.cinematic-photo')).toHaveCSS('transform','none');
   const reduced=await measure(page);
   expect(reduced.y).toBe(0);
   expect(reduced.scale).toBe(1);
   await page.emulateMedia({reducedMotion:'no-preference'});
   await expect.poll(async()=>(await measure(page)).y).toBeGreaterThan(0);
   await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
   await expect.poll(async()=>(await measure(page)).scale).toBe(1);
   const reset=await measure(page);
   for(const state of [start,middle,end,reduced,reset]){
    expect(state.coverage).toBe(true);
    expect(state.overflow).toBe(false);
    expect(Math.abs(state.height-start.height)).toBeLessThan(1);
    expect(Math.abs(state.projectTop-start.projectTop)).toBeLessThan(1);
   }
  });
 }
}
test('reduced motion is respected from initial load',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 await page.evaluate(()=>window.scrollTo({top:300,behavior:'instant'}));
 await expect(page.locator('.cinematic-photo')).toHaveCSS('transform','none');
});
