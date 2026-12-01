import { unsplash } from '../lib/images'

export const company = {
  name: 'WildPath',
  tag: 'Eco-Ventures',
  fullName: 'WildPath Eco-Ventures',
  tagline: 'Wild trails. Living skies. Shared stewardship.',
  email: 'hello@wildpatheco.com',
  phone: '+255 700 000 000',
  location: 'Arusha · East Africa',
}

export const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Adventures', href: '/adventures' },
  { label: 'Birding', href: '/birding' },
  { label: 'Articles', href: '/articles' },
  { label: 'Conservation', href: '/conservation' },
  { label: 'Contact', href: '/contact' },
]

export const adventures = [
  {
    id: 'birding',
    title: 'Bird Watching & Conservation',
    summary:
      'Guided birding walks with local naturalists, focused on habitat care and community-led conservation.',
    detail:
      'From highland forests to wetland edges, we track seasonal migrations, nest sites, and endemic species while supporting protection programs that keep these landscapes thriving.',
    image: unsplash('photo-1552728089-57bdde30beb3', { w: 1100, q: 70 }),
    accent: 'Canopy',
  },
  {
    id: 'east-africa',
    title: 'Birding East Africa',
    summary:
      'Multi-day routes across Tanzania, Kenya, and Uganda — hotspots for endemics and migratory spectacle.',
    detail:
      'Custom itineraries through national parks, community conservancies, and lesser-known corridors where East Africa’s avian diversity is richest.',
    image: unsplash('photo-1444464666168-49d633b86797', { w: 1100, q: 70 }),
    accent: 'Horizon',
  },
  {
    id: 'motorbike',
    title: 'Motorbiking Adventures',
    summary:
      'Dirt tracks and highland roads that connect villages, viewpoints, and remote trailheads.',
    detail:
      'Supported dual-sport rides with local guides, safety briefings, and stops that highlight culture, craft, and wild scenery between destinations.',
    image: unsplash('photo-1558981806-ec527fa84c39', { w: 1100, q: 70 }),
    accent: 'Trail',
  },
  {
    id: 'hiking',
    title: 'Hiking Expeditions',
    summary:
      'Day hikes and multi-day treks through forests, ridges, and crater landscapes.',
    detail:
      'Routes shaped for fitness and curiosity — waterfalls, bird cliffs, and summit dawns with porters and guides from nearby communities.',
    image: unsplash('photo-1464822759023-fed622ff2c3b', { w: 1100, q: 70 }),
    accent: 'Ridge',
  },
  {
    id: 'water',
    title: 'Water-Based Activities',
    summary:
      'Kayaking, canoeing, and lakeside exploration on East Africa’s quiet waters.',
    detail:
      'Paddle through papyrus channels, shoreline bird colonies, and calm bays — soft adventure with a strong ecological focus.',
    image: unsplash('photo-1507525428034-b723cf961d3e', { w: 1100, q: 70 }),
    accent: 'Current',
  },
]

export const destinations = [
  {
    name: 'Northern Circuit',
    place: 'Tanzania',
    note: 'Crater forests, highland grasslands, and Rift Valley lakes.',
    image: unsplash('photo-1516426122078-c23e76319801', { w: 480, h: 360, q: 68 }),
  },
  {
    name: 'Great Rift Lakes',
    place: 'Kenya & Tanzania',
    note: 'Flamingo shores, papyrus wetlands, and dawn bird choruses.',
    image: unsplash('photo-1489392191049-fc10c97e64b6', { w: 480, h: 360, q: 68 }),
  },
  {
    name: 'Albertine Rift',
    place: 'Uganda',
    note: 'Mist forests and endemic highland species along quiet trails.',
    image: unsplash('photo-1547471080-7cc2caa01a7e', { w: 480, h: 360, q: 68 }),
  },
]

export const conservationPoints = [
  {
    title: 'Community guides',
    text: 'We hire and train local naturalists so tourism income stays where the habitats are protected.',
  },
  {
    title: 'Low-impact routes',
    text: 'Group sizes, trail choices, and water access are planned to reduce disturbance to nesting and feeding grounds.',
  },
  {
    title: 'Habitat support',
    text: 'A portion of every booking supports bird monitoring and habitat restoration with partner conservancies.',
  },
]
