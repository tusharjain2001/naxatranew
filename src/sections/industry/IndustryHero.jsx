import Button from '../../components/ui/Button'
import { sharedAssets } from '../../data/industry/shared'

// Two artboard treatments:
// - 'strip' (Cleaning): mobile shows a blue sky gradient with the photo along the bottom edge; `desktopImage`
//   is one full-bleed desktop picture that replaces the cropped photo there.
// - 'cover' (2W, 3W, Agriculture): the photo fills the hero on both artboards under blue washes.
// `hero.mobile` ({ image, wash, title, text }) gives a page its own phone photo, wash, headline and padding.
// `hero.desktopImage` (either variant) is one flattened desktop picture used instead of the layered photo.
function Photo({ hero }) {
  if (hero.variant === 'cover')
    return (
      <>
        {hero.mobile && <img src={hero.mobile.image} alt={hero.alt} className="absolute inset-0 size-full object-cover xl:hidden" />}
        {hero.desktopImage && <img src={hero.desktopImage} alt={hero.alt} fetchPriority="high" className="absolute inset-0 hidden size-full object-cover xl:block" />}
        <div className={`absolute top-0 -right-53 h-717 w-1424 xl:top-auto ${hero.mobile ? 'hidden xl:block' : ''} ${hero.desktopImage ? 'xl:hidden' : ''} xl:right-auto xl:left-1/2 xl:-translate-x-1/2 ${hero.frameClass ?? 'xl:-bottom-13 xl:hx-967 xl:w-1920'}`}>
          <img src={hero.image} alt={hero.alt} className={`absolute inset-0 size-full object-cover ${hero.imageClass ?? ''}`} />
          <span className={`absolute inset-0 ${hero.washClass ?? 'bg-linear-to-b from-[rgba(11,78,183,0.4)] to-[rgba(24,99,218,0)] to-[63.603%]'}`} />
        </div>
        <span className={`absolute inset-0 bg-linear-to-b xl:hidden ${hero.mobile?.wash ?? 'from-[#2a689e] to-[rgba(24,99,218,0)] to-[82.724%]'}`} />
        {hero.angleClass !== false && !hero.desktopImage && (
          <span className={`absolute inset-x-0 top-0 hidden opacity-40 xl:block ${hero.angleClass ?? 'h-502 bg-[linear-gradient(197.34deg,#1863da_18.598%,rgba(24,99,218,0)_43.806%)]'}`} />
        )}
      </>
    )
  return (
    <>
      {hero.desktopImage && <img src={hero.desktopImage} alt={hero.alt} fetchPriority="high" className="absolute inset-0 hidden size-full object-cover xl:block" />}
      <div
        className={`absolute bottom-0 left-[calc(50%-var(--spacing)*61.5)] h-297 w-593 -translate-x-1/2 overflow-hidden xl:right-0 xl:left-auto xl:hx-963 xl:w-1921 xl:translate-x-0 ${hero.desktopImage ? 'xl:hidden' : ''}`}
      >
        <img src={hero.image} alt={hero.alt} className="absolute top-[-2.77%] left-[-3.09%] h-[111.25%] w-[104.65%] xl:object-cover" />
        {/* Blue wash over the phone photo only; desktop shows the photo in its natural colours. */}
        <span className="absolute inset-0 bg-linear-to-b from-[rgba(11,78,183,0.6)] to-[rgba(24,99,218,0)] to-[63.603%] xl:hidden" />
      </div>
      {hero.mobileStrip && <img src={hero.mobileStrip} alt="" className="absolute top-408 left-0 h-43 w-full object-cover xl:hidden" />}
    </>
  )
}

// Desktop "scroll down" pill (Figma 15421:38568): a frosted tab centred 783px down the hero; the phone has none.
// It glides to just past the hero, clear of the sticky header.
function ScrollPill() {
  const onClick = (e) => {
    const header = document.querySelector('header')?.offsetHeight ?? 0
    const bottom = e.currentTarget.closest('section').getBoundingClientRect().bottom
    window.scrollTo({ top: window.scrollY + bottom - header, behavior: 'smooth' })
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute top-783 left-1/2 z-10 hidden -translate-x-1/2 cursor-pointer items-center gap-12 rounded-8 bg-white/10 px-12 py-8 text-20 leading-14 font-medium text-white transition-colors duration-200 hover:bg-white/20 xl:flex"
    >
      <img src={sharedAssets.scrollDown} alt="" className="size-32" />
      scroll down
    </button>
  )
}

function Lines({ lines, className }) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={line}>
          {i > 0 && <>{' '}<br /></>}
          {line}
        </span>
      ))}
    </span>
  )
}

export default function IndustryHero({ hero }) {
  const cover = hero.variant === 'cover'
  return (
    <section
      className={`relative h-717 w-full overflow-hidden xl:h-hero xl:bg-none ${
        cover ? 'bg-[#2a689e]' : 'bg-linear-to-b from-[#2973b3] to-[#2e75cc] to-[50.07%]'
      }`}
    >
      <div className="relative mx-auto h-full max-w-1920">
        <Photo hero={hero} />

        <div
          className={`relative flex flex-col items-start gap-18 px-16 text-white xl:absolute xl:w-1919 ${hero.stacked ? 'xl:flex-col xl:items-start xl:gap-112' : 'xl:flex-row xl:items-center xl:justify-between xl:gap-0'} xl:px-100 xl:py-0 ${
            hero.mobile?.text ?? (cover ? 'py-72' : 'py-80')
          } ${hero.textTop ?? 'xl:top-100'}`}
        >
          <h1 className={`text-36 leading-40 xl:text-88 xl:leading-96 ${hero.titleClass ?? 'xl:w-1097'}`}>
            {hero.mobile?.title ? (
              <>
                {Array.isArray(hero.mobile.title) ? (
                  <Lines lines={hero.mobile.title} className="normal-case xl:hidden" />
                ) : (
                  <span className="normal-case xl:hidden">{hero.mobile.title}</span>
                )}{' '}
                <Lines lines={hero.desktopTitle ?? hero.title} className="hidden xl:inline" />
              </>
            ) : (
              <>
                <Lines lines={hero.title} className={hero.desktopTitle ? 'xl:hidden' : ''} />{' '}
                {hero.desktopTitle && <Lines lines={hero.desktopTitle} className="hidden xl:inline" />}
              </>
            )}
          </h1>
          <p className={`text-20 leading-28 capitalize xl:text-24 xl:leading-32 ${hero.subtitleClass ?? 'xl:w-448'}`}>
            {hero.subtitle.map((line) => (
              <span key={line} className="block">
                {line}{' '}
              </span>
            ))}
          </p>
          <Button href="#applications" variant="white" size="heroM" className="xl:hidden">
            Learn more
          </Button>
        </div>
        <Button href="#applications" variant="white" size="hero" className="absolute tx-717 left-100 hidden xl:inline-flex">
          Learn more
        </Button>
        <ScrollPill />
      </div>
    </section>
  )
}
