import bcrypt from 'bcryptjs'
import type { RowDataPacket } from 'mysql2/promise'
import { config } from '../config.js'
import { execute, queryOne } from './client.js'

function u(id: string, w = 1100, q = 70) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}&fm=webp`
}

const now = () => new Date().toISOString()

async function count(table: string) {
  const row = await queryOne<RowDataPacket & { c: number }>(`SELECT COUNT(*) AS c FROM ${table}`)
  return Number(row?.c || 0)
}

export async function seedDatabase() {
  if ((await count('admins')) === 0) {
    await execute('INSERT INTO admins (username, password_hash, created_at) VALUES (?, ?, ?)', [
      config.adminUser,
      bcrypt.hashSync(config.adminPass, 10),
      now(),
    ])
  }

  if ((await count('services')) === 0) await seedServices()
  if ((await count('articles')) === 0) await seedArticles()
  if ((await count('site_settings')) === 0) await seedSettings()
  if ((await count('adventures')) === 0) await seedAdventures()
  if ((await count('destinations')) === 0) await seedDestinations()
  if ((await count('conservation_points')) === 0) await seedConservation()
  if ((await count('dawn_regions')) === 0) await seedDawn()
  if ((await count('species_signals')) === 0) await seedSpecies()
  if ((await count('habitat_metrics')) === 0) await seedHabitat()
  if ((await count('path_modules')) === 0) await seedPathModules()

  if ((await count('system_flags')) === 0) {
    const stamp = now()
    for (const key of [
      'trail_whisper',
      'path_weaver',
      'dawn_index',
      'habitat_pulse',
      'public_booking',
      'public_contact',
    ]) {
      await execute('INSERT INTO system_flags (`key`, enabled, updated_at) VALUES (?, 1, ?)', [
        key,
        stamp,
      ])
    }
  }
}

async function seedServices() {
  const stamp = now()
  const rows: Array<[string, string, string, string, string, string, string, number, string, string[], string, string[]]> = [
    ['dawn-birding-walk', 'Dawn Birding Walk', 'Birding', 'Guided early-morning bird watching with local naturalists.', 'Meet before first light for a focused birding walk through forest edge and wetland margins. Ideal for first-timers and returning watchers who want a high-quality chorus window.', 'Half day', '2–8 guests', 95, 'USD', ['Local bird guide', 'Binoculars on request', 'Field checklist', 'Tea stop'], u('photo-1552728089-57bdde30beb3'), ['east-africa-birding-circuit', 'habitat-stewardship-day']],
    ['east-africa-birding-circuit', 'East Africa Birding Circuit', 'Birding', 'Multi-day birding across Tanzania, Kenya, and Uganda corridors.', 'A curated birding itinerary through highland forests, rift lakes, and conservancy edges — paced for serious observation with community guides.', '5–10 days', '2–6 guests', 1450, 'USD', ['Expert bird guides', 'Park fees support', 'Lodging coordination', 'Species log'], u('photo-1444464666168-49d633b86797'), ['dawn-birding-walk', 'rift-lakes-tour']],
    ['highland-ridge-hike', 'Highland Ridge Hike', 'Hiking', 'Day hike across ridges, viewpoints, and forest trails.', 'A guided ridge day with steady elevation, bird cliffs, and panoramic stops. Fitness-friendly pacing with local porters available on request.', '1 day', '2–10 guests', 120, 'USD', ['Mountain guide', 'Trail permits support', 'Packed lunch', 'Safety briefing'], u('photo-1464822759023-fed622ff2c3b'), ['multi-day-trek', 'village-culture-tour']],
    ['multi-day-trek', 'Multi-Day Trek Expedition', 'Hiking', 'Overnight trekking through crater forests and highland camps.', 'Camp-supported trekking with community crews, dawn birding options, and carefully chosen low-impact routes.', '3–6 days', '2–8 guests', 680, 'USD', ['Guides & porters', 'Camping support', 'Meals on trail', 'Route planning'], u('photo-1470071459604-3b5ec3a7fe05'), ['highland-ridge-hike', 'habitat-stewardship-day']],
    ['dual-sport-traverse', 'Dual-Sport Motorbike Traverse', 'Motorbiking', 'Supported dirt-track riding between villages and wild viewpoints.', 'Dual-sport adventure with local ride leaders, safety briefings, and scenic stops that connect culture, craft, and open landscape.', '2–4 days', '2–6 riders', 520, 'USD', ['Ride leader', 'Support vehicle option', 'Safety gear guidance', 'Fuel planning'], u('photo-1558981806-ec527fa84c39'), ['highland-ridge-hike', 'village-culture-tour']],
    ['day-ride-scout', 'Day Ride Scout', 'Motorbiking', 'One-day motorbike scout on highland and farm tracks.', 'A shorter ride for guests who want the motorbike experience without a multi-day commitment — still guided, scenic, and community-linked.', '1 day', '2–6 riders', 180, 'USD', ['Local ride guide', 'Route briefing', 'Rest stops', 'Photo points'], u('photo-1558981359-219d6364c9c8'), ['dual-sport-traverse', 'rift-lakes-tour']],
    ['rift-lakes-tour', 'Rift Lakes Nature Tour', 'Tours', 'Guided tour of rift lake shores, wetlands, and bird colonies.', 'A full interpretive tour combining easy walking, lakeside observation, and cultural context — strong for mixed groups and families.', '1–2 days', '2–12 guests', 160, 'USD', ['Tour guide', 'Transport coordination', 'Entry support', 'Picnic option'], u('photo-1489392191049-fc10c97e64b6'), ['dawn-birding-walk', 'papyrus-paddle']],
    ['village-culture-tour', 'Village & Craft Tour', 'Tours', 'Community-hosted tour of villages, craft, and trail culture.', 'Meet makers and hosts along WildPath corridors. A softer adventure day that pairs well with hiking or birding itineraries.', 'Half–full day', '2–10 guests', 85, 'USD', ['Community host', 'Craft visit', 'Shared meal option', 'Translator support'], u('photo-1547471080-7cc2caa01a7e'), ['highland-ridge-hike', 'habitat-stewardship-day']],
    ['papyrus-paddle', 'Papyrus Channel Paddle', 'Water', 'Kayak or canoe through quiet papyrus channels and bird shores.', 'Soft water adventure with ecological briefing, shoreline birdwatching, and calm-bay paddling suitable for beginners.', 'Half day', '2–8 guests', 110, 'USD', ['Kayak/canoe', 'Paddle guide', 'Life jackets', 'Wetland briefing'], u('photo-1544551763-46a013bb70d5'), ['rift-lakes-tour', 'dawn-birding-walk']],
    ['lakeside-water-day', 'Lakeside Water Day', 'Water', 'Mixed water-based activities with shoreline exploration.', 'Combine paddling, shoreline walks, and quiet observation time. Built for guests who want water adventure without technical difficulty.', '1 day', '2–10 guests', 150, 'USD', ['Guide team', 'Water craft', 'Shore picnic', 'Safety kit'], u('photo-1507525428034-b723cf961d3e'), ['papyrus-paddle', 'rift-lakes-tour']],
    ['habitat-stewardship-day', 'Habitat Stewardship Day', 'Conservation', 'Join monitoring and habitat care with conservancy partners.', 'A hands-on conservation day: nest-site awareness, guided observation ethics, and support for community habitat work funded by tourism.', '1 day', '2–8 guests', 130, 'USD', ['Naturalist mentor', 'Field tools intro', 'Conservancy visit', 'Impact summary'], u('photo-1516426122078-c23e76319801'), ['dawn-birding-walk', 'east-africa-birding-circuit']],
    ['custom-mixed-safari', 'Custom Mixed Adventure', 'Tours', 'Combine birding, hiking, motorbiking, water, and tours into one trip.', 'Our signature mixed adventure — we weave your preferred services into a clear day-by-day plan with guides, pacing, and conservation support built in.', 'Flexible', 'Private / small group', 390, 'USD', ['Custom planning', 'Mixed guides', 'Flexible pacing', 'Booking concierge'], u('photo-1516426122078-c23e76319801'), ['dual-sport-traverse', 'east-africa-birding-circuit', 'multi-day-trek']],
  ]

  for (const row of rows) {
    await execute(
      `INSERT INTO services (
        id, title, category, summary, detail, duration, group_size, price_from, currency,
        includes_json, image, related_json, published, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CAST(? AS JSON), ?, CAST(? AS JSON), 1, ?)`,
      [
        row[0], row[1], row[2], row[3], row[4], row[5], row[6], row[7], row[8],
        JSON.stringify(row[9]), row[10], JSON.stringify(row[11]), stamp,
      ],
    )
  }
}

async function seedArticles() {
  const stamp = now()
  const rows = [
    {
      id: 'reading-the-dawn-chorus',
      title: 'Reading the dawn chorus in East Africa',
      excerpt: 'How WildPath guides time first light, wind, and habitat edges so guests meet birds when the forest is loudest.',
      category: 'Birding',
      readMinutes: 6,
      date: '2026-02-12',
      image: u('photo-1444464666168-49d633b86797', 1200),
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
      excerpt: 'Motorbike adventure can still respect villages, wildlife corridors, and the people who host the route.',
      category: 'Motorbiking',
      readMinutes: 5,
      date: '2026-01-28',
      image: u('photo-1558981806-ec527fa84c39', 1200),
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
      excerpt: 'Hiking days that feel epic without punishing mixed-fitness groups — and without cutting new scars into the hillside.',
      category: 'Hiking',
      readMinutes: 5,
      date: '2025-12-09',
      image: u('photo-1464822759023-fed622ff2c3b', 1200),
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
      excerpt: 'Quiet water days done right — life jackets on, voices low, and channels treated as living habitat.',
      category: 'Water',
      readMinutes: 4,
      date: '2025-11-18',
      image: u('photo-1544551763-46a013bb70d5', 1200),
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
      excerpt: 'How booking a WildPath day connects to monitoring, guide training, and habitat care you can actually track.',
      category: 'Conservation',
      readMinutes: 7,
      date: '2025-10-03',
      image: u('photo-1516426122078-c23e76319801', 1200),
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
      excerpt: 'A sample WildPath week built with Path Weaver — and why mixed itineraries feel more memorable than single-activity packages.',
      category: 'Tours',
      readMinutes: 6,
      date: '2025-09-14',
      image: u('photo-1489392191049-fc10c97e64b6', 1200),
      body: [
        'Day one: dawn birding. Day two: ridge hike. Day three: dual-sport scout. Day four: papyrus paddle. The sequence matters — recovery, contrast, and habitat variety.',
        'Path Weaver lets you test that sequence before you enquire. Eco scores and day counts stay visible so ambition does not outrun energy or ethics.',
        'Mixed weeks also help communities: craft visits and village rest days sit naturally between harder physical chapters.',
        'Send the woven path from the tool into Contact, and our desk refines dates, lodges, and park logistics around your draft.',
      ],
    },
  ]

  for (const row of rows) {
    await execute(
      `INSERT INTO articles (
        id, title, excerpt, category, read_minutes, \`date\`, image, body_json, published, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, CAST(? AS JSON), 1, ?)`,
      [
        row.id,
        row.title,
        row.excerpt,
        row.category,
        row.readMinutes,
        row.date,
        row.image,
        JSON.stringify(row.body),
        stamp,
      ],
    )
  }
}

async function seedSettings() {
  const stamp = now()
  const company = {
    name: 'WildPath',
    tag: 'Eco-Ventures',
    fullName: 'WildPath Eco-Ventures',
    tagline: 'Wild trails. Living skies. Shared stewardship.',
    email: 'hello@wildpatheco.com',
    phone: '+255 700 000 000',
    location: 'Arusha · East Africa',
  }
  const navLinks = [
    { label: 'Services', href: '/services' },
    { label: 'Adventures', href: '/adventures' },
    { label: 'Birding', href: '/birding' },
    { label: 'Articles', href: '/articles' },
    { label: 'Conservation', href: '/conservation' },
    { label: 'Contact', href: '/contact' },
  ]
  await execute(
    'INSERT INTO site_settings (`key`, value_json, updated_at) VALUES (?, CAST(? AS JSON), ?)',
    ['company', JSON.stringify(company), stamp],
  )
  await execute(
    'INSERT INTO site_settings (`key`, value_json, updated_at) VALUES (?, CAST(? AS JSON), ?)',
    ['navLinks', JSON.stringify(navLinks), stamp],
  )
}

async function seedAdventures() {
  const rows = [
    ['birding', 'Bird Watching & Conservation', 'Guided birding walks with local naturalists, focused on habitat care and community-led conservation.', 'From highland forests to wetland edges, we track seasonal migrations, nest sites, and endemic species while supporting protection programs that keep these landscapes thriving.', u('photo-1552728089-57bdde30beb3'), 'Canopy', 0],
    ['east-africa', 'Birding East Africa', 'Multi-day routes across Tanzania, Kenya, and Uganda — hotspots for endemics and migratory spectacle.', 'Custom itineraries through national parks, community conservancies, and lesser-known corridors where East Africa’s avian diversity is richest.', u('photo-1444464666168-49d633b86797'), 'Horizon', 1],
    ['motorbike', 'Motorbiking Adventures', 'Dirt tracks and highland roads that connect villages, viewpoints, and remote trailheads.', 'Supported dual-sport rides with local guides, safety briefings, and stops that highlight culture, craft, and wild scenery between destinations.', u('photo-1558981806-ec527fa84c39'), 'Trail', 2],
    ['hiking', 'Hiking Expeditions', 'Day hikes and multi-day treks through forests, ridges, and crater landscapes.', 'Routes shaped for fitness and curiosity — waterfalls, bird cliffs, and summit dawns with porters and guides from nearby communities.', u('photo-1464822759023-fed622ff2c3b'), 'Ridge', 3],
    ['water', 'Water-Based Activities', 'Kayaking, canoeing, and lakeside exploration on East Africa’s quiet waters.', 'Paddle through papyrus channels, shoreline bird colonies, and calm bays — soft adventure with a strong ecological focus.', u('photo-1507525428034-b723cf961d3e'), 'Current', 4],
  ] as const

  for (const row of rows) {
    await execute(
      `INSERT INTO adventures (id, title, summary, detail, image, accent, sort_order, published)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
      [...row],
    )
  }
}

async function seedDestinations() {
  const rows = [
    ['Northern Circuit', 'Tanzania', 'Crater forests, highland grasslands, and Rift Valley lakes.', u('photo-1516426122078-c23e76319801', 480, 68), 0],
    ['Great Rift Lakes', 'Kenya & Tanzania', 'Flamingo shores, papyrus wetlands, and dawn bird choruses.', u('photo-1489392191049-fc10c97e64b6', 480, 68), 1],
    ['Albertine Rift', 'Uganda', 'Mist forests and endemic highland species along quiet trails.', u('photo-1547471080-7cc2caa01a7e', 480, 68), 2],
  ] as const
  for (const row of rows) {
    await execute(
      'INSERT INTO destinations (name, place, note, image, sort_order) VALUES (?, ?, ?, ?, ?)',
      [...row],
    )
  }
}

async function seedConservation() {
  const rows = [
    ['Community guides', 'We hire and train local naturalists so tourism income stays where the habitats are protected.', 0],
    ['Low-impact routes', 'Group sizes, trail choices, and water access are planned to reduce disturbance to nesting and feeding grounds.', 1],
    ['Habitat support', 'A portion of every booking supports bird monitoring and habitat restoration with partner conservancies.', 2],
  ] as const
  for (const row of rows) {
    await execute(
      'INSERT INTO conservation_points (title, `text`, sort_order) VALUES (?, ?, ?)',
      [...row],
    )
  }
}

async function seedDawn() {
  const rows = [
    ['northern', 'Northern Circuit', 'Tanzania', [11, 12, 1, 2, 3], '05:40', '08:10', 'Highland endemics and crater-edge flocks.'],
    ['rift', 'Great Rift Lakes', 'Kenya & Tanzania', [6, 7, 8, 9, 10], '06:05', '08:40', 'Shorebird corridors and flamingo spectacle.'],
    ['albertine', 'Albertine Rift', 'Uganda', [12, 1, 2, 3], '05:55', '08:25', 'Mist-forest specialists and quiet trail species.'],
  ] as const
  for (const row of rows) {
    await execute(
      `INSERT INTO dawn_regions (id, name, country, peak_json, chorus_start, chorus_end, highlight)
       VALUES (?, ?, ?, CAST(? AS JSON), ?, ?, ?)`,
      [row[0], row[1], row[2], JSON.stringify(row[3]), row[4], row[5], row[6]],
    )
  }
}

async function seedSpecies() {
  const rows = [
    ['African Fish Eagle', 'Piercing lake cry', 'Rift lakes & rivers', 'Year-round', 'Common', 0],
    ['Lilac-breasted Roller', 'Harsh rolling chatter', 'Open woodland', 'Peak Jun–Oct', 'Familiar', 1],
    ['Grey Crowned Crane', 'Trumpet over wetlands', 'Marshes & grasslands', 'Year-round', 'Iconic', 2],
    ['Bar-tailed Trogon', 'Soft forest hoot', 'Albertine forests', 'Peak Dec–Mar', 'Specialist', 3],
  ] as const
  for (const row of rows) {
    await execute(
      'INSERT INTO species_signals (name, `call`, habitat, season, rarity, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
      [...row],
    )
  }
}

async function seedHabitat() {
  const stamp = now()
  const rows = [
    ['nests', 'Nest sites monitored', 186, 'sites'],
    ['hectares', 'Habitat under care', 4120, 'ha'],
    ['guides', 'Local guides trained', 47, 'people'],
    ['bookings', 'Trips funding stewardship', 312, 'trips'],
  ] as const
  for (const row of rows) {
    await execute(
      'INSERT INTO habitat_metrics (id, label, value, unit, updated_at) VALUES (?, ?, ?, ?, ?)',
      [...row, stamp],
    )
  }
}

async function seedPathModules() {
  const rows = [
    ['bird-watch', 'Bird watch dawn', 1, 9, 'Birding', 0],
    ['conservancy', 'Conservancy day', 1, 10, 'Conservation', 1],
    ['dual-sport', 'Dual-sport traverse', 2, 6, 'Motorbike', 2],
    ['ridge-hike', 'Ridge hike', 2, 8, 'Hiking', 3],
    ['water-paddle', 'Papyrus paddle', 1, 9, 'Water', 4],
    ['village-rest', 'Village rest day', 1, 8, 'Culture', 5],
  ] as const
  for (const row of rows) {
    await execute(
      'INSERT INTO path_modules (id, label, days, eco, `type`, published, sort_order) VALUES (?, ?, ?, ?, ?, 1, ?)',
      [...row],
    )
  }
}
