import { courses } from '../Calendar/data'
import { EnrollmentLink } from '../EnrollmentLink'
import { courseStructureData } from './data'

export function CourseStructure() {
  return (
    <section id="o-curso" className="wrap block-space">
      <div className="section-head">
        <h2>
          Escolha sua <em>turma</em>
        </h2>
        <p>Os dois ciclos têm nove encontros presenciais em 2027. Escolha de acordo com sua formação.</p>
      </div>
      <div className="tracks">
        {courses.map(({ name, subjects, form, description }, index) => (
          <article key={name}>
            <h3>
              <span aria-hidden="true">0{index + 1}</span>
              {name}
            </h3>
            <p>{description}</p>
            <h4>Disciplinas de 2027</h4>
            <ul>
              {subjects.map(({ title }) => (
                <li key={title}>{title}</li>
              ))}
            </ul>
            <EnrollmentLink name={name} form={form} />
          </article>
        ))}
      </div>
      <details className="syllabus">
        <summary>Grade dos quatro anos do Básico</summary>
        <ol className="grid gap-6 pb-8 md:grid-cols-2">
          {courseStructureData.map(({ year, subject, description }) => (
            <li key={year}>
              <strong>
                {Number(year)}º ano · {subject}
              </strong>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </details>
    </section>
  )
}
