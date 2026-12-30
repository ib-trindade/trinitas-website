import Image from 'next/image'
import { preload } from 'react-dom'
import { ArrowDownIcon, CalendarDaysIcon, ClockIcon, MapPinIcon, BanknotesIcon } from '@heroicons/react/24/outline'

export function Hero() {
  preload('/leitor.webp', { as: 'image' })

  return (
    <section className="wrap">
      <div className="hero">
        <div>
          <Image src="/trinitas-horizontal.svg" alt="Trinitas" width={192} height={28} className="mb-8 h-auto w-40 md:w-48" preload />
          <p className="eyebrow">Turmas de 2027</p>
          <h1>
            Estude as
            <br />
            <em>Escrituras</em>
          </h1>
          <p className="intro">Um curso presencial de teologia para quem deseja conhecer melhor a Bíblia e servir à igreja local.</p>
          <a href="#inscricoes" className="action">
            Inscreva-se <ArrowDownIcon />
          </a>
        </div>
        <svg className="reader" viewBox="0 0 1536 1024" role="img" aria-label="Leitor flutuando sobre um livro aberto, ao lado de outros livros e uma xícara de café">
          <defs>
            <filter id="reader-ink" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
              {/* Derive ink opacity from source alpha so transparent edge pixels stay transparent. */}
              <feColorMatrix values="0 0 0 0 0.025  0 0 0 0 0.016  0 0 0 0 0.012  -0.22 -0.75 -0.08 1.02 0" />
            </filter>
          </defs>
          <image href="/leitor.webp" width="1536" height="1024" filter="url(#reader-ink)" />
        </svg>
      </div>
      <ul className="facts">
        <li>
          <MapPinIcon />
          Atibaia, SP
        </li>
        <li>
          <CalendarDaysIcon />9 sábados em 2027
        </li>
        <li>
          <ClockIcon />
          Das 9h às 16h
        </li>
        <li>
          <BanknotesIcon />
          R$ 99 por encontro
        </li>
      </ul>
    </section>
  )
}
