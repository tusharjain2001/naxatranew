import { site, descriptions } from '../data/seo'
import { footer } from '../data/home'
import { founders, investors } from '../data/about'
import { productBySlug } from '../routes'
import { productDetail } from '../data/products/details'

// schema.org markup (JSON-LD) for the pre-rendered pages: Organization on Home and About, LocalBusiness for
// each office on Contact, Product (or ProductGroup with one Product per variant) on each product page, and a
// BreadcrumbList on every page but Home. Every fact here is already shown on the site.

const abs = (path) => new URL(path, site.url).href
const home = `${site.url}/`
const orgId = `${site.url}/#organization`
const contact = (scheme) => footer.contact.find((item) => item.href.startsWith(scheme))?.href.slice(scheme.length)
const telephone = contact('tel:')
const email = contact('mailto:')
const noQuery = (url) => url.split('?')[0]

const address = (office) => ({ '@type': 'PostalAddress', ...office.postal, addressCountry: 'IN' })
const orgRef = { '@type': 'Organization', '@id': orgId, name: site.name, url: home }

function organization(description) {
  return {
    ...orgRef,
    logo: abs(site.logo.src),
    description,
    // About page: "Founded in 2021 by Abhilash Maurya, Arnav Biswas, and Piyush Verma".
    foundingDate: '2021',
    founder: founders.people.map((person) => ({ '@type': 'Person', name: person.name, jobTitle: person.role, sameAs: person.linkedin })),
    funder: [investors.lead, ...investors.partners].map((investor) => ({ '@type': 'Organization', name: investor.name })),
    address: footer.offices.map(address),
    telephone,
    email,
    sameAs: footer.socials.map((social) => noQuery(social.href)),
  }
}

function offices() {
  return footer.offices.map((office, i) => ({
    '@type': 'LocalBusiness',
    '@id': `${site.url}/contact#office-${i + 1}`,
    name: `${site.name} ${office.title}`,
    url: abs('/contact'),
    image: abs(site.logo.src),
    telephone,
    email,
    address: address(office),
    hasMap: office.map,
    parentOrganization: orgRef,
  }))
}

// A variant's VIEW SPECIFICATIONS sheet, row for row.
const specs = (variant) => variant.spec.map((row) => ({ '@type': 'PropertyValue', name: row.label, value: row.value }))

function product(family, path) {
  const { variants } = productDetail(family.slug)
  const first = variants[0]
  const shared = {
    name: family.name,
    url: abs(path),
    image: abs(first.hero),
    description: descriptions[path] ?? first.subtitle ?? undefined,
    brand: { '@type': 'Brand', name: family.brand === 'Antarix' ? 'Antarix' : site.name },
    manufacturer: orgRef,
    category: first.spec.find((row) => row.label === 'Motor type')?.value,
  }
  // RF codes are shown on the page (Choose The Variant panel, hero subtitle); other families' codes are not.
  const model = (variant) => (family.series === 'RF' ? variant.code : undefined)
  if (variants.length === 1) return { '@type': 'Product', ...shared, model: model(first), additionalProperty: specs(first) }
  return {
    '@type': 'ProductGroup',
    ...shared,
    productGroupID: family.slug,
    hasVariant: variants.map((variant) => ({
      '@type': 'Product',
      name: variant.code,
      image: abs(variant.hero),
      model: model(variant),
      additionalProperty: specs(variant),
    })),
  }
}

// Home > (Products >) this page. A page's name is its title without the site name; a product page uses the
// product's name, as its on-page breadcrumb does.
function breadcrumbs(path, title) {
  const family = productBySlug[path]
  const name = family ? family.name : path === '/products' ? 'Products' : title.replace(/\s*\|\s*Naxatra Labs$/, '')
  const trail = [['Home', '/'], ...(family ? [['Products', '/products']] : []), [name, path]]
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([itemName, itemPath], i) => ({ '@type': 'ListItem', position: i + 1, name: itemName, item: abs(itemPath) })),
  }
}

// The JSON-LD graph for a page. `siteDescription` is the site-wide meta description from index.html, used as
// the company description; `title` is the page's title.
export function structuredData(path, siteDescription, title) {
  let graph = []
  if (path === '/') graph = [{ '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: home, publisher: orgRef }, organization(siteDescription)]
  else if (path === '/about') graph = [organization(siteDescription)]
  else if (path === '/contact') graph = offices()
  else if (productBySlug[path]) graph = [product(productBySlug[path], path)]
  if (path !== '/') graph.push(breadcrumbs(path, title))
  return { '@context': 'https://schema.org', '@graph': graph }
}
