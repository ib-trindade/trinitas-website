import { courses } from './Calendar/data'
import { EnrollmentLink } from './EnrollmentLink'

export function CallToAction() {
  return (
    <section id="inscricoes" className="wrap block-space enrollment">
      <p className="eyebrow">Turmas de 2027</p>
      <h2>
        Faça sua <em>inscrição</em>
      </h2>
      <p>R$ 99 por encontro, com almoço, dois coffee breaks e material de aula.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {courses.map(({ name, form }) => (
          <EnrollmentLink key={name} name={name} form={form} />
        ))}
      </div>
    </section>
  )
}
