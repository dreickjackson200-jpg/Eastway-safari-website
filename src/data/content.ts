/**
 * All site copy, packages, rates and media references live here.
 *
 * The packages, routes and day rates below are DRAFTS. They were written because the
 * supplied zip held no package list. Check every one, then set RATES_ARE_DRAFT to false
 * to remove the notice above the packages and in the quote console.
 */
export const RATES_ARE_DRAFT = true

export const company = {
  name: 'Safaris by Eastway Adventures',
  about:
    'A small Arusha team that answers its own phone. The people who plan your trip are the same people who drive, guide and summit with you.',
  email: 'info@eastwayadventures.org',
  phone: '+255 743 640 285',
  phoneHref: 'tel:+255743640285',
  whatsapp: '255743640285',
  /** Draft motto and hero copy. Confirm the wording with the owner. */
  motto: 'Your way, the EastWay.',
  catchphrase: 'Sunrise starts in the east.',
  intro:
    'Safaris by Eastway Adventures is a locally run Arusha outfitter for private 4x4 safaris, day trips and Kilimanjaro climbs. Our motto is simple: your way, the EastWay. You set the pace, and the same small team plans, drives and guides every kilometre with you.',
  lovedIt: 'We have driven the Serengeti and the Ngorongoro Crater ourselves, and we loved every minute.',
  getYourGuideUrl: 'https://www.getyourguide.com/eastway-adventures-s307686/',
  tripadvisorUrl:
    'https://www.tripadvisor.com/Attraction_Review-g297913-d19791952-Reviews-Eastway_Adventures_LTD-Arusha_Arusha_Region.html',
}

export const offerings = [
  'Private 4x4 Safaris',
  'Day Trips',
  'Kilimanjaro Climbs',
  'Airport Transfers',
  'TATO Standards',
  '24/7 Field Support',
] as const

export const styles = [
  'Private 4x4',
  'Day trip',
  'Budget camping',
  'Mid-range lodge',
  'Luxury',
  'Kilimanjaro combo',
] as const
export type Style = (typeof styles)[number]

/** Plural / title-case labels used on package cards and filter pills. */
export const styleLabel: Record<Style, string> = {
  'Private 4x4': 'Private 4x4',
  'Day trip': 'Day Trips',
  'Budget camping': 'Budget Camping',
  'Mid-range lodge': 'Mid-Range Lodge',
  Luxury: 'Luxury',
  'Kilimanjaro combo': 'Kilimanjaro Combo',
}

export type DestinationId =
  | 'serengeti'
  | 'ngorongoro'
  | 'tarangire'
  | 'manyara'
  | 'kilimanjaro'
  | 'arusha'
  | 'zanzibar'

export interface Photo {
  src: string
  /** Smaller rendition for srcset, when one exists. */
  small?: string
  alt: string
  position?: string
}

const stock = (key: string, alt: string, position?: string): Photo => ({
  src: `/media/stock/${key}-1600.webp`,
  small: `/media/stock/${key}-800.webp`,
  alt,
  position,
})

export interface TravelPackage {
  id: string
  name: string
  style: Style
  days: number
  /** USD per guest, per day. */
  rate: number
  route: string[]
  stops: DestinationId[]
  summary: string
  /** One short line per day. Drafts, like the routes and rates. */
  itinerary: string[]
  /** GetYourGuide listing for this package. Falls back to company.getYourGuideUrl. */
  getYourGuideUrl?: string
  photo: Photo
  eastway?: boolean
}

export const packages: TravelPackage[] = [
  {
    id: 'northern-circuit-4x4',
    name: 'Northern Circuit Private 4x4',
    style: 'Private 4x4',
    days: 6,
    rate: 299,
    route: ['Arusha', 'Tarangire', 'Serengeti', 'Ngorongoro', 'Arusha'],
    stops: ['tarangire', 'serengeti', 'ngorongoro'],
    summary: 'Your own vehicle and guide, with the pop-up roof open and no one else setting the pace.',
    itinerary: [
      'Arusha to Tarangire for an afternoon with the elephants.',
      'Through the highlands to the central Serengeti.',
      'Full day in the Serengeti, out early for the cats.',
      'Northern or western Serengeti, depending on the herds.',
      'Back across the plains to the Ngorongoro rim.',
      'Morning on the crater floor, then the drive to Arusha.',
    ],
    photo: {
      src: '/media/eastway/team-4x4-card.webp',
      alt: 'Three people beside an EastWay safari 4x4 with branded spare wheel covers',
      position: '50% 96%',
    },
    eastway: true,
  },
  {
    id: 'arusha-national-park',
    name: 'Arusha National Park Day Trip',
    style: 'Day trip',
    days: 1,
    rate: 219,
    route: ['Arusha', 'Ngurdoto Crater', 'Momella Lakes', 'Arusha'],
    stops: ['arusha'],
    summary: 'A first game drive close to town, good for the day you land or the day before a climb.',
    itinerary: ['Ngurdoto Crater viewpoints, Momella Lakes and a picnic lunch, back in Arusha by evening.'],
    photo: stock('arusha-np', 'Green clearing and acacia trees in Arusha National Park'),
  },
  {
    id: 'kilimanjaro-day-hike',
    name: 'Kilimanjaro Day Hike',
    style: 'Day trip',
    days: 1,
    rate: 242,
    route: ['Arusha', 'Marangu Gate', 'Mandara Hut', 'Arusha'],
    stops: ['kilimanjaro'],
    summary: 'Walk the rainforest zone to the first hut at about 2,700m and be back in Arusha by evening.',
    itinerary: ['Early drive to Marangu Gate, rainforest walk to Mandara Hut, lunch, descend and return.'],
    photo: stock('kili-moorland', 'Snow-covered Kibo seen from the Marangu route', '60% 40%'),
  },
  {
    id: 'crater-camping',
    name: 'Crater & Baobab Camping Safari',
    style: 'Budget camping',
    days: 4,
    rate: 201,
    route: ['Arusha', 'Tarangire', 'Lake Manyara', 'Ngorongoro', 'Arusha'],
    stops: ['tarangire', 'manyara', 'ngorongoro'],
    summary: 'Tents, a camp cook and cold mornings on the crater rim. The parks are the same; the bed is simpler.',
    itinerary: [
      'Arusha to Tarangire, game drive, camp near the park.',
      'Lake Manyara forest and lakeshore, camp in Karatu.',
      'Down into Ngorongoro Crater for the day, camp on the rim.',
      'Slow morning, then back to Arusha.',
    ],
    photo: stock('simba-camp', 'Tents pitched under a large fig tree on the Ngorongoro rim', '50% 60%'),
  },
  {
    id: 'tarangire-ngorongoro-lodge',
    name: 'Tarangire & Ngorongoro Lodge Safari',
    style: 'Mid-range lodge',
    days: 3,
    rate: 328,
    route: ['Arusha', 'Tarangire', 'Karatu', 'Ngorongoro', 'Arusha'],
    stops: ['tarangire', 'ngorongoro'],
    summary: 'Elephants one day, the crater floor the next, and a hot shower between the two.',
    itinerary: [
      'Arusha to Tarangire, full afternoon drive.',
      'Up to Karatu, evening at the lodge.',
      'Ngorongoro Crater floor, then back to Arusha.',
    ],
    photo: stock('tarangire-crossing', 'Elephant family crossing a track in Tarangire National Park'),
  },
  {
    id: 'serengeti-lodge',
    name: 'Serengeti & Manyara Lodge Safari',
    style: 'Mid-range lodge',
    days: 5,
    rate: 357,
    route: ['Arusha', 'Lake Manyara', 'Serengeti', 'Ngorongoro', 'Arusha'],
    stops: ['manyara', 'serengeti', 'ngorongoro'],
    summary: 'Two nights inside the Serengeti, with the long drive broken at Lake Manyara.',
    itinerary: [
      'Arusha to Lake Manyara, game drive along the lake.',
      'Over the highlands into the Serengeti.',
      'Full day in the Serengeti.',
      'Morning drive, then back to the Ngorongoro rim.',
      'Ngorongoro Crater floor, then Arusha.',
    ],
    photo: stock('serengeti-acacia', 'Lone acacia in golden Serengeti grass under storm clouds', '40% 60%'),
  },
  {
    id: 'serengeti-luxury',
    name: 'Serengeti Signature Safari',
    style: 'Luxury',
    days: 8,
    rate: 713,
    route: ['Arusha', 'Tarangire', 'Ngorongoro', 'Serengeti', 'Arusha'],
    stops: ['tarangire', 'ngorongoro', 'serengeti'],
    summary: 'Small tented camps, unhurried mornings and enough days to wait for the cats.',
    itinerary: [
      'Arusha to Tarangire, sundowner at camp.',
      'Full day in Tarangire.',
      'To the Ngorongoro highlands.',
      'Ngorongoro Crater floor.',
      'Into the central Serengeti.',
      'Serengeti, optional sunrise balloon.',
      'Serengeti, a long day out with the cats.',
      'Fly or drive back to Arusha.',
    ],
    photo: stock('lion-rock', 'Male lion resting on a rock in the Serengeti', '50% 30%'),
  },
  {
    id: 'kilimanjaro-safari',
    name: 'Kilimanjaro Summit & Safari',
    style: 'Kilimanjaro combo',
    days: 10,
    rate: 391,
    route: ['Arusha', 'Machame Gate', 'Uhuru Peak', 'Tarangire', 'Ngorongoro'],
    stops: ['kilimanjaro', 'tarangire', 'ngorongoro'],
    summary: 'Seven days on the Machame route, then three days sitting down while the wildlife does the walking.',
    itinerary: [
      'Machame Gate to Machame Camp through rainforest.',
      'Up to Shira Camp on the plateau.',
      'Lava Tower for altitude, down to Barranco Camp.',
      'Barranco Wall to Karanga Camp.',
      'Karanga to Barafu base camp.',
      'Night start, Uhuru Peak at sunrise, descend to Mweka.',
      'Down to Mweka Gate, rest in Arusha.',
      'Arusha to Tarangire.',
      'To Karatu and the Ngorongoro highlands.',
      'Ngorongoro Crater floor, then Arusha.',
    ],
    photo: {
      src: '/media/eastway/summit-card.webp',
      alt: 'Climbers holding an EastWay Adventures banner at the Uhuru Peak sign, 5,895m',
      position: '50% 55%',
    },
    eastway: true,
  },
  {
    id: 'zanzibar-beach',
    name: 'Zanzibar Spice & Beach Escape',
    style: 'Mid-range lodge',
    days: 5,
    rate: 265,
    route: ['Arusha', 'Stone Town', 'Jozani Forest', 'Nungwi', 'Arusha'],
    stops: ['zanzibar'],
    summary: 'Short hop from Arusha to the coast: old Stone Town lanes, a spice farm, then warm water and slow days on the beach.',
    itinerary: [
      'Morning flight from Arusha to Zanzibar, check in to Stone Town and walk the old town at sunset.',
      'Guided Stone Town tour, then a spice farm visit with lunch.',
      'Jozani Forest for red colobus monkeys, then on to the beach at Nungwi.',
      'Free beach day, with an optional dhow trip or snorkelling at Mnemba.',
      'Transfer to the airport and fly back to Arusha.',
    ],
    photo: stock('zanzibar', 'White sand beach and turquoise water on Zanzibar'),
  },
]

export interface Destination {
  id: DestinationId
  name: string
  tag: string
  coords: string
  text: string
  photo: Photo
}

export const destinations: Destination[] = [
  {
    id: 'serengeti',
    name: 'Serengeti',
    tag: '8H FROM ARUSHA',
    coords: '2.33°S 34.83°E',
    text: 'Open plains, big cats all year, and the wildebeest herds moving through with the rain.',
    photo: stock('balloons', 'Two hot-air balloons drifting over the Serengeti plains', '55% 50%'),
  },
  {
    id: 'ngorongoro',
    name: 'Ngorongoro Crater',
    tag: '4H FROM ARUSHA',
    coords: '3.17°S 35.58°E',
    text: 'A collapsed volcano with a 600m wall and a full day of wildlife on its floor.',
    photo: stock('crater-light', 'Shafts of light falling across the floor of Ngorongoro Crater'),
  },
  {
    id: 'tarangire',
    name: 'Tarangire',
    tag: '2H FROM ARUSHA',
    coords: '3.83°S 36.00°E',
    text: 'Old baobabs and large elephant herds along the river in the dry months.',
    photo: stock('tarangire
