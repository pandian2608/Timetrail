import periods from './historicalPeriods.json'
import events from './historicalEvents.json'
import personalities from './personalities.json'
import civilizations from './civilizations.json'
import journeys from './historicalJourneys.json'
import worldMap from './historicalMap.json'

export { periods, events, personalities, civilizations, journeys, worldMap }
export const exploreItems = [...civilizations, ...events, ...personalities]
export const exploreCategories = ['civilizations', 'events', 'personalities', 'inventions', 'wars', 'culture']
