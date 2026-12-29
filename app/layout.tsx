import { DM_Sans, Newsreader } from 'next/font/google'
import './globals.css'

export const metadata = {
  metadataBase: new URL('https://cursotrinitas.com.br'),
  title: 'Curso Trinitas — Teologia em Atibaia | Turmas 2027',
  description: 'Curso presencial de teologia em Atibaia. Conheça o Básico e o Avançado, confira as datas dos nove encontros de 2027 e faça sua inscrição.'
}

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-body' })
const serif = Newsreader({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-title' })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${serif.variable}`}>
      <body id="inicio" className="antialiased">
        {children}
      </body>
    </html>
  )
}
