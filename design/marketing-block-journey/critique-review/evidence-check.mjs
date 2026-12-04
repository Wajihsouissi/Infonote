import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { writeFile } from 'node:fs/promises';
const out = new URL('./', import.meta.url);
const browser = await chromium.launch({ headless: true });
const results = [];
for (const [width,height,reducedMotion] of [[320,740,'no-preference'],[768,850,'no-preference'],[320,740,'reduce']]) {
 const page = await browser.newPage({ viewport:{width,height}, reducedMotion });
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:5193/journey'); await page.waitForTimeout(1000);
 const sections = await page.locator('[data-journey-section]').evaluateAll(ns=>ns.map(n=>({i:Number(n.dataset.journeySection),name:n.dataset.section,start:n.offsetTop,height:n.offsetHeight})));
 const checks=[];
 for(const s of sections) for(const fraction of [0,.5]) {
  if(s.i===18&&fraction) continue;
  await page.locator('[data-testid="journey-scroll"]').evaluate((n,v)=>n.scrollTop=v,s.start+s.height*fraction);
  await page.waitForTimeout(75);
  const check=await page.evaluate(()=>{
   const root=document.querySelector('[data-testid="journey-scroll"]'),t=document.querySelector('[data-testid="journey-traveler"]'), r=t.getBoundingClientRect();
   const rect=o=>({x:o.x,y:o.y,width:o.width,height:o.height});
   const intersects=a=>Math.max(0,Math.min(r.right,a.right)-Math.max(r.left,a.left))*Math.max(0,Math.min(r.bottom,a.bottom)-Math.max(r.top,a.top));
   const overlaps=[...document.querySelectorAll('[class*="chapterCopy"] h1,[class*="chapterCopy"] h2,[class*="chapterCopy"] > p,[class*="contextLine"],[class*="methodNote"],[class*="mapProof"]')].map(n=>({text:n.textContent,rect:rect(n.getBoundingClientRect()),area:intersects(n.getBoundingClientRect())})).filter(o=>o.area>0);
   return {scrollTop:root.scrollTop,overflow:root.scrollWidth>root.clientWidth,traveler:rect(r),step:t.dataset.step,overlaps};
  });
  checks.push({section:s.name,fraction,...check});
  if((fraction===.5&&check.overlaps.length)||[0,3,4,9,18].includes(s.i)&&fraction===0) await page.screenshot({path:new URL(`${width}-${reducedMotion}-${s.name}-${fraction}.png`,out).pathname.replace(/^\/(?:([A-Za-z]:))/, '$1')});
 }
 await page.locator('[data-testid="journey-scroll"]').evaluate(n=>n.scrollTop=0); await page.waitForTimeout(100);
 const axe=await new AxeBuilder({page}).withRules(['color-contrast','link-name','button-name','heading-order']).analyze();
 const focus=[];
 for(let i=0;i<6;i++){await page.keyboard.press('Tab');focus.push(await page.evaluate(()=>{const e=document.activeElement,s=getComputedStyle(e),r=e.getBoundingClientRect();return{text:e.textContent.slice(0,70),tag:e.tagName,href:e.getAttribute('href'),outline:s.outline,rect:{x:r.x,y:r.y,width:r.width,height:r.height}}}));}
 results.push({width,height,reducedMotion,checks,axe:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary,related:n.any.map(a=>a.data)}))})),focus,errors});
 await page.close();
}
await browser.close();
await writeFile(new URL('browser-evidence.json',out),JSON.stringify(results,null,2));
console.log(JSON.stringify(results.map(r=>({width:r.width,reducedMotion:r.reducedMotion,overlaps:r.checks.filter(c=>c.overlaps.length).map(c=>({section:c.section,fraction:c.fraction,text:c.overlaps.map(x=>x.text)})),axe:r.axe,focus:r.focus,errors:r.errors})),null,2));
