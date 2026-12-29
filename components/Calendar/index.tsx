import { courses, dates } from './data'

const month = new Intl.DateTimeFormat('pt-BR', { month: 'short', timeZone: 'UTC' })

export function Calendar() {
  return (
    <section id="calendario" className="schedule block-space">
      <div className="wrap">
        <div className="section-head">
          <h2>
            Calendário <em>2027</em>
          </h2>
          <p>As duas turmas têm aulas nos mesmos sábados, das 9h às 16h, em Atibaia.</p>
        </div>
        <div className="line labels" aria-hidden="true">
          <span>Encontros</span>
          {courses.map(({ name }) => (
            <span key={name}>{name}</span>
          ))}
        </div>
        {dates.map((days, index) => (
          <article key={days[0]} className="line">
            <h3>
              {days.map((day) => (
                <time key={day} dateTime={day}>
                  {day.slice(-2)} <span>{month.format(new Date(day)).replace('.', '')}</span>
                </time>
              ))}
            </h3>
            {courses.map(({ name, subjects }) => (
              <div key={name}>
                <span className="labels">{name}</span>
                <p>{subjects[index].title}</p>
                <span>{subjects[index].teacher}</span>
              </div>
            ))}
          </article>
        ))}
      </div>
    </section>
  )
}
