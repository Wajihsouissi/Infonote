/** User pause returns the authored timeline to its first frame. */
export function setIllustrationPaused(root:Element|null,paused:boolean) {
  root?.getAnimations({subtree:true}).forEach(animation=>{
    if(paused){animation.pause();animation.currentTime=0;}
    else animation.play();
  });
}
