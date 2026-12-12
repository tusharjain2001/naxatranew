// Product families for the /products listing and /products/<slug> detail pages.
//
// Extracted from the Figma "Naxatra-Labs-2026" listing artboard (node 14051-1426): family names,
// taglines, industry chips and the card renders. Per-family DETAIL data (variants, spec boxes,
// technical sketch, applications, salient features) lives in src/data/products/<slug>.js.
//
// NOTE (flagged to god): the numeric `spec` used by the Key Specifications min-max filter is a
// placeholder ordering — the listing artboard shows only industry chips, not per-family numbers.
// Real figures come from Tushar's datasheets; the filter is fully functional against these.
const L = (file) => `/assets/products/listing/${file}`
// Each listing card render is the family's default-variant motor, downscaled from the same per-family
// renders used on the detail pages (RF 15/22/33/55 standard finned, RF 66 squat, AF 58 disc, PT-500
// cutaway) so the photo matches the artboard while keeping the listing lightweight.

// Industry chip metadata (icon + label), keyed by the slug used in family.industries.
export const industries = {
  cleaning: { label: 'Cleaning', icon: L('ind-cleaning.svg') },
  agriculture: { label: 'Agriculture', icon: L('ind-agriculture.svg') },
  '2-wheeler': { label: '2 Wheelers', icon: L('ind-2wheeler.svg') },
  '3-wheeler': { label: '3 Wheelers', icon: L('ind-3wheeler.svg') },
  'industrial-tools': { label: 'Industrial Tools', icon: L('ind-tools.svg') },
  'electric-drill': { label: 'Electric Drill', icon: L('ind-drill.svg') },
  drone: { label: 'Drones', icon: L('ind-drone.svg') },
}

// The "Industrial Applications" filter: each category is collapsible with sub-application checkboxes.
// Checking any sub-application filters the grid to families that serve that category.
export const applicationFilters = [
  { key: 'cleaning', label: 'Cleaning', options: ['Ride-on Sweeper', 'Ride-on Floor Scrubber', 'Litter Picker', 'Walk-behind/Compact Scrubber', 'Truck Mounted Sweeper'] },
  { key: 'agriculture', label: 'Agriculture', options: ['Power Weeder', 'Power Tiller', 'Agri Bot', 'Compact Tractor', 'Agri Sprayer'] },
  { key: '2-wheeler', label: '2 Wheelers', options: ['2W Scooter', '2W Bikes', 'Moped'] },
  { key: '3-wheeler', label: '3 Wheelers', options: ['E-Rickshaw', 'Loader Passenger', 'Loader Cargo', 'Tricycle'] },
  { key: 'industrial-tools', label: 'Industrial Tools', options: ['Grinder', 'Electric Drill'] },
  { key: 'drone', label: 'Drone', options: ['Drone'] },
]

// Series radios on the Products page. The drone motor has no series, so its radio matches on its brand.
export const seriesTabs = [
  { key: 'RF', label: 'RF Series' },
  { key: 'AF', label: 'AF Series' },
  { key: 'PT', label: 'PT Series' },
  { key: 'Drone', label: 'Drone Motor' },
]

// Grid order on the /products listing, top to bottom, left to right. `cardTagline` is the line under the name
// on the listing cards (Figma 15421:42143). On the listing card (node 15651:3372) `variantsLine` sits under the name and `cardTagline`
// is the grey spec pill, with `cardIcon` (default: the torque gauge). `card.fill` marks a render that is Figma's whole white
// panel (motor already placed), shown filling the panel instead of scaled by `card.scale`. PT 500's Electric Drill chip is display-only (it is not a filter category).
export const productFamilies = [
  { slug: 'rf15', name: 'Antarix RF 15', series: 'RF', brand: 'Antarix', variantsLine: 'Variants - RF 15/42, RF 15/60', cardTagline: 'Torque upto 6.5 Nm', card: { image: L('card-standard-v2.webp'), scale: 76 }, industries: ['cleaning', 'agriculture', '2-wheeler'], spec: { voltage: 72, power: 1.5, torque: 6.5 } },
  { slug: 'rf22', name: 'Antarix RF 22', series: 'RF', brand: 'Antarix', variantsLine: 'Variants - RF 22/42, RF 22/60, RF 22/86', cardTagline: 'Torque upto 9.5 Nm', card: { image: L('card-standard-v2.webp'), scale: 76 }, industries: ['2-wheeler', 'agriculture', '3-wheeler'], spec: { voltage: 72, power: 2.2, torque: 9.5 } },
  { slug: 'rf33', name: 'Antarix RF 33', series: 'RF', brand: 'Antarix', variantsLine: 'Variants - RF 33/60, RF 33/86, RF 33/90', cardTagline: 'Torque upto 10.5 Nm', card: { image: L('card-529.webp'), scale: 78 }, industries: ['cleaning', 'agriculture', '2-wheeler'], spec: { voltage: 72, power: 3.3, torque: 10.5 } },
  { slug: 'rf55', name: 'Antarix RF 55', series: 'RF', brand: 'Antarix', variantsLine: 'Variant - RF 55/86', cardTagline: 'Torque upto 17.5 Nm', card: { image: L('card-rf55.webp'), fill: true }, industries: ['2-wheeler', 'agriculture', '3-wheeler'], spec: { voltage: 72, power: 5.5, torque: 17.5 } },
  { slug: 'rf66', name: 'Antarix RF 66', series: 'RF', brand: 'Antarix', variantsLine: 'Variants - RF 66/70, RF 66/90', cardTagline: 'Torque upto 14 Nm', card: { image: L('card-rf66-v3.webp'), fill: true }, industries: ['2-wheeler', 'agriculture', '3-wheeler'], spec: { voltage: 72, power: 7, torque: 16 } },
  { slug: 'af58', name: 'Antarix AF 58', cardName: 'Antarix AF58', series: 'AF', brand: 'Antarix', cardTagline: 'Torque upto 25 Nm', card: { image: L('card-af58-v2.webp'), scale: 91 }, industries: ['2-wheeler', '3-wheeler'], spec: { voltage: 72, power: 5.8, torque: 60 } },
  { slug: 'pt500', name: 'PT - 500', pageTitle: 'PT 500 BLDC Power Tool Motor | Naxatra Labs', cardName: 'PT 500', series: 'PT', brand: 'PT', cardTagline: 'Torque upto 3.2 Nm', card: { image: L('card-pt500-v2.webp'), scale: 131 }, industries: ['industrial-tools', 'electric-drill'], spec: { voltage: 18, power: 0.05, torque: 0.5 } },
  { slug: 'drone', name: 'AKSH 3115', pageTitle: 'AKSH 3115 Drone Motor | Naxatra Labs', series: null, brand: 'Drone', cardTagline: 'High Performance', cardIcon: L('spec-performance.svg'), card: { image: L('card-drone.webp'), scale: 46 }, industries: ['drone'], spec: { voltage: 24, power: 1.894, torque: 0.82 } },
]

export const productBySlug = Object.fromEntries(productFamilies.map((f) => [f.slug, f]))

export const productPath = (slug) => `/products/${slug}`
