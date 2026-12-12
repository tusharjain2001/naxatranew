import Button from '../components/ui/Button'
import { usePageTitle } from '../lib/pageTitle'

// Any address the site doesn't serve. The server sends it with status 404 (404.html); built from the Legal
// pages' black title band and the site's existing buttons, so it needs no new design.
const links = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Industries', href: '/#industry' },
  { label: 'Contact', href: '/contact' },
]

export default function NotFound() {
  usePageTitle('Page Not Found | Naxatra Labs')

  return (
    <main className="flex flex-col">
      <section className="w-full bg-black">
        <div className="mx-auto flex max-w-1920 flex-col gap-24 px-16 py-60 xl:min-h-400 xl:justify-center xl:gap-32 xl:px-200 xl:py-100">
          <div className="flex flex-col gap-8 xl:gap-16">
            <p className="text-16 leading-24 font-bold text-[#a3c1f0] xl:text-32 xl:leading-42">404</p>
            <h1 className="text-40 leading-48 text-white xl:text-88 xl:leading-96">Page Not Found</h1>
            <p className="text-14 leading-24 text-[#999] xl:text-24 xl:leading-42">The page you are looking for doesn’t exist or has moved.</p>
          </div>
          <nav aria-label="Main pages" className="flex flex-wrap gap-12 xl:gap-16">
            {links.map((link) => (
              <Button key={link.href} href={link.href} variant={link.href === '/' ? 'white' : 'outlineWhite'} size="sm" className="xl:hidden">
                {link.label}
              </Button>
            ))}
            {links.map((link) => (
              <Button key={link.href + '-xl'} href={link.href} variant={link.href === '/' ? 'white' : 'outlineWhite'} size="md" className="hidden xl:inline-flex">
                {link.label}
              </Button>
            ))}
          </nav>
        </div>
      </section>
    </main>
  )
}
