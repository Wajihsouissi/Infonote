const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:5175/',{waitUntil:'networkidle'});
 await page.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';document.documentElement.style.scrollSnapType='none';document.documentElement.setAttribute('data-theme','dark')});
 const sizes=[];
 for(const [w,h] of [[1440,900],[1366,768],[1280,640],[390,844],[320,568]]){
  await page.setViewportSize({width:w,height:h});
  await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
  await page.waitForTimeout(1600);
  const info=await page.evaluate(()=>{
   const c=document.querySelector('.closing-section').getBoundingClientRect(),f=document.querySelector('.closing-footer').getBoundingClientRect();
   return {viewport:[innerWidth,innerHeight],endingHeight:f.bottom-c.top,ctaTop:c.top,footerBottom:f.bottom,overflow:document.documentElement.scrollWidth>innerWidth,progress:getComputedStyle(document.querySelector('.closing-footer')).getPropertyValue('--footer-progress'),letterTransform:getComputedStyle(document.querySelector('.footer-letter')).transform};
  }); sizes.push(info);
  if(info.overflow||info.endingHeight>h+1)throw Error(JSON.stringify(info));
  if(w===1440||w===390||w===320)await page.screenshot({path:`output/closing-review/compact-ending-${w}.png`});
 }
 await page.setViewportSize({width:1440,height:900});
 await page.evaluate(()=>{const f=document.querySelector('.closing-footer');scrollTo(0,scrollY+f.getBoundingClientRect().top-innerHeight*.82)});
 await page.waitForTimeout(150);
 const during=await page.locator('.closing-footer').evaluate(e=>({progress:getComputedStyle(e).getPropertyValue('--footer-progress'),transform:getComputedStyle(e.querySelector('.footer-letter')).transform}));
 await page.screenshot({path:'output/closing-review/footer-scroll-mid.png'});
 await page.evaluate(()=>{document.documentElement.setAttribute('data-theme','light');window.scrollTo(0,document.documentElement.scrollHeight)});
 await page.waitForTimeout(200);
 await page.screenshot({path:'output/closing-review/compact-ending-light.png'});
 await page.emulateMedia({reducedMotion:'reduce'});
 const reduced=await page.locator('.closing-footer').evaluate(e=>({progress:getComputedStyle(e).getPropertyValue('--footer-progress'),scatter:getComputedStyle(e).getPropertyValue('--footer-scatter')}));
 console.log(JSON.stringify({sizes,during,reduced,errors}));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
