export const dawnRegions = [
  {
    id: 'northern',
    name: 'Northern Circuit',
    country: 'Tanzania',
    peak: [11, 12, 1, 2, 3],
    chorus: { start: '05:40', end: '08:10' },
    highlight: 'Highland endemics and crater-edge flocks.',
  },
  {
    id: 'rift',
    name: 'Great Rift Lakes',
    country: 'Kenya & Tanzania',
    peak: [6, 7, 8, 9, 10],
    chorus: { start: '06:05', end: '08:40' },
    highlight: 'Shorebird corridors and flamingo spectacle.',
  },
  {
    id: 'albertine',
    name: 'Albertine Rift',
    country: 'Uganda',
    peak: [12, 1, 2, 3],
    chorus: { start: '05:55', end: '08:25' },
    highlight: 'Mist-forest specialists and quiet trail species.',
  },
] as const

export const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export const pathModules = [
  {
    id: 'bird-watch',
    label: 'Bird watch dawn',
    days: 1,
    eco: 9,
    type: 'Birding',
  },
  {
    id: 'conservancy',
    label: 'Conservancy day',
    days: 1,
    eco: 10,
    type: 'Conservation',
  },
  {
    id: 'dual-sport',
    label: 'Dual-sport traverse',
    days: 2,
    eco: 6,
    type: 'Motorbike',
  },
  {
    id: 'ridge-hike',
    label: 'Ridge hike',
    days: 2,
    eco: 8,
    type: 'Hiking',
  },
  {
    id: 'water-paddle',
    label: 'Papyrus paddle',
    days: 1,
    eco: 9,
    type: 'Water',
  },
  {
    id: 'village-rest',
    label: 'Village rest day',
    days: 1,
    eco: 8,
    type: 'Culture',
  },
] as const

export const habitatMetrics = [
  { id: 'nests', label: 'Nest sites monitored', value: 186, unit: 'sites' },
  { id: 'hectares', label: 'Habitat under care', value: 4120, unit: 'ha' },
  { id: 'guides', label: 'Local guides trained', value: 47, unit: 'people' },
  { id: 'bookings', label: 'Trips funding stewardship', value: 312, unit: 'trips' },
]

export const speciesSignals = [
  {
    name: 'African Fish Eagle',
    call: 'Piercing lake cry',
    habitat: 'Rift lakes & rivers',
    season: 'Year-round',
    rarity: 'Common',
  },
  {
    name: 'Lilac-breasted Roller',
    call: 'Harsh rolling chatter',
    habitat: 'Open woodland',
    season: 'Peak Jun–Oct',
    rarity: 'Familiar',
  },
  {
    name: 'Grey Crowned Crane',
    call: 'Trumpet over wetlands',
    habitat: 'Marshes & grasslands',
    season: 'Year-round',
    rarity: 'Iconic',
  },
  {
    name: 'Bar-tailed Trogon',
    call: 'Soft forest hoot',
    habitat: 'Albertine forests',
    season: 'Peak Dec–Mar',
    rarity: 'Specialist',
  },
]
