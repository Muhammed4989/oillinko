/* eslint-disable @typescript-eslint/no-require-imports -- Optional browser QA uses an external Playwright installation, not a site dependency. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require(process.argv[3]||'playwright');
async function main(){const base=process.argv[2]||'http://localhost:3000';const browser=await chromium.launch({channel:process.argv[4]||'msedge',headless:true});
 const output=path.resolve(process.argv[5] || path.join('..','blog-qa'));fs.mkdirSync(output,{recursive:true});
 try{
 for(const viewport of [{width:1365,height:900},{width:390,height:844},{width:320,height:740}]){
 const context=await browser.newContext({viewport,javaScriptEnabled:false,isMobile:viewport.width<500,hasTouch:viewport.width<500});const page=await context.newPage();
 const url='/blog/category/oil-and-gas-equipment/pumps-rotating-equipment';await page.goto(base+url);const guide=page.locator('[data-category-guide]');
 assert(await guide.isVisible());
 assert((await guide.locator('p[data-guide-paragraph]').count())>=8);
 assert((await guide.locator('a').count())>3);
 // Guides are always readable. Only the navigation branches collapse.
 const nav=page.getByRole('navigation',{name:'Blog hierarchy'});
 const current=nav.locator('a[aria-current="page"]');
 assert.equal(await current.getAttribute('href'),url);
 const details=current.locator('..').locator(':scope > details');
 const summary=details.locator(':scope > summary');
 assert.equal(await summary.locator('a').count(),0);
 assert(await details.evaluate(el=>el.open));
 await summary.focus();await page.keyboard.press('Enter');assert(!(await details.evaluate(el=>el.open)));
 await page.keyboard.press('Space');assert(await details.evaluate(el=>el.open));
 if(viewport.width<500)await summary.tap();else await summary.click();
 assert(!(await details.evaluate(el=>el.open)));
 assert(await guide.locator('p[data-guide-paragraph]').first().isVisible());
 await page.screenshot({path:path.join(output,`category-closed-${viewport.width}.png`),fullPage:false});
 await summary.click();assert(await details.evaluate(el=>el.open));
 await page.screenshot({path:path.join(output,`category-open-${viewport.width}.png`),fullPage:false});
 const metrics=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,introHeight:document.querySelector('[data-category-intro]').getBoundingClientRect().height,lineHeight:parseFloat(getComputedStyle(document.querySelector('[data-category-intro]')).lineHeight)}));
 assert(metrics.scroll<=metrics.width,JSON.stringify(metrics));assert(metrics.introHeight<=metrics.lineHeight*2+1,JSON.stringify(metrics));
 await page.locator('[data-post-card]').first().click();const breadcrumbs=page.locator('nav[aria-label="Breadcrumb"]');assert.equal(await breadcrumbs.locator('a').count(),3);assert.equal(await page.locator('h1').count(),1);assert(await page.locator('section').filter({has:page.getByRole('heading',{name:'Related reading',exact:true})}).count());if(viewport.width>1000)assert((await page.locator('#post-content').boundingBox()).width>600,'Article must retain its reading width without JS');await page.screenshot({path:path.join(output,`article-${viewport.width}.png`),fullPage:false});
 await breadcrumbs.getByRole('link',{name:'Pumps & Rotating Equipment',exact:true}).click();assert.equal(new URL(page.url()).pathname,url);
 await page.goto(base+'/blog');await page.getByRole('searchbox').fill('API 610');await page.getByLabel('Topic',{exact:true}).selectOption('pumps-rotating-equipment');await page.getByRole('button',{name:'Search',exact:true}).click();assert.equal(new URL(page.url()).searchParams.get('category'),'pumps-rotating-equipment');assert.equal(new URL(page.url()).searchParams.get('q'),'API 610');assert((await page.locator('[data-post-card]').count())>0);await page.reload();assert.equal(await page.getByRole('searchbox').inputValue(),'API 610');
 await context.close();console.log(`PASS ${viewport.width}px: no-JavaScript HTML, Enter/Space, ${viewport.width<500?'touch':'mouse'}, two-line introduction, layout, article breadcrumbs, GET search and reload`);
 }
 const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'/blog');const nav=page.getByRole('navigation',{name:'Blog hierarchy'});
 const branch=nav.locator('details').first();
 await branch.locator(':scope > summary').click();
 assert(await branch.evaluate(el=>el.open));
 await nav.getByRole('link',{name:'Oil & Gas Equipment',exact:true}).click();
 await page.waitForURL(base+'/blog/category/oil-and-gas-equipment');
 assert(await page.locator('main [data-category-guide]').isVisible());
 const active=nav.locator('a[aria-current="page"]');
 assert.equal(await active.getAttribute('href'),'/blog/category/oil-and-gas-equipment');
 assert(await active.locator('..').locator(':scope > details').evaluate(el=>el.open));
 assert.deepEqual(errors,[]);await context.close();console.log('PASS hydrated navigation and disclosure; no browser runtime errors');
 }finally{await browser.close();}}
main().catch(e=>{console.error(e);process.exitCode=1;});
