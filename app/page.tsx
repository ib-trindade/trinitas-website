import Image from 'next/image'
import { Calendar } from '@/components/Calendar'
import { CallToAction } from '@/components/CallToAction'
import { CourseStructure } from '@/components/CourseStructure'
import { FAQ } from '@/components/FAQ'
import { Hero } from '@/components/Hero'
import { WhoWeAre } from '@/components/WhoWeAre'

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <CourseStructure />
        <Calendar />
        <WhoWeAre />
        <FAQ />
        <CallToAction />
      </main>
      <footer className="wrap">
        <a href="#inicio">
          <Image src="/trinitas-horizontal.svg" width={122} height={18} alt="Trinitas — voltar ao início" />
        </a>
        <a href="https://www.batistatrindade.org.br/" target="_blank" rel="noreferrer noopener">
          Igreja Batista da Trindade
        </a>
        <a href="#inicio">Voltar ao topo ↑</a>
      </footer>
    </>
  )
}
