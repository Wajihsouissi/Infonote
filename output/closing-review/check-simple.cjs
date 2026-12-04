const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:5175/',{waitUntil:'networkidle'});
 await page.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';document.documentElement.style.scrollSnapType='none';document.documentElement.setAttribute('data-theme','dark');document.querySelector('#your-next-idea').scrollIntoView();});
 await page.waitForTimeout(1700);
 const desktop=await page.locator('#your-next-idea').evaluate(e=>({height:e.getBoundingClientRect().height,images:e.querySelectorAll('img,svg:not(button svg)').length,background:getComputedStyle(e).backgroundColor,border:getComputedStyle(e).borderWidth,words:e.querySelectorAll('.closing-reveal-word').length}));
 await page.locator('#your-next-idea').screenshot({path:'output/closing-review/simple-desktop.png'});
 for (const width of [390,320]) {
  await page.setViewportSize({width,height:844});
  await page.locator('#your-next-idea').scrollIntoViewIfNeeded();
  await page.locator('#your-next-idea').screenshot({path:`output/closing-review/simple-mobile-${width}.png`});
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  if(overflow) throw Error('Overflow '+width);
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 const reduced=await page.locator('.closing-reveal-word').first().evaluate(e=>({animation:getComputedStyle(e).animationName,opacity:getComputedStyle(e).opacity}));
 await page.route('**/signup',route=>route.fulfill({body:'Waitlist destination verified',contentType:'text/html'}));
 await page.locator('.closing-action button').click();
 await page.waitForURL('**/signup');
 console.log(JSON.stringify({desktop,reduced,ctaDestination:page.url(),errors}));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
