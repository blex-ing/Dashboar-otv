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
    expect(await links.count()).toBe(4);
    for(const link of await links.all()) {
      await expect(link).toHaveAttribute('href',instagram);
      await expect(link).toHaveAttribute('rel','noopener noreferrer');
    }
    await page.getByRole('navigation').getByRole('link',{name:'La visión'}).click();
    await expect(page).toHaveURL(/#experiencia$/);
    const question=page.getByText('¿CHAYAI ya está abierto?',{exact:true});
    await question.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByText('Las imágenes aportadas muestran el proyecto en construcción.',{exact:false})).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.locator('details').first()).not.toHaveAttribute('open','');
    await page.emulateMedia({reducedMotion:'reduce'});
    expect(await page.locator('.hero-content').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
    expect(errors).toEqual([]); expect(failed).toEqual([]);
    await page.screenshot({path:test.info().outputPath('chayai-'+width+'.png'),fullPage:true});
  });
}
test('ruta alternativa conserva portada y CSS',async({page})=>{
  await page.goto('/chayai/index.html');
  await expect(page).toHaveTitle(/CHAYAI Resort/);
  await expect(page.locator('.hero')).toHaveCSS('display','grid');
});
