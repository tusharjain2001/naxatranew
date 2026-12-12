// Search-engine settings the build uses when it writes each page's HTML (scripts/prerender.mjs).

export const site = {
  url: 'https://naxatralabs.com',
  name: 'Naxatra Labs',
  // Organization logo, and the picture link previews (LinkedIn, WhatsApp, X) show for every page.
  logo: { src: '/favicon-512.png', width: 512, height: 512 },
  xHandle: '@naxatralabs',
}

// Meta description per page address (what search results show under the title), at most 155 characters. A
// page without one keeps the site-wide description in index.html. Written from each page's own content
// (Dec 2026); the client can send replacements.
export const descriptions = {
  '/': 'Naxatra Labs designs and manufactures advanced electric motors and controllers in India for EVs, drones, agriculture and cleaning machines.',
  '/about': 'Founded in 2021, Naxatra Labs designs, develops and builds smarter electric motor technology in India. Meet the team and see our journey.',
  '/blogs': 'News, events and insights from Naxatra Labs on electric motors, controllers and electric mobility, from funding updates to industry events.',
  '/careers': 'Join Naxatra Labs and help build smarter motor technology. See open roles in design, testing and supply chain, and apply online.',
  '/contact': 'Talk to Naxatra Labs about motors, investment or partnerships. Our corporate office is in Gurugram and our manufacturing facility in Ahmedabad.',
  '/products': 'Electric motors by Naxatra Labs: the Antarix RF and AF series, the PT 500 power tool motor and the AKSH 3115 drone motor. Filter by application.',
  '/products/rf15': 'Antarix RF 15 electric motor in RF 15/42 and RF 15/60 variants, for scooters, bikes, sweepers, agri-bots, loaders and e-rickshaws.',
  '/products/rf22': 'Antarix RF 22 electric motor in RF 22/42, RF 22/60 and RF 22/86 variants, for scooters, bikes, sweepers, agri-bots, loaders and forklifts.',
  '/products/rf33': 'Antarix RF 33 electric motor in RF 33/60, RF 33/86 and RF 33/90 variants, for scooters, bikes, sweepers, agri-bots, loaders and forklifts.',
  '/products/rf55': 'Antarix RF 55 electric motor (RF 55/86) for scooters, sweepers, agri-bots, power weeders, loader vehicles and forklifts.',
  '/products/rf66': 'Antarix RF 66 electric motor in RF 66/70 and RF 66/90 variants, for scooters, sweepers, agri-bots, power weeders, forklifts and loaders.',
  '/products/af58': 'Antarix AF 58 electric motor by Naxatra Labs for high-performance 2 wheelers, performance 3 wheelers and specialty EVs.',
  '/products/pt500': 'PT 500 BLDC power tool motor by Naxatra Labs for grinders, electric drills and other industrial tools. View specifications or request a datasheet.',
  '/products/drone': 'AKSH 3115, a high-performance drone motor by Naxatra Labs. View its specifications or request the datasheet.',
  '/industry/2-wheeler': '2 wheeler EV motors and controllers engineered in India for electric scooters, motorcycles and mopeds. Find the right motor for your vehicle.',
  '/industry/3-wheeler': '3 wheeler EV motors and controllers engineered in India for e-autos, L5 passenger vehicles, cargo loaders and tricycles.',
  '/industry/agriculture': 'Motor, controller and axle as one drive system for farm equipment, built for dust, monsoon and heat. For tillers, weeders, agri-bots and sprayers.',
  '/industry/cleaning': 'Motor, controller and gearbox as one drive system for continuous-duty cleaning equipment such as sweepers and litter pickers.',
  '/industry/drone': 'High-performance brushless drone motors and ESCs engineered in India for defence, agricultural, inspection, surveillance and cargo drones.',
  '/industry/others': 'Electric motors for robotics, construction equipment, material handling, defence and other machines beyond our core industries.',
  '/technology': 'How Naxatra Labs engineers lighter, stronger, smarter electric motors and controllers for EVs, agricultural machinery and power tools.',
  '/media-kit': 'Download the Naxatra Labs Media Kit 2026, with the branding guidelines to follow when publishing content about Naxatra Labs.',
  '/privacy-policy': 'How Naxatra Labs Pvt. Ltd. collects, uses and protects the personal data of visitors to naxatralabs.com.',
  '/terms-of-use': 'The terms that apply when you access or use naxatralabs.com, the website of Naxatra Labs Pvt. Ltd.',
}

// Ownership codes from Google Search Console and Bing Webmaster Tools ("HTML tag" method: just the content
// value). Each one set here is added to the home page.
export const verification = { google: '', bing: '' }
