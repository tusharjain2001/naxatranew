import { useCallback, useState } from 'react'
import { productDetail } from '../data/products/details'
import DetailHero from '../sections/products/detail/DetailHero'
import TechnicalSpecs from '../sections/products/detail/TechnicalSpecs'
import BrowseOtherMotors from '../sections/products/detail/BrowseOtherMotors'
import SpecModal from '../sections/products/detail/SpecModal'
import DatasheetModal from '../sections/products/detail/DatasheetModal'
import SpecForm from '../sections/industry/SpecForm'
import { usePageTitle } from '../lib/pageTitle'

const motorApplications = ['Cleaning', 'Agriculture', '2 Wheeler', '3 Wheeler', 'Industrial Tools']

// Deep links from Find-By-Applications (…?variant=42) pre-select that variant.
const initialVariant = (detail) => {
  const want = new URLSearchParams(window.location.search).get('variant')
  return (want && detail.variants.find((v) => v.id === want)?.id) || detail.variants[0].id
}

export default function ProductDetail({ family }) {
  const detail = productDetail(family.slug)
  const [variantId, setVariantId] = useState(() => initialVariant(detail))
  const [specOpen, setSpecOpen] = useState(false)
  const [datasheetOpen, setDatasheetOpen] = useState(false)
  const variant = detail.variants.find((v) => v.id === variantId) ?? detail.variants[0]
  // Stable, so the modal's Escape listener isn't re-attached on every render.
  const closeDatasheet = useCallback(() => setDatasheetOpen(false), [])

  // Browser-tab and search-result title; `pageTitle` overrides the default for a family (wording from the client's SEO checklist).
  usePageTitle(family.pageTitle ?? `${family.name} | Naxatra Labs`)

  return (
    <main className="flex flex-col">
      <DetailHero family={family} detail={detail} variant={variant} onSelectVariant={setVariantId} onOpenSpec={() => setSpecOpen(true)} />
      <TechnicalSpecs name={family.name} variant={variant} sketch={variant.sketch ?? detail.sketch} mobile={detail.mobile} onRequestDatasheet={() => setDatasheetOpen(true)} />
      <BrowseOtherMotors currentSlug={family.slug} />
      <SpecForm applications={motorApplications} wide flowText title={['Need Help Finding', 'The Right Motor?']} text={['Our team can help you choose or', 'customise a solution for your application.']} />
      <SpecModal open={specOpen} onClose={() => setSpecOpen(false)} family={family} variant={variant} />
      {datasheetOpen && <DatasheetModal onClose={closeDatasheet} family={family} variant={variant} />}
    </main>
  )
}
