import { useEffect, useState } from 'react';
import { Moon, Sun } from '../../beta/src/shared/icons';
import { originFromEvent, runThemeTransition } from '../../beta/src/utils/themeTransition';

type Theme = 'dark'|'light';
const key='chnkit-site-theme';
const currentTheme=():Theme=>document.documentElement.dataset.theme === 'light'?'light':'dark';

export function ThemeToggle() {
  const [theme,setTheme]=useState<Theme>(currentTheme);
  function apply(next:Theme) {
    document.documentElement.dataset.theme=next;
    setTheme(next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',getComputedStyle(document.documentElement).getPropertyValue('--bg-base').trim());
  }
  useEffect(()=>{
    const preference=window.matchMedia('(prefers-color-scheme: light)');
    const sync=()=>{try { const saved=localStorage.getItem(key);apply(saved==='light'||saved==='dark'?saved:preference.matches?'light':'dark'); } catch { apply(preference.matches?'light':'dark'); }};
    const storage=(event:StorageEvent)=>{if(event.key===key)sync();};
    preference.addEventListener('change',sync);
    window.addEventListener('storage',storage);
    return ()=>{preference.removeEventListener('change',sync);window.removeEventListener('storage',storage);};
  },[]);
  const Icon=theme==='dark'?Sun:Moon;
  return <button className="theme-toggle" type="button" aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode`} title={`Switch to ${theme==='dark'?'light':'dark'} mode`} onClick={event=>{
    const next=currentTheme()==='dark'?'light':'dark';
    runThemeTransition(()=>{apply(next);try {localStorage.setItem(key,next);}catch {/* The current session still switches when storage is unavailable. */}},originFromEvent(event));
  }}><Icon size={18}/></button>;
}
