import Image from 'next/image'
import { ArrowDownIcon, CalendarDaysIcon, ClockIcon, MapPinIcon, BanknotesIcon } from '@heroicons/react/24/outline'

export function Hero() {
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
        <Image className="reader" src="/leitor.webp" alt="Leitor flutuando sobre um livro aberto, ao lado de outros livros e uma xícara de café" width={1536} height={1024} preload unoptimized />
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
