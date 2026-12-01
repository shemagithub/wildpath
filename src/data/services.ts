import { unsplash } from '../lib/images'

export type ServiceCategory =
  | 'Birding'
  | 'Hiking'
  | 'Motorbiking'
  | 'Tours'
  | 'Water'
  | 'Conservation'

export type Service = {
  id: string
  title: string
  category: ServiceCategory
  summary: string
  detail: string
  duration: string
  group: string
  priceFrom: number
  currency: string
  includes: string[]
  image: string
  related: string[]
}

export const serviceCategories: Array<ServiceCategory | 'All'> = [
  'All',
  'Birding',
  'Hiking',
  'Motorbiking',
  'Tours',
  'Water',
  'Conservation',
]

export const services: Service[] = [
  {
    id: 'dawn-birding-walk',
    title: 'Dawn Birding Walk',
    category: 'Birding',
    summary: 'Guided early-morning bird watching with local naturalists.',
    detail:
      'Meet before first light for a focused birding walk through forest edge and wetland margins. Ideal for first-timers and returning watchers who want a high-quality chorus window.',
    duration: 'Half day',
    group: '2–8 guests',
    priceFrom: 95,
    currency: 'USD',
    includes: ['Local bird guide', 'Binoculars on request', 'Field checklist', 'Tea stop'],
    image: unsplash('photo-1552728089-57bdde30beb3', { w: 1100, q: 70 }),
    related: ['east-africa-birding-circuit', 'habitat-stewardship-day'],
  },
  {
    id: 'east-africa-birding-circuit',
    title: 'East Africa Birding Circuit',
    category: 'Birding',
    summary: 'Multi-day birding across Tanzania, Kenya, and Uganda corridors.',
    detail:
      'A curated birding itinerary through highland forests, rift lakes, and conservancy edges — paced for serious observation with community guides.',
    duration: '5–10 days',
    group: '2–6 guests',
    priceFrom: 1450,
    currency: 'USD',
    includes: ['Expert bird guides', 'Park fees support', 'Lodging coordination', 'Species log'],
    image: unsplash('photo-1444464666168-49d633b86797', { w: 1100, q: 70 }),
    related: ['dawn-birding-walk', 'rift-lakes-tour'],
  },
  {
    id: 'highland-ridge-hike',
    title: 'Highland Ridge Hike',
    category: 'Hiking',
    summary: 'Day hike across ridges, viewpoints, and forest trails.',
    detail:
      'A guided ridge day with steady elevation, bird cliffs, and panoramic stops. Fitness-friendly pacing with local porters available on request.',
    duration: '1 day',
    group: '2–10 guests',
    priceFrom: 120,
    currency: 'USD',
    includes: ['Mountain guide', 'Trail permits support', 'Packed lunch', 'Safety briefing'],
    image: unsplash('photo-1464822759023-fed622ff2c3b', { w: 1100, q: 70 }),
    related: ['multi-day-trek', 'village-culture-tour'],
  },
  {
    id: 'multi-day-trek',
    title: 'Multi-Day Trek Expedition',
    category: 'Hiking',
    summary: 'Overnight trekking through crater forests and highland camps.',
    detail:
      'Camp-supported trekking with community crews, dawn birding options, and carefully chosen low-impact routes.',
    duration: '3–6 days',
    group: '2–8 guests',
    priceFrom: 680,
    currency: 'USD',
    includes: ['Guides & porters', 'Camping support', 'Meals on trail', 'Route planning'],
    image: unsplash('photo-1470071459604-3b5ec3a7fe05', { w: 1100, q: 70 }),
    related: ['highland-ridge-hike', 'habitat-stewardship-day'],
  },
  {
    id: 'dual-sport-traverse',
    title: 'Dual-Sport Motorbike Traverse',
    category: 'Motorbiking',
    summary: 'Supported dirt-track riding between villages and wild viewpoints.',
    detail:
      'Dual-sport adventure with local ride leaders, safety briefings, and scenic stops that connect culture, craft, and open landscape.',
    duration: '2–4 days',
    group: '2–6 riders',
    priceFrom: 520,
    currency: 'USD',
    includes: ['Ride leader', 'Support vehicle option', 'Safety gear guidance', 'Fuel planning'],
    image: unsplash('photo-1558981806-ec527fa84c39', { w: 1100, q: 70 }),
    related: ['highland-ridge-hike', 'village-culture-tour'],
  },
  {
    id: 'day-ride-scout',
    title: 'Day Ride Scout',
    category: 'Motorbiking',
    summary: 'One-day motorbike scout on highland and farm tracks.',
    detail:
      'A shorter ride for guests who want the motorbike experience without a multi-day commitment — still guided, scenic, and community-linked.',
    duration: '1 day',
    group: '2–6 riders',
    priceFrom: 180,
    currency: 'USD',
    includes: ['Local ride guide', 'Route briefing', 'Rest stops', 'Photo points'],
    image: unsplash('photo-1558981359-219d6364c9c8', { w: 1100, q: 70 }),
    related: ['dual-sport-traverse', 'rift-lakes-tour'],
  },
  {
    id: 'rift-lakes-tour',
    title: 'Rift Lakes Nature Tour',
    category: 'Tours',
    summary: 'Guided tour of rift lake shores, wetlands, and bird colonies.',
    detail:
      'A full interpretive tour combining easy walking, lakeside observation, and cultural context — strong for mixed groups and families.',
    duration: '1–2 days',
    group: '2–12 guests',
    priceFrom: 160,
    currency: 'USD',
    includes: ['Tour guide', 'Transport coordination', 'Entry support', 'Picnic option'],
    image: unsplash('photo-1489392191049-fc10c97e64b6', { w: 1100, q: 70 }),
    related: ['dawn-birding-walk', 'papyrus-paddle'],
  },
  {
    id: 'village-culture-tour',
    title: 'Village & Craft Tour',
    category: 'Tours',
    summary: 'Community-hosted tour of villages, craft, and trail culture.',
    detail:
      'Meet makers and hosts along WildPath corridors. A softer adventure day that pairs well with hiking or birding itineraries.',
    duration: 'Half–full day',
    group: '2–10 guests',
    priceFrom: 85,
    currency: 'USD',
    includes: ['Community host', 'Craft visit', 'Shared meal option', 'Translator support'],
    image: unsplash('photo-1547471080-7cc2caa01a7e', { w: 1100, q: 70 }),
    related: ['highland-ridge-hike', 'habitat-stewardship-day'],
  },
  {
    id: 'papyrus-paddle',
    title: 'Papyrus Channel Paddle',
    category: 'Water',
    summary: 'Kayak or canoe through quiet papyrus channels and bird shores.',
    detail:
      'Soft water adventure with ecological briefing, shoreline birdwatching, and calm-bay paddling suitable for beginners.',
    duration: 'Half day',
    group: '2–8 guests',
    priceFrom: 110,
    currency: 'USD',
    includes: ['Kayak/canoe', 'Paddle guide', 'Life jackets', 'Wetland briefing'],
    image: unsplash('photo-1544551763-46a013bb70d5', { w: 1100, q: 70 }),
    related: ['rift-lakes-tour', 'dawn-birding-walk'],
  },
  {
    id: 'lakeside-water-day',
    title: 'Lakeside Water Day',
    category: 'Water',
    summary: 'Mixed water-based activities with shoreline exploration.',
    detail:
      'Combine paddling, shoreline walks, and quiet observation time. Built for guests who want water adventure without technical difficulty.',
    duration: '1 day',
    group: '2–10 guests',
    priceFrom: 150,
    currency: 'USD',
    includes: ['Guide team', 'Water craft', 'Shore picnic', 'Safety kit'],
    image: unsplash('photo-1507525428034-b723cf961d3e', { w: 1100, q: 70 }),
    related: ['papyrus-paddle', 'rift-lakes-tour'],
  },
  {
    id: 'habitat-stewardship-day',
    title: 'Habitat Stewardship Day',
    category: 'Conservation',
    summary: 'Join monitoring and habitat care with conservancy partners.',
    detail:
      'A hands-on conservation day: nest-site awareness, guided observation ethics, and support for community habitat work funded by tourism.',
    duration: '1 day',
    group: '2–8 guests',
    priceFrom: 130,
    currency: 'USD',
    includes: ['Naturalist mentor', 'Field tools intro', 'Conservancy visit', 'Impact summary'],
    image: unsplash('photo-1516426122078-c23e76319801', { w: 1100, q: 70 }),
    related: ['dawn-birding-walk', 'east-africa-birding-circuit'],
  },
  {
    id: 'custom-mixed-safari',
    title: 'Custom Mixed Adventure',
    category: 'Tours',
    summary: 'Combine birding, hiking, motorbiking, water, and tours into one trip.',
    detail:
      'Our signature mixed adventure — we weave your preferred services into a clear day-by-day plan with guides, pacing, and conservation support built in.',
    duration: 'Flexible',
    group: 'Private / small group',
    priceFrom: 390,
    currency: 'USD',
    includes: ['Custom planning', 'Mixed guides', 'Flexible pacing', 'Booking concierge'],
    image: unsplash('photo-1516426122078-c23e76319801', { w: 1100, q: 70 }),
    related: ['dual-sport-traverse', 'east-africa-birding-circuit', 'multi-day-trek'],
  },
]

export function getServiceById(id: string) {
  return services.find((service) => service.id === id)
}

export function getRelatedServices(service: Service) {
  return service.related
    .map((id) => getServiceById(id))
    .filter((item): item is Service => Boolean(item))
}
