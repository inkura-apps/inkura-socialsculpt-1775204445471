import Hero from './sections/Hero'
import Nav from './sections/Nav'
import Form from './sections/Form'
import CardGrid from './sections/CardGrid'
import List from './sections/List'
import TextBlock from './sections/TextBlock'
import CTA from './sections/CTA'
import Footer from './sections/Footer'
import Stats from './sections/Stats'
import Testimonials from './sections/Testimonials'
import Pricing from './sections/Pricing'
import ImageBlock from './sections/ImageBlock'
import Chart from './sections/Chart'
import type { SectionProps } from '../types'

const sectionMap: Record<string, React.FC<SectionProps>> = {
  hero: Hero,
  nav: Nav,
  form: Form,
  card_grid: CardGrid,
  list: List,
  text: TextBlock,
  cta: CTA,
  footer: Footer,
  stats: Stats,
  testimonials: Testimonials,
  pricing: Pricing,
  image: ImageBlock,
  chart: Chart,
}

// Alternating backgrounds:
//   even index → var(--color-background) [light] + var(--color-text) [dark]
//   odd index  → var(--color-primary) [dark brand] + #ffffff
// Footer is always pulled out and rendered last with primary bg.
const DARK_SECTION: React.CSSProperties = {
  backgroundColor: 'var(--color-primary)',
  ['--color-text' as string]: '#ffffff',
  ['--color-text-muted' as string]: 'rgba(255,255,255,0.75)',
  ['--color-border' as string]: 'rgba(255,255,255,0.15)',
}

const LIGHT_SECTION: React.CSSProperties = {
  backgroundColor: 'var(--color-background)',
}

interface Props {
  sections: SectionProps[]
}

export default function PageRenderer({ sections }: Props) {
  const footerSection = sections.find(s => s.type === 'footer')
  const contentSections = sections.filter(s => s.type !== 'footer')
  const isSparse = contentSections.length <= 1

  const FooterComponent = sectionMap['footer']

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ flex: 1 }}>
        {contentSections.map((section, index) => {
          const Component = sectionMap[section.type ?? '']
          if (!Component) return null

          const style = index % 2 === 0 ? LIGHT_SECTION : DARK_SECTION

          return (
            <div key={index} id={`section-${section.type}-${index}`} style={style}>
              <Component {...section} />
            </div>
          )
        })}

        {isSparse && (
          <div
            style={{
              padding: 'var(--spacing-section) 1.5rem',
              textAlign: 'center',
              backgroundColor: 'var(--color-background)',
            }}
          >
            <div
              style={{
                maxWidth: '480px',
                margin: '0 auto',
                padding: '3rem',
                borderRadius: 'var(--radius)',
                border: '2px dashed var(--color-border)',
              }}
            >
              <p
                style={{
                  color: 'var(--color-text-muted)',
                  fontSize: '0.9375rem',
                  lineHeight: 1.6,
                }}
              >
                This page is a work in progress. More content coming soon.
              </p>
            </div>
          </div>
        )}
      </div>

      {footerSection && FooterComponent && (
        <div style={DARK_SECTION}>
          <FooterComponent {...footerSection} />
        </div>
      )}
    </div>
  )
}
