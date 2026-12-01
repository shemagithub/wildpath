import { unsplash } from '../lib/images'

export type Article = {
  id: string
  title: string
  excerpt: string
  category: string
  readMinutes: number
  date: string
  image: string
  body: string[]
}

export const articles: Article[] = [
  {
    id: 'reading-the-dawn-chorus',
    title: 'Reading the dawn chorus in East Africa',
    excerpt:
      'How WildPath guides time first light, wind, and habitat edges so guests meet birds when the forest is loudest.',
    category: 'Birding',
    readMinutes: 6,
    date: '2026-02-12',
    image: unsplash('photo-1444464666168-49d633b86797', { w: 1200, q: 70 }),
    body: [
      'Before binoculars come out, we listen. The first fifteen minutes after civil dawn often decide the quality of a birding morning — especially along highland forest edges and papyrus margins.',
      'Our Dawn Index is built from those field habits: corridor, season, and expected chorus windows. Guests who arrive ready for quiet movement hear more than those who rush the trailhead.',
      'On Northern Circuit mornings we favor ridge-shadow valleys where calls carry. On rift lakes we watch shoreline wind; still water means clearer sightlines for rollers, eagles, and waders.',
      'The practical takeaway is simple: pace is a conservation tool. Smaller groups, slower approaches, and local guides who know nest buffers keep spectacle from becoming disturbance.',
    ],
  },
  {
    id: 'dual-sport-with-soft-landing',
    title: 'Dual-sport riding with a soft landing',
    excerpt:
      'Motorbike adventure can still respect villages, wildlife corridors, and the people who host the route.',
    category: 'Motorbiking',
    readMinutes: 5,
    date: '2026-01-28',
    image: unsplash('photo-1558981806-ec527fa84c39', { w: 1200, q: 70 }),
    body: [
      'A WildPath ride is not a race line. We plan dual-sport days around village rest points, craft stops, and viewpoints that reward patience more than speed.',
      'Support vehicles and ride leaders keep groups coherent on farm tracks and highland dirt. That structure lets riders enjoy scenery without turning every crossing into a scramble.',
      'When a route brushes a birding corridor, we slow intentionally. Dust, noise, and abrupt stops near wetlands are managed with briefings before engines start.',
      'Guests often combine a day ride with a dawn birding walk the next morning — wheels and wings as chapters of one journey, not competing products.',
    ],
  },
  {
    id: 'ridge-lines-and-waterfalls',
    title: 'Ridge lines, waterfalls, and honest pacing',
    excerpt:
      'Hiking days that feel epic without punishing mixed-fitness groups — and without cutting new scars into the hillside.',
    category: 'Hiking',
    readMinutes: 5,
    date: '2025-12-09',
    image: unsplash('photo-1464822759023-fed622ff2c3b', { w: 1200, q: 70 }),
    body: [
      'Highland ridges look inviting from the valley floor. On the ground, weather, footing, and bird cliffs ask for humility. We build day hikes with clear turnaround times and water points.',
      'Porters and local guides make multi-day treks possible for more guests while keeping camp impact low. Existing trails and community agreements come before “secret shortcuts.”',
      'Waterfalls and mist forests are highlights — and nesting seasons sometimes mean we choose an alternate spur. Flexibility is part of the adventure, not a failure of the plan.',
      'If you want more elevation, we extend. If you want more birding, we linger. The ridge is a stage; your pace writes the scene.',
    ],
  },
  {
    id: 'papyrus-ethics',
    title: 'Papyrus ethics: paddling without pushing wildlife',
    excerpt:
      'Quiet water days done right — life jackets on, voices low, and channels treated as living habitat.',
    category: 'Water',
    readMinutes: 4,
    date: '2025-11-18',
    image: unsplash('photo-1544551763-46a013bb70d5', { w: 1200, q: 70 }),
    body: [
      'Papyrus channels look like corridors made for exploration. They are also feeding and roosting habitat. Our paddle briefings start with distance, approach angles, and when to simply watch.',
      'Beginners are welcome. Craft choice, guide placement, and calm-bay options keep the day soft while still feeling wild.',
      'Pairing a paddle with a rift lakes tour gives context: birds seen from the water often reappear later from a shoreline hide with different behavior.',
      'Leave-no-trace on water means more than packing wrappers. It means not chasing photographs into a reed bed that needs rest.',
    ],
  },
  {
    id: 'tourism-that-funds-nests',
    title: 'Tourism that funds nests, not just photos',
    excerpt:
      'How booking a WildPath day connects to monitoring, guide training, and habitat care you can actually track.',
    category: 'Conservation',
    readMinutes: 7,
    date: '2025-10-03',
    image: unsplash('photo-1516426122078-c23e76319801', { w: 1200, q: 70 }),
    body: [
      'Guests often ask where the money goes. Habitat Pulse is our answer in motion: monitored sites, trained guides, hectares under care, and trips that fund stewardship.',
      'A stewardship day puts visitors beside naturalists — learning nest buffers, observation ethics, and why group size matters as much as binocular quality.',
      'Community employment is not a slogan here; it is the operating model. Local guides keep knowledge in place and income near the habitats guests come to see.',
      'When you book birding, hiking, or a mixed custom adventure, you are also buying continuity for the places that make those days possible.',
    ],
  },
  {
    id: 'weaving-a-mixed-week',
    title: 'Weaving a mixed week: birds, bikes, and water',
    excerpt:
      'A sample WildPath week built with Path Weaver — and why mixed itineraries feel more memorable than single-activity packages.',
    category: 'Tours',
    readMinutes: 6,
    date: '2025-09-14',
    image: unsplash('photo-1489392191049-fc10c97e64b6', { w: 1200, q: 70 }),
    body: [
      'Day one: dawn birding. Day two: ridge hike. Day three: dual-sport scout. Day four: papyrus paddle. The sequence matters — recovery, contrast, and habitat variety.',
      'Path Weaver lets you test that sequence before you enquire. Eco scores and day counts stay visible so ambition does not outrun energy or ethics.',
      'Mixed weeks also help communities: craft visits and village rest days sit naturally between harder physical chapters.',
      'Send the woven path from the tool into Contact, and our desk refines dates, lodges, and park logistics around your draft.',
    ],
  },
]

export function getArticleById(id: string) {
  return articles.find((article) => article.id === id)
}
