// Central image registry. Photos live in ./photos/<key>.webp (Wikimedia Commons; see credits.json).
// A key without a photo falls back to the built-in SVG artwork (icon + tone) in SmartImage.
// Localized alt text for every photo is in alt.json. To replace a photo, drop a new <key>.webp in ./photos.
import alt from './alt.json'
import credits from './credits.json'

const photos = import.meta.glob('./photos/*.webp', { eager: true, query: '?url', import: 'default' })
const images = {
  hero: { icon: 'Landmark', tone: 'gold' },
  'period-ancient': { icon: 'Pyramid', tone: 'gold' },
  'period-classical': { icon: 'Columns3', tone: 'blue' },
  'period-medieval': { icon: 'Castle', tone: 'gold' },
  'period-renaissance': { icon: 'Palette', tone: 'blue' },
  'period-industrial': { icon: 'Factory', tone: 'gold' },
  'period-modern': { icon: 'Rocket', tone: 'blue' },
  'civ-egypt': { icon: 'Pyramid', tone: 'gold' },
  'civ-indus': { icon: 'Building2', tone: 'gold' },
  'civ-mesopotamia': { icon: 'ScrollText', tone: 'gold' },
  'civ-greece': { icon: 'Columns3', tone: 'blue' },
  'civ-rome': { icon: 'Landmark', tone: 'gold' },
  'civ-chola': { icon: 'Landmark', tone: 'blue' },
  'civ-maya': { icon: 'Mountain', tone: 'gold' },
  'event-parthenon': { icon: 'Columns3', tone: 'blue' },
  'event-qin': { icon: 'Swords', tone: 'gold' },
  'event-rome-fall': { icon: 'Swords', tone: 'blue' },
  'event-brihadeeswarar': { icon: 'Landmark', tone: 'gold' },
  'event-magna-carta': { icon: 'ScrollText', tone: 'blue' },
  'event-printing': { icon: 'BookOpen', tone: 'gold' },
  'event-voyage': { icon: 'Ship', tone: 'blue' },
  'event-principia': { icon: 'Orbit', tone: 'gold' },
  'event-steam': { icon: 'Cog', tone: 'blue' },
  'event-revolution': { icon: 'Flag', tone: 'gold' },
  'event-waterloo': { icon: 'Swords', tone: 'blue' },
  'event-independence': { icon: 'Flag', tone: 'gold' },
  'event-moon': { icon: 'Moon', tone: 'blue' },
  'person-ashoka': { icon: 'Crown', tone: 'gold' },
  'person-cleopatra': { icon: 'Crown', tone: 'blue' },
  'person-thiruvalluvar': { icon: 'Feather', tone: 'gold' },
  'person-raja-raja': { icon: 'Crown', tone: 'blue' },
  'person-leonardo': { icon: 'Brush', tone: 'gold' },
  'person-newton': { icon: 'Orbit', tone: 'blue' },
  'person-curie': { icon: 'FlaskConical', tone: 'gold' },
  'person-gandhi': { icon: 'Users', tone: 'blue' },
}

export const getImage = (key) => {
  const entry = images[key] || { icon: 'Hourglass', tone: 'gold' }
  return { ...entry, src: photos[`./photos/${key}.webp`] }
}

export const heroSources = {
  src: photos['./photos/hero.webp'],
  srcSet: `${photos['./photos/hero-sm.webp']} 800w, ${photos['./photos/hero.webp']} 1600w`,
}

export const photoAlt = (key, lang) => alt[key]?.[lang] || alt[key]?.en || ''
export const photoCredit = (key) => credits[key]
export const allCredits = credits
export default images
