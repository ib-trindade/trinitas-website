export function WhoWeAre() {
  return (
    <section id="quem-somos" className="ink block-space">
      <div className="wrap split">
        <div>
          <p className="eyebrow">Quem somos</p>
          <h2>
            Da igreja, <br />
            para a <em>igreja.</em>
          </h2>
        </div>
        <div>
          <p>
            O Trinitas nasceu na{' '}
            <a href="https://www.batistatrindade.org.br/" target="_blank" rel="noreferrer noopener">
              Igreja Batista da Trindade
            </a>
            , uma igreja batista reformada em Atibaia desde 2006. Queríamos preparar melhor nossos membros para servir à igreja local por meio do estudo da Bíblia e da teologia.
          </p>
          <p>Hoje, o curso é aberto a cristãos de outras igrejas. Nossos professores são pastores e mestres com experiência de ensino em seminários e na igreja local.</p>
          <details>
            <summary>No que cremos?</summary>
            <ol className="list-decimal space-y-3 ps-5 pb-6">
              <li>Na inspiração verbal e plenária das Escrituras.</li>
              <li>Na aplicabilidade das Escrituras como única regra de fé e prática.</li>
              <li>Na Trindade — uma essência que subsiste eternamente em três pessoas, Pai, Filho e Espírito Santo.</li>
              <li>Em Jesus Cristo, plenamente homem e plenamente Deus, salvador de todo aquele que crê.</li>
              <li>Na salvação por meio da fé, por causa da graça e com base na obra de Cristo.</li>
              <li>Na volta visível e pessoal de Jesus Cristo.</li>
              <li>Na vida eterna para todos os que confiam em Jesus Cristo para salvação.</li>
            </ol>
          </details>
        </div>
      </div>
    </section>
  )
}
