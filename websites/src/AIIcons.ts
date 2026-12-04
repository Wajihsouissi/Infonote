import { makeIcon } from '../../beta/src/shared/icons/createIcon';
import glyphs from './assets/ai-solar-glyphs.json';

// Exact Solar Bold Duotone bodies from the app's solarBodies.json. Keep the
// website's subset small and use the app's native duotone/gradient renderer.
export const AudienceIcon = makeIcon('SolarAudience', glyphs['users-group-rounded']);
export const LaunchIcon = makeIcon('SolarLaunch', glyphs['rocket-2']);
export { Layers as CollectionIcon } from '../../beta/src/shared/icons';
