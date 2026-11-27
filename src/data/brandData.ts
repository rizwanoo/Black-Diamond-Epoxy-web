export const BRAND = {
  name: 'Black Diamond Epoxy',
  shortName: 'Black Diamond',
  handle: '@blackdiamond_epoxydesign',
  category: 'Artist',
  instagramUrl: 'https://www.instagram.com/blackdiamond_epoxydesign/',
  logoSrc: '/assets/images/black-diamond-epoxy/logo/black-diamond-logo.png',
  bioLines: [
    'Professional Epoxy Work',
    'Epoxy with Flakes',
    'Epoxy Design metallic',
    'Cement Grinding',
    'Garages / Homes / Backyard / Mancaves',
    'And more DM for more info.',
  ],
} as const;

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  kicker: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  imageLabel: string;
  accentTheme: 'light' | 'concrete' | 'charcoal' | 'ivory';
}

export const CONFIRMED_SERVICES: ServiceOffering[] = [
  {
    id: 'professional-epoxy',
    number: '01',
    title: 'Professional Epoxy Work',
    kicker: 'Bespoke Surface Craftsmanship',
    description:
      'Seamless architectural resin flooring engineered with artistic intent. Every installation begins with disciplined slab preparation and finishes with a smooth, unified surface tailored to the architecture of the room.',
    details: [
      'Seamless monolithic surface appearance',
      'Tailored gloss or satin architectural finish',
      'Built for residential, garage, and entertainment spaces',
    ],
    image: '/src/assets/images/hero_metallic_epoxy_garage_1795771067405.jpg',
    imageAlt: 'Concept visualization of a luxury garage with dark metallic epoxy flooring',
    imageLabel: 'Design Concept · Architectural Garage Epoxy',
    accentTheme: 'light',
  },
  {
    id: 'flake-epoxy',
    number: '02',
    title: 'Epoxy with Flakes',
    kicker: 'Textured Multi-Tonal Broadcast',
    description:
      'Decorative flake epoxy flooring combines layered tonal depth with crisp visual texture. Ideal for high-traffic garages, workshops, and covered outdoor zones seeking clean architectural speckle and refined surface grip.',
    details: [
      'Multi-tonal charcoal, silver, and stone flake blends',
      'Consistent broadcast coverage under a clear protective coat',
      'Clean edge transitions along concrete perimeters',
    ],
    image: '/src/assets/images/flake_epoxy_garage_finish_1795771068914.jpg',
    imageAlt: 'Concept visualization of decorative black, grey, and silver flake epoxy garage floor',
    imageLabel: 'Design Concept · Decorative Flake Finish',
    accentTheme: 'concrete',
  },
  {
    id: 'metallic-epoxy',
    number: '03',
    title: 'Metallic Epoxy Designs',
    kicker: 'Artistic Flowing Resin',
    description:
      'Signature metallic epoxy work blending deep obsidian charcoals, platinum silvers, and warm champagne bronze pigments. No two pours are identical—each floor is hand-worked as a bespoke, one-of-one visual canvas.',
    details: [
      'Dimensional liquid pigment movement and depth',
      'Mirror-like reflection under natural and recessed light',
      'Charcoal, silver, marble-inspired, and bronze palettes',
    ],
    image: '/src/assets/images/metallic_resin_living_floor_1795771068803.jpg',
    imageAlt: 'Concept visualization of flowing charcoal, silver, and bronze metallic epoxy living room floor',
    imageLabel: 'Design Concept · Metallic Living Space',
    accentTheme: 'charcoal',
  },
  {
    id: 'cement-grinding',
    number: '04',
    title: 'Cement Grinding',
    kicker: 'Precision Surface Preparation',
    description:
      'Proper concrete preparation defines how every surface performs and looks. Our cement grinding opens and levels raw concrete slabs, creating a clean, uniform profile ready for epoxy systems or architectural stone finishes.',
    details: [
      'Mechanical concrete surface profiling and leveling',
      'Removal of old coatings, residues, and surface imperfections',
      'Clean matte concrete preparation prior to resin application',
    ],
    image: '/src/assets/images/cement_grinding_concrete_prep_1795771069431.jpg',
    imageAlt: 'Concept visualization of concrete floor undergoing mechanical cement grinding preparation',
    imageLabel: 'Design Concept · Cement Grinding Preparation',
    accentTheme: 'ivory',
  },
  {
    id: 'spaces',
    number: '05',
    title: 'Garages, Homes, Backyards & Mancaves',
    kicker: 'Tailored Environments',
    description:
      'From clean residential garages and open-plan home interiors to covered backyard lounges and custom mancaves, every surface palette is selected around how the space is lived in and lit.',
    details: [
      'Garages · Clean decorative flake or showroom metallic floors',
      'Homes · Seamless modern resin living surfaces',
      'Backyards & Mancaves · Statement entertainment and lounge floors',
    ],
    image: '/src/assets/images/mancave_epoxy_lounge_1795771070519.jpg',
    imageAlt: 'Concept visualization of luxury garage mancave with metallic black and silver epoxy floor',
    imageLabel: 'Design Concept · Custom Mancave Lounge',
    accentTheme: 'light',
  },
];

export interface DesignConcept {
  id: string;
  title: string;
  category: 'Metallic' | 'Flake' | 'Cement Grinding' | 'Spaces';
  spaceTag: string;
  caption: string;
  image: string;
  aspect: 'wide' | 'standard';
}

export const DESIGN_CONCEPTS: DesignConcept[] = [
  {
    id: 'concept-obsidian-showroom',
    title: 'Obsidian & Platinum Swirl',
    category: 'Metallic',
    spaceTag: 'Garage Showroom Concept',
    caption:
      'Illustrative metallic epoxy concept pairing deep diamond charcoal with sweeping silver pigment veins across a multi-bay garage.',
    image: '/src/assets/images/hero_metallic_epoxy_garage_1795771067405.jpg',
    aspect: 'wide',
  },
  {
    id: 'concept-granite-flake',
    title: 'Charcoal & Silver Flake Broadcast',
    category: 'Flake',
    spaceTag: 'Residential Garage Concept',
    caption:
      'Illustrative decorative flake floor featuring crisp monochrome black, slate, and bright silver chips sealed beneath a clear topcoat.',
    image: '/src/assets/images/flake_epoxy_garage_finish_1795771068914.jpg',
    aspect: 'standard',
  },
  {
    id: 'concept-bronze-living',
    title: 'Graphite & Champagne Vein',
    category: 'Metallic',
    spaceTag: 'Modern Home Concept',
    caption:
      'Illustrative residential living room design combining dark graphite depth with warm champagne-bronze metallic flow.',
    image: '/src/assets/images/metallic_resin_living_floor_1795771068803.jpg',
    aspect: 'standard',
  },
  {
    id: 'concept-mancave-lounge',
    title: 'Midnight Marble Mancave',
    category: 'Spaces',
    spaceTag: 'Mancave Lounge Concept',
    caption:
      'Illustrative garage-mancave surface concept reflecting warm recessed architectural lighting over a seamless dark resin floor.',
    image: '/src/assets/images/mancave_epoxy_lounge_1795771070519.jpg',
    aspect: 'wide',
  },
  {
    id: 'concept-diamond-grind',
    title: 'Raw Concrete Profile Grind',
    category: 'Cement Grinding',
    spaceTag: 'Surface Preparation Concept',
    caption:
      'Illustrative concrete grinding visual showing the contrast between rough unprepped slab and smoothly ground aggregate concrete.',
    image: '/src/assets/images/cement_grinding_concrete_prep_1795771069431.jpg',
    aspect: 'standard',
  },
  {
    id: 'concept-backyard-patio',
    title: 'Warm Earth & Charcoal Patio',
    category: 'Spaces',
    spaceTag: 'Backyard Lounge Concept',
    caption:
      'Illustrative covered backyard concept featuring speckled decorative flake texture beneath contemporary architectural pergola shade.',
    image: '/src/assets/images/backyard_patio_surface_1795771071811.jpg',
    aspect: 'standard',
  },
];
