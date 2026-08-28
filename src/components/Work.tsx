import { work } from '../data'

export function Work() {
  return (
    <section className="section" id="work">
      <p className="eyebrow">Selected work</p>
      <div className="work-list">
        {work.map((item) => (
          <article className="work-item" key={item.place}>
            <h3>{item.place}</h3>
            <span className="meta">
              {item.role} · {item.years}
            </span>
            <p>{item.note}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
