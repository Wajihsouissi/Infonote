async page => {
 await page.bringToFront();
 await page.locator('.method-visual').nth(2).evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
 const samples=[];
 for(let i=0;i<5;i++){
   await page.waitForTimeout(500);
   samples.push(await page.locator('.zettel-extracted-note').evaluate(el => ({wall:performance.now(),animations:el.getAnimations().map(a=>({name:a.animationName,time:a.currentTime,start:a.startTime,timeline:a.timeline.currentTime,state:a.playState})),css:getComputedStyle(el).animationPlayState,visible:el.closest('.method-visual').hasAttribute('data-in-view'),rect:el.getBoundingClientRect().toJSON()})));
 }
 return samples;
}
