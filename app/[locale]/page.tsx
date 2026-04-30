import { Hero } from '@/components/Hero'
import { School } from '@/components/School'
import { About } from '@/components/About'
import { ProgramStructure } from '@/components/ProgramStructure'
import { News } from '@/components/News'
import { Partners } from '@/components/Partners'
import { Gallery } from '@/components/Gallery'
import { CTA } from '@/components/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <School />
      <About />
      <ProgramStructure />
      <News />
      <Partners />
      <Gallery />
      <CTA />
    </>
  )
}
