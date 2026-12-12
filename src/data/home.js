const a = (file) => `/assets/${file}`

// `wide` items sit in the artboard's fixed 160px slots; the rest are padded 32px each side, except Careers, which
// keeps 48px before the Contact Us button (Figma nav 15421:32140).
export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', wide: true },
  { label: 'Industry', href: '/#industry', hasMenu: true },
  { label: 'Technology', href: '/technology', wide: true },
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers', pad: 'pl-32 pr-48' },
]

// Menu order follows the Figma dropdown (node 15440:4948): 2 wheeler, 3 wheeler / Cleaning, Agriculture /
// Drone, Others. With nothing hovered (and off the industry pages) the photo box shows `mosaic`, all six photos; a
// hovered or current industry shows its own photo there. `activeIcon` is the blue variant.
export const industryMenu = {
  mosaic: a('others/nav-mosaic.webp'),
  links: [
    {
      label: '2 wheeler',
      href: '/industry/2-wheeler',
      image: a('nav/2-wheeler.webp'),
      icon: a('icon-scooter.svg'),
      activeIcon: a('nav/icon-scooter-active.svg'),
      iconClass: 'h-23 w-32 -scale-x-100',
      mobileIconClass: 'h-[calc(var(--spacing)*14.4)] w-20 -scale-x-100',
    },
    {
      label: '3 wheeler',
      href: '/industry/3-wheeler',
      image: a('nav/3-wheeler.webp'),
      icon: a('icon-3wheeler.svg'),
      activeIcon: a('nav/icon-3wheeler-active.svg'),
      iconClass: 'h-28 w-32',
      mobileIconClass: 'h-[calc(var(--spacing)*17.5)] w-20',
    },
    {
      label: 'Cleaning',
      href: '/industry/cleaning',
      image: a('nav/cleaning.webp'),
      tint: true,
      icon: a('icon-cleaning.svg'),
      activeIcon: a('nav/icon-cleaning-active.svg'),
      iconClass: 'size-48',
      mobileIconClass: 'size-30',
    },
    {
      label: 'Agriculture',
      href: '/industry/agriculture',
      image: a('nav/agriculture.webp'),
      icon: a('icon-agriculture.svg'),
      activeIcon: a('nav/icon-agriculture-active.svg'),
      iconClass: 'size-48',
      mobileIconClass: 'size-30',
    },
    {
      label: 'Drone',
      href: '/industry/drone',
      image: a('nav/drone.webp'),
      icon: a('icon-drone.svg'),
      activeIcon: a('nav/icon-drone-active.svg'),
      mobileIcon: a('m/icon-drone.svg'),
      mobileActiveIcon: a('m/icon-drone-active.svg'),
      iconClass: 'size-48',
      mobileIconClass: 'size-30',
    },
    {
      label: 'Others',
      href: '/industry/others',
      image: a('others/nav-others.webp'),
      icon: a('icon-robot.svg'),
      activeIcon: a('nav/icon-robot-active.svg'),
      iconClass: 'size-48',
      mobileIconClass: 'size-30',
    },
  ],
}

// Slide order follows the Figma home page (hero 1-5). `top` is the headline offset from the top of the
// 880px image area on the 1920px artboard.
export const heroSlides = [
  {
    id: 'made-in-india',
    alt: 'Futuristic city skyline with green parks and an elevated train line under a clear blue sky',
    image: a('hero-city.webp'),
    mobileImage: a('m/hero-city.webp'),
    // The phone artboard breaks this headline after “India's” rather than letting it wrap.
    mobileLines: true,
    title: ['Engineered in India.', 'Powering Electric Motion Worldwide.'],
    // One sentence, wrapped by its 1046px box onto two lines.
    subtitle: ['Motors and controllers for the next generation of mobility and machines. Tested. Proven.'],
    subtitleClass: 'w-1046',
    // This slide asks for an enquiry; the others point down to the products.
    cta: 'Enquire Now',
    href: '/contact',
    subtitleGap: 'gap-24',
    // Figma sets this slide's copy in title case.
    titleClass: 'h-176 capitalize',
    top: 122,
    left: 100,
  },
  // Slide order after the first is the client's (Nov 2026): drone, agriculture, cleaning, then EV.
  {
    id: 'drone',
    alt: 'Drone flying over a field at dusk',
    image: a('hero-drone.webp'),
    // The phone crop is already mirrored.
    mobileImage: a('m/hero-drone.webp'),
    imageClass: 'xl:-scale-x-100 xl:object-top',
    title: ['Precision Motors,', 'Engineered To Fly.'],
    top: 120,
  },
  {
    id: 'agriculture',
    alt: 'Agricultural robot and drone tending crops in a field',
    image: a('hero-agri-v2.webp'),
    // Phone crops are composed from the 402px artboards, each framed on its subject.
    mobileImage: a('m/hero-agri-v2.webp'),
    title: ['Powering Agriculture’s Next', 'Generation'],
    top: 120,
  },
  {
    id: 'cleaning',
    alt: 'Close-up of a street sweeper brushing the road',
    image: a('hero-sweeper.webp'),
    mobileImage: a('m/hero-sweeper.webp'),
    title: ['Powerful Motors For', 'Spotless Results.'],
    // The phone artboard sets this headline in a narrower box, so it breaks onto three lines.
    mobileTitleClass: 'w-347',
    top: 120,
  },
  {
    id: 'mobility',
    alt: 'Electric scooter, auto-rickshaw and motorcycle parked by a city waterfront',
    image: a('hero-vehicles.webp'),
    mobileImage: a('m/hero-vehicles.webp'),
    title: ['Building Motors for EV.', 'End To End.'],
    // The phone artboard keeps the break after "EV." and sets the headline in a 269px box (three lines).
    mobileLines: true,
    mobileTitleClass: 'w-269',
    overlay: 'vehicles',
    top: 120,
  },
]

export const commitment = {
  title: 'Our Commitment To Innovation, Precision, And Sustainability Drives Every Decision We Make',
  body: 'At Naxatra Labs, we engineer motors and controllers around your application, not the other way around. Every product is tailored, tested, and optimized for real-world performance and efficiency.',
  // The phone artboard (15421:61298) words the paragraph differently.
  mobileBody: "At Naxatra Labs, we understand that every application has unique requirements. They're engineered to fit your needs. We customize every detail to ensure optimal performance and efficiency.",
  location: 'AHMEDABAD, INDIA',
  image: a('commitment-motor.webp'),
  stats: [
    { value: '10%', label: 'Higher Average Efficiency' },
    { value: '8%', label: 'Increased Operating Range' },
    { value: '20%', label: 'Lighter For Better Energy Utilization' },
    { value: '2x', label: 'Power Density For Max Performance' },
  ],
}

/*
 * Application cards, measured in 1920px-artboard px. The card scales with its font-size, so
 * the same numbers drive the 0.41x mobile card.
 *   tile: grey backdrop, photo: product box + crop, shadow: floor ellipse under the vehicle.
 */
// Card order follows Figma (node 15421-31694, Dec 2026): Drone, Agriculture, Cleaning, 3 Wheelers, 2 Wheelers.
export const applications = [
  {
    label: 'Drone',
    href: '/industry/drone',
    font: 'font-geist',
    photo: { alt: 'Drone', src: a('app-drone.webp'), l: 1.26, t: 16.02, w: 330.187, h: 315.006, crop: { w: 104.02, h: 145.38, l: -1.72, t: -24.2 } },
  },
  {
    label: 'Agriculture',
    href: '/industry/agriculture',
    font: 'font-geist',
    // Figma "image 651": the 1224x1285 tiller photo filling a 269x271 box (cover, centred).
    photo: { alt: 'Electric power tiller', src: a('app-agriculture-tiller.webp'), l: 31.4, t: 22.4, w: 269, h: 271, crop: { w: 100, h: 104.21, l: 0, t: -2.1 } },
    // Figma "Ellipse 8248": 113x9, blur 2, under the tiller's wheel.
    shadow: { src: a('shadow-agri.svg'), l: 55.4, t: 277, w: 113, h: 9, inset: '-44.44% -3.54%' },
  },
  {
    label: 'Cleaning',
    href: '/industry/cleaning',
    font: 'font-inter',
    photo: { alt: 'Ride-on road sweeper', src: a('app-cleaning.webp'), l: 46.91, t: 34.39, w: 260.993, h: 247.494, crop: { w: 102.87, h: 143.84, l: 0.12, t: -14.42 }, flip: true },
    shadow: { src: a('shadow-lg.svg'), l: 46.89, t: 257.7, w: 238.777, inset: '-111.11% -4.05%' },
  },
  {
    label: '3 Wheelers & L5',
    href: '/industry/3-wheeler',
    font: 'font-inter',
    photo: { alt: 'Electric auto-rickshaw', src: a('app-3wheeler.webp'), l: 7.61, t: -7.18, w: 308.379, h: 274.545, crop: { w: 100, h: 149.88, l: 0, t: -7.82 } },
    shadow: { src: a('shadow-lg.svg'), l: 42.41, t: 262.53, w: 238.777, inset: '-111.11% -4.05%' },
  },
  {
    label: '2 Wheelers',
    href: '/industry/2-wheeler',
    font: 'font-inter',
    photo: { alt: 'Electric scooter', src: a('app-2wheeler.webp'), l: 38.9, t: 33.42, w: 276.478, h: 250.377, crop: { w: 101.29, h: 148.67, l: -1.22, t: -19.07 } },
    shadow: { src: a('shadow-sm.svg'), l: 60.17, t: 262.53, w: 213.642, inset: '-111.11% -4.52%' },
  },
]

export const manufacturing = {
  title: 'Inside Our Manufacturing',
  cta: 'Know about us',
  // The company film in Figma's video frame — the client's Vimeo embed ("NX Corporate Video Updated", Nov 2026).
  vimeo: { id: '1250513373', title: 'Naxatra Labs corporate video' },
}

export const deployment = {
  title: 'Engineered Here, Deployed Everywhere',
  subtitle: 'High-performance electric motor for global applications.',
  tabs: ['Design', 'Performance', 'Technology'],
  images: [
    { src: a('deploy-repair.webp'), alt: 'Technician servicing an electric motorcycle drivetrain' },
    { src: a('deploy-charging.webp'), alt: 'Electric car being charged' },
    { src: a('deploy-drone.webp'), alt: 'Agricultural spraying drone over a paddy field' },
  ],
}

// Featured motors (Figma 15421:31775 desktop, 15421:61693 phone). `image` places the desktop render in its
// 416.5x478.6 card, `mobile` in the 370x160 phone card; `descTop`/`descWidth` centre the desktop description.
export const products = [
  {
    brand: 'Antarix',
    series: 'RF Series',
    // The RF card opens the full product listing; the others open their motor's page.
    href: '/products',
    desc: 'Radial Flux Motors for Enhanced Efficiency and Power Output in Electric Vehicles.',
    descTop: 110.12,
    descWidth: 355.965,
    image: {
      src: a('product-rf.webp'),
      box: { l: -29.17, t: 134.8, w: 471.321, h: 327.857 },
      inner: { w: 430.924, h: 247.727, rotate: -168.62 },
      crop: { w: 102.94, h: 100.73, l: 0.7, t: 0.34 },
    },
    mobile: {
      src: a('product-rf.webp'),
      box: { l: 151, t: -31, w: 234.592, h: 209.344 },
      inner: { w: 204.612, h: 172.372, rotate: -168.62 },
      crop: { w: 102.94, h: 68.73, l: 0.7, t: 12.77 },
    },
  },
  {
    brand: 'Antarix',
    series: 'AF Series',
    href: '/products/af58',
    desc: 'Efficient Axial Flux Motors for Superior Performance',
    descTop: 113.67,
    descWidth: 293.896,
    image: {
      src: a('product-af58.webp'),
      box: { l: -44.86, t: 66.37, w: 475.579, h: 479.315 },
      inner: { w: 373.07, h: 302.6, rotate: 47.15 },
      fit: 'object-cover',
    },
    mobile: {
      src: a('m/product-af.webp'),
      box: { l: 176, t: -18, w: 191.413, h: 192.727 },
      inner: { w: 148.301, h: 123.519, rotate: 47.15 },
      fit: 'object-fill',
    },
  },
  {
    brand: 'PT',
    series: 'Series',
    joiner: ' ',
    href: '/products/pt500',
    desc: 'Power Tool motor designed for industrial tools.',
    descTop: 111.43,
    descWidth: 247.53,
    image: {
      src: a('product-pt500.webp'),
      box: { l: -32.03, t: 93.67, w: 488.95, h: 511.189 },
      inner: { w: 396.45, h: 335.7, rotate: 60 },
      fit: 'object-fill',
    },
    mobile: {
      src: a('m/product-pt500.webp'),
      box: { l: 165.86, t: -13.58, w: 207.543, h: 206.369 },
      inner: { w: 140.595, h: 152.767, rotate: 48.91 },
      fit: 'object-fill',
    },
  },
  {
    brand: 'Drone',
    series: 'Motor',
    joiner: ' ',
    href: '/products/drone',
    desc: 'High performance motor Built for continuous defence and agri duty.',
    descTop: 111.25,
    descWidth: 296,
    // product-drone.webp is the artboard's crop of the render, so it fills its rotated box.
    image: {
      src: a('product-drone.webp'),
      box: { l: 49.62, t: 153.77, w: 317.908, h: 306.812 },
      inner: { w: 263.774, h: 248.258, rotate: -14.62 },
      fit: 'object-fill',
    },
    mobile: {
      src: a('product-drone.webp'),
      box: { l: 212, t: 20.75, w: 131.523, h: 126.932 },
      inner: { w: 109.127, h: 102.708, rotate: -14.62 },
      fit: 'object-fill',
    },
  },
]

// Client quotes (home slide 15421:31796, cards 5 and 6 from 15840:161 / 15840:172). `header` is the card's top
// row (photo + company logo) cut from Figma at one size, so every quote starts at the same height.
export const clientTestimonials = [
  {
    id: 'xmatic',
    header: a('others/testimonial-1-v2.webp'),
    headerAlt: 'Mithun S K with the Xmatic logo',
    quote: 'Naxatra Labs has been a reliable partner for our AGV motor requirements. The team stayed responsive and professional throughout, and the motor has performed well in our application. We look forward to continuing this partnership.',
    name: 'Mithun S K',
    role: 'Founder & CEO : AGV',
  },
  {
    id: 'cleanland',
    header: a('others/testimonial-2-v2.webp'),
    headerAlt: 'Aditya Patel with the Cleanland logo',
    quote: 'It has been a great experience working with Naxatra Labs. The team has been professional, supportive, and responsive to our requirements throughout the project. We truly appreciate their cooperation and look forward to working together on future projects.',
    name: 'Aditya Patel',
    role: 'R&D Lead : Ride-on Sweeper',
  },
  {
    id: 'harvtech',
    header: a('others/testimonial-3-v2.webp'),
    headerAlt: 'Mohamed Imran with the Harvtech logo',
    quote: "Working with Naxatra Labs on our power weeder motor has been a smooth experience. The team understood our requirements well and remained responsive throughout. We're happy with the outcome and the collaboration.",
    name: 'Mohamed Imran',
    role: 'Co-Founder & COO : Power Weeder',
  },
  {
    id: 'greenway',
    header: a('others/testimonial-4-v2.webp'),
    headerAlt: 'Harsh Raval with the Greenway Mobility logo',
    quote: "Naxatra Labs has been a dependable partner for our 3-wheeler motor requirements. The team has stayed responsive and professional throughout, and we're pleased with the collaboration.",
    name: 'Harsh Raval',
    role: 'Founder & COO : 3-Wheeler',
  },
  {
    id: 'marine',
    header: a('others/testimonial-5-v2.webp'),
    headerAlt: '', // placeholder avatar only
    quote: "Naxatra Labs supported us well on our boat motor requirement. The team was professional and responsive throughout the project, and we're pleased with how the collaboration has gone.",
    name: 'Sahil Mujawar',
    role: 'Co-Founder : Marine',
  },
  {
    id: 'hindustan-power',
    header: a('others/testimonial-6-v3.webp'),
    headerAlt: 'Hindustan Power logo',
    quote: 'Our experience working with Naxatra Labs on the 2-wheeler motor has been positive. The team has been professional and responsive, and we look forward to working together on future projects.',
    name: 'Ajay Chappola',
    role: 'MD : 2-Wheeler',
  },
]

// The home page's "Don't see your application here?" banner (node 15421:60709).
export const engineerBanner = {
  title: ["Don't see your application here?", "We'll engineer it."],
  cta: 'Talk To Our Engineers',
  href: '/contact',
}

/*
 * Timeline entries. Each photo is Figma's finished square (journey so far, 15426:642), crops and
 * faded backdrops already baked in.
 */
export const journey = [
  { year: '2020', title: 'Born to Disrupt', text: 'Naxatra Labs takes flight with a mission to revolutionize hybrid drones.', image: a('journey-01-v2.webp') },
  { year: '2020', title: 'Electric Dreams Take Shape', text: 'Ventured into Axial Flux Motors for EVs, bringing cutting-edge hub and mid-drive technology to life.', image: a('journey-02-v2.webp') },
  { year: '2020', title: 'Gaining Recognition', text: 'Became a Finalist at Evangelise 2021, proving our innovation potential.', image: a('journey-03-v2.webp') },
  { year: '2022', title: 'Engineering the Future', text: 'In-House developed advanced magnet tech, cooling methods and electromagnetic designs for next-gen efficiency.', image: a('journey-04-v2.webp') },
  { year: '2022', title: 'Building Smarter, Faster Motors', text: 'Developed our first Radial Hub Motor, setting the stage for high-performance EVs.', image: a('journey-05-v2.webp'), titleLeading: 'leading-40' },
  { year: '2022', title: 'Evangelise 2022', text: 'Finalist at Evangelise 2022 by iCreate. Recognized for groundbreaking innovation in electric mobility.', image: a('journey-06-v2.webp'), titleLeading: 'leading-40' },
  { year: '2023', title: 'Pushing Boundaries', text: 'Began Radial Flux Motor development, refining performance and efficiency.', image: a('journey-07-v2.webp') },
  { year: '2023', title: 'From Idea to Industry', text: 'Established our first factory, turning prototypes into real-world solutions.', image: a('journey-08-v2.webp') },
  { year: '2023', title: 'Fueling the Vision', text: 'Secured Pre-Seed Funding to accelerate innovation.', image: a('journey-09-v2.webp') },
  { year: '2023', title: 'Powering Progress', text: 'Deployed motors in the agricultural industry, making farming more sustainable.', image: a('journey-10-v2.webp') },
  { year: '2024', title: 'Taking Flight', text: 'Expanded into aviation motors, bringing electric power to the skies.', image: a('journey-11-v2.webp') },
  { year: '2024', title: 'Scaling for Impact', text: 'Announced our Seed Round to drive the next wave of breakthroughs.', image: a('journey-12-v2.webp') },
  { year: '2025', title: 'Supercharging Growth', text: 'Expanding production capacity to 100K motors per year to meet global demand.', image: a('journey-13-v2.webp') },
  { year: '2025', title: 'Leading the Charge', text: 'Showcasing at Bharat Mobility Expo, cementing our role as an industry pioneer.', image: a('journey-14-v2.webp') },
  { year: '2025', title: 'Another Production Facility', text: 'Inaugurated our another state-of-the-art production unit in August 2025, enabling higher production capacity and precision manufacturing for next-generation motors.', image: a('journey-15-v2.webp') },
  { year: '2025', title: 'Showcasing Innovation', text: 'Exhibited at EV India Expo 2025, presented our advancements in motor technologies and forging key international collaborations.', image: a('journey-16-v2.webp') },
  { year: '2025', title: 'Pre-Series A ($3M)', text: 'Motor & Controllers: Efficient Motors, Better Performance, Greener Future', image: a('journey-17-v2.webp') },
  { year: '2026', title: 'Certified For The Road', text: "Our motors cleared NATRAX certification, proving their performance, safety and reliability to India's automotive testing standards.", image: a('journey-18-v2.webp') },
  { year: '2026', title: 'Taking Flight', text: "Launched our drone motor range, taking Naxatra's motion technology from the road into the sky.", image: a('journey-19-v2.webp') },
]

// The old site's home "Our Blogs" cards (C:\Users\Intel\Desktop\naxatra, BlogsSection.jsx), with its images.
export const ideas = [
  {
    id: 'national-technology-week',
    date: 'May 11, 2023',
    title: 'National Technology Week',
    text: 'A proud moment as we presented our innovative motor and controller technology to industry leaders and policymakers, reinforcing our commitment...',
    image: a('idea-ntw.webp'),
    alt: 'Naxatra Labs stand at National Technology Week',
    href: 'https://www.linkedin.com/posts/abhilashmaurya_nationaltechnologyday2023-startupindia-sustainibility-share-7064079426128363520-6C7k/?utm_source=share&utm_medium=member_desktop&rcm=ACoAACO14VQB5vnmxkT3Aaf0vGvf3_Thtn5MaXg',
  },
  {
    id: 'efficiency-is-the-new-fuel',
    date: 'October 13, 2025',
    title: 'Efficiency is the new fuel: Rethinking motors for a sustainable future',
    text: 'Motors have become a ubiquitous part of our modern life, silently existing in almost everything that makes motion possible. However, on the flip...',
    image: a('idea-efficiency.webp'),
    alt: 'Science Behind Application Specific Motor Design, EVreporter',
    href: 'https://evreporter.com/efficiency-is-the-new-fuel-rethinking-motors-for-a-sustainable-future/',
  },
  {
    id: 'bharat-mobility-global-expo',
    date: 'Jan 21, 2025',
    title: 'Bharat Mobility Global Expo',
    text: 'A defining moment where we unveiled a groundbreaking mobility solutions, setting new benchmarks in sustainable and high-performance transportation...',
    image: a('idea-bharat.webp'),
    alt: 'Naxatra Labs stand at Bharat Mobility Global Expo',
    href: 'https://www.linkedin.com/posts/abhilashmaurya_naxatralabs-bharatmobilityexpo-autoexpo2025-share-7286605063093972993-E4-B/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAACO14VQB5vnmxkT3Aaf0vGvf3_Thtn5MaXg',
  },
]

export const footer = {
  // `map` opens the office on Google Maps (the address lines link to it). `postal` is the same address split
  // into fields for search engines (structured data); keep it in step with `lines`.
  offices: [
    {
      title: 'Corporate Office',
      lines: ['Sector 44, Gurugram,', 'Haryana 122003'],
      map: 'https://maps.app.goo.gl/k2imwMjYmoamnHiHA',
      postal: { streetAddress: 'Sector 44', addressLocality: 'Gurugram', addressRegion: 'Haryana', postalCode: '122003' },
    },
    {
      title: 'Manufacturing Facility',
      lines: ['Paldi-Kankaj, Daskroi Ahmedabad,', 'Gujarat 382425'],
      map: 'https://maps.app.goo.gl/MgVJqu1oMod2cNPt8',
      postal: { streetAddress: 'Paldi-Kankaj, Daskroi', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', postalCode: '382425' },
    },
  ],
  // Naxatra Labs' social profiles.
  socials: [
    { label: 'Facebook', icon: '/assets/social/facebook.svg', href: 'https://www.facebook.com/share/1K1QdBdCVZ/?mibextid=wwXIfr' },
    { label: 'X', icon: '/assets/social/x.svg', href: 'https://x.com/naxatralabs?s=21' },
    { label: 'YouTube', icon: '/assets/social/youtube.svg', href: 'https://www.youtube.com/@naxatralabs7165' },
    { label: 'LinkedIn', icon: '/assets/social/linkedin.svg', href: 'https://www.linkedin.com/company/naxatra-labs/' },
    { label: 'Instagram', icon: '/assets/social/instagram.svg', href: 'https://www.instagram.com/naxatralabs/' },
  ],
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'About Us', href: '/about' },
    { label: 'Blogs And Insights', href: '/blogs' },
    { label: 'Career', href: '/careers' },
    { label: 'Media Kit', href: '/media-kit' },
    { label: 'Contact Us', href: '/contact' },
  ],
  contact: [
    { label: '+91 9266030266', href: 'tel:+919266030266' },
    { label: 'enquiry@naxatralabs.com', href: 'mailto:enquiry@naxatralabs.com' },
    { label: 'careers@naxatralabs.com', href: 'mailto:careers@naxatralabs.com' },
  ],
  newsletter: {
    title: 'Join The Newsletter',
    text: ['Updates on Naxatra’s motors, launches and', 'field deployments.'],
  },
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Use', href: '/terms-of-use' },
  ],
  copyright: '© 2026 Naxatra Labs. All Rights Reserved.',
}
