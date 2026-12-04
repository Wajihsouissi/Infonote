import { useId } from 'react';
import type { LucideIcon } from '../../beta/src/shared/icons';

/** A quiet, decorative copy of the app's own icon behind each illustration. */
export function FeatureGhostIcon({ icon: Icon }: { icon: LucideIcon }) {
  const id = `feature-ghost-${useId().replace(/:/g, '')}`;

  return <div className="feature-ghost-backdrop" aria-hidden="true">
    <svg viewBox="0 0 240 240" className="feature-ghost-svg" focusable="false">
      <defs>
        <mask id={`${id}-shape`} x="0" y="0" width="240" height="240" maskUnits="userSpaceOnUse" style={{ maskType: 'alpha' }}>
          <g transform="translate(18,18)"><Icon size={204} color="#fff"/></g>
        </mask>
        <linearGradient id={`${id}-face`} x1="0" y1="0" x2=".15" y2="1" colorInterpolation="sRGB">
          <stop stopColor="var(--feature-ghost-top, #777777)" stopOpacity=".7"/>
          <stop offset=".5" stopColor="var(--feature-ghost-middle, #434343)" stopOpacity=".7"/>
          <stop offset="1" stopColor="var(--feature-ghost-bottom, #272727)" stopOpacity=".55"/>
        </linearGradient>
        <linearGradient id={`${id}-light`}>
          <stop stopColor="var(--text-main)" stopOpacity="0"/>
          <stop offset=".5" stopColor="var(--text-main)" stopOpacity=".12"/>
          <stop offset="1" stopColor="var(--text-main)" stopOpacity="0"/>
        </linearGradient>
        <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="160%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="9" stdDeviation="7" floodColor="var(--site-shadow)" floodOpacity=".45"/>
        </filter>
      </defs>
      <g filter={`url(#${id}-shadow)`}>
        <g mask={`url(#${id}-shape)`}>
          <rect width="240" height="240" fill={`url(#${id}-face)`}/>
          <rect className="bento-motion feature-ghost-sheen" x="-100" width="100" height="240" fill={`url(#${id}-light)`}/>
        </g>
      </g>
    </svg>
  </div>;
}
