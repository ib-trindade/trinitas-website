import { ArrowUpRightIcon } from '@heroicons/react/24/outline'
import { FAQData } from './data'

export function FAQ() {
  return (
    <section id="duvidas" className="wrap split block-space">
      <div>
        <h2>
          Perguntas <br />
          <em>frequentes</em>
        </h2>
        <a className="contact" href="https://wa.me/5511987713322" target="_blank" rel="noopener noreferrer">
          Fale pelo WhatsApp <ArrowUpRightIcon className="size-4" />
        </a>
      </div>
      <div>
        {FAQData.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
