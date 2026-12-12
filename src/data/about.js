const a = (file) => `/assets/about/${file}`

export const aboutHero = {
  title: 'We Design, Develop and Build Smarter Motor Technology',
  subtitle: 'Discover what drives us.',
  // One flattened desktop picture: the sky photo, the blue wash and the founders.
  image: a('hero.webp'),
  // The mobile artboard has its own portrait crop and a cut-out of the founders.
  // Phone artboard (15421:65690): its own crop of the team photo, wash and cut-out, flattened like desktop.
  mobileImage: a('m-hero.webp'),
}

// Icons are layered exactly as in Figma: `box` places the icon inside its 80px tile,
// each layer is a vector positioned by its inset within that box.
// Mobile lists the cards in `mobileOrder`.
export const values = {
  eyebrow: 'why naxatra labs exists',
  title: 'Our commitment to innovation, precision, and sustainability drives every decision we make',
  items: [
    {
      title: 'Relentless innovation',
      text: 'We pioneer cutting-edge electric motor technology.',
      mobileOrder: 'order-1',
      icon: { src: a('icon-bulb-b.svg') },
    },
    {
      title: 'Sustainability with purpose',
      text: 'We engineer for a cleaner, more sustainable future.',
      mobileOrder: 'order-4',
      icon: {
        box: 'top-[19em] left-[23.75%] right-[23.75%] aspect-square',
        layers: [
          { src: a('sustain-1-b.svg'), inset: '12.5% 29.91% 3.12% 3.12%' },
          { src: a('sustain-2-b.svg'), inset: '28.13% 21.88% 15.63% 21.88%' },
          { src: a('sustain-3-b.svg'), inset: '3.12% 3.12% 12.5% 29.91%' },
        ],
      },
    },
    {
      title: 'collaboration for impact',
      text: 'We collaborate to accelerate the future of electric mobility.',
      mobileOrder: 'order-2',
      icon: {
        box: 'top-[15em] left-[18.75%] right-[20%] aspect-square',
        layers: [{ src: a('icon-collab-b.svg'), inset: '4.16% 8.33% 4.17% 8.33%' }],
      },
    },
    {
      title: 'Simplicity in excellence',
      text: 'Simplifying complexity. Scaling performance.',
      mobileOrder: 'order-3',
      icon: {
        box: 'inset-y-1/4 inset-x-[33.33%]',
        layers: [{ src: a('icon-quality-b.svg'), inset: '-3.75% -5.62% -3.75% -5.63%' }],
      },
    },
  ],
}

export const goal = {
  title: 'Our goal is to build smarter motors for a cleaner future.',
  text: ['The future of mobility needs better motors.', 'We’re here to build them.'],
  image: a('goal.webp'),
  mobileImage: a('m-goal.webp'),
}

export const founders = {
  title: 'Built by people who build.',
  subtitle: 'Meet the minds behind Naxatra',
  // LinkedIn profiles from the previous site (AboutTeamSection.jsx).
  people: [
    { name: 'Abhilash Maurya', role: 'Co-founder & CEO', image: a('founder-abhilash.webp'), fit: 'object-fill', linkedin: 'https://www.linkedin.com/in/abhilashmaurya/' },
    { name: 'Piyush Verma', role: 'Co-founder & CTO', image: a('founder-piyush.webp'), fit: 'object-cover', linkedin: 'https://www.linkedin.com/in/piyushverma2920/' },
    { name: 'Arnav Biswas', role: 'Co-founder & COO', image: a('founder-arnav.webp'), fit: 'object-cover object-top', linkedin: 'https://www.linkedin.com/in/arnav-biswas-26a4801b7/' },
  ],
}

// Alt text per photo, in file order (recognition-01 … -10). Describes the scene and any signage in the photo;
// people are not named.
const recognitionAlts = [
  'Naxatra Labs showing its motors to visitors at the iCreate exhibition stand',
  'Naxatra Labs presenting to a conference-room audience at a GUSEC session',
  'Naxatra Labs team gathered for a puja at the office',
  'Naxatra Labs team at its Made in India Drivetrains exhibition stand, with motors on display',
  'Naxatra Labs team receiving a certificate at the iCreate EVangelise event',
  'Group photo at the ACMA PwC Start-up Initiative conclave',
  'Naxatra Labs demonstrating an electric hub motor on a test rig at an outdoor exhibition',
  'Naxatra Labs production team on the motor assembly floor',
  'Naxatra Labs on stage with founders at YourStory TechSparks Pitch Fest 2023',
  'Naxatra Labs team performing a puja beside motor parts in the workshop',
]

const photo = (n) => {
  const id = String(n).padStart(2, '0')
  return { src: a(`recognition-${id}-bw.webp`), colour: a(`recognition-${id}-c.webp`), alt: recognitionAlts[n - 1] }
}

export const recognition = {
  title: 'Taking Indian Engineering to the World',
  subtitle: 'Global recognition for technology built with purpose.',
  statement: 'From India to the World, we’re taking homegrown motor innovation into international markets.',
  // The phone artboard (15421:65945) words the statement differently.
  mobileStatement: 'We’ve built Naxatra from India into a globally recognised technology company, taking homegrown motor innovation beyond borders and into international markets.',
  stat: { value: '10', unit: '%', label: 'Higher Average Efficiency' },
  // Grid order, left to right and top to bottom. `statement` spans two columns, `stat` is a tile.
  // Each photo comes from Figma twice: black and white as the page shows it (15421:40498) and in colour for
  // hover (15421:40759). Desktop has ten photos and no stat tile; the phone artboard (15421:65945) keeps
  // nine photos plus the stat tile, so photo 8 is desktop-only and the stat phone-only. On the phone the stat
  // and the final photo move to the last row.
  tiles: [
    ...[1, 2, 3, 4].map(photo),
    { type: 'statement' },
    ...[5, 6, 7].map(photo),
    { type: 'stat', mobileOnly: true },
    { ...photo(8), desktopOnly: true },
    photo(9),
    { ...photo(10), mobileLast: true },
  ],
}

export const vision = {
  title: 'A vision for tomorrow',
  text: 'Founded in 2021 by Abhilash Maurya, Arnav Biswas, and Piyush Verma, Naxatra Labs develops advanced axial and radial flux motors for mobility, agriculture, aerospace and industrial applications. From Ahmedabad, we build lightweight, power-dense solutions for vehicles and industries.',
  image: a('vision.webp'),
  mobileImage: a('m-vision.webp'),
}

export const investors = {
  title: 'Our Investors',
  lead: { name: 'Rainmatter by Zerodha', src: a('logo-rainmatter.webp') },
  // Logos are cropped out of larger exports: `box` is the logo frame in design px, `crop` places the image inside it in %.
  partners: [
    {
      name: 'GVFL',
      src: a('logo-gvfl.webp'),
      box: { t: 21, w: 198, h: 107 },
      crop: { w: 109.61, h: 204.23, l: -9.63, t: -52.24 },
      mobile: { dx: 15.3, w: 73.972, h: 43.489, crop: { w: 119.25, h: 204.23, l: -10.48, t: -52.24 } },
    },
    {
      name: 'Giraffe Studios',
      src: a('logo-giraffe.webp'),
      box: { t: 16, w: 179, h: 117 },
      crop: { w: 178.51, h: 165.72, l: -41.64, t: -33.4 },
      mobile: { dx: 15.35, w: 68.564, h: 48.915, crop: { w: 194.83, h: 165.72, l: -45.45, t: -33.4 } },
    },
  ],
  // LinkedIn profiles from the previous site (AboutInvestorsSection.jsx). The client asked for no LinkedIn badge
  // on the top row, so those five carry no profile.
  people: [
    { name: 'Mohit Tandon', role: 'Founder Delhivery', image: a('investor-mohit.webp') },
    { name: 'Himanshu Aggarwal', role: 'Founder Aspiring Minds', image: a('investor-himanshu.webp') },
    { name: 'Vijay Shekhar Sharma', role: 'Founder Paytm', image: a('investor-vijay.webp') },
    { name: 'Aloke Bajpai', role: 'Co-founder Ixigo', image: a('investor-aloke.webp') },
    { name: 'Rajnish Kumar', role: 'Co-founder Ixigo', image: a('investor-rajnish.webp') },
    { name: 'Narayan', role: 'Ather', image: a('investor-narayan-v2.webp'), linkedin: 'https://www.linkedin.com/in/narayan-g-v-7ba86543/' },
    { name: 'Sunil Kalra', role: 'Angel Investor', image: a('investor-sunil-v2.webp'), linkedin: 'https://www.linkedin.com/in/sunilkalranewdelhi/' },
    { name: 'Anupam Jalote', role: 'GMDC Official - Strategic Partner', image: a('investor-anupam.webp'), linkedin: 'https://www.linkedin.com/in/anupamjalote/' },
    { name: 'Soumitra Sharma', role: 'Operators Studio', image: a('investor-soumitra.webp'), linkedin: 'https://www.linkedin.com/in/soumitrasharma5/' },
  ],
}
