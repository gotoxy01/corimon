import type { CompanyFinancials } from '../data/types'

export function Notas({ company }: { company: CompanyFinancials }) {
  return (
    <section id="notas" className="report-section">
      <h2>Notas clave, en corto</h2>
      <div className="notes-list">
        {company.notas.map((n) => (
          <article key={n.titulo} className="note-card">
            <h3>{n.titulo}</h3>
            <p>{n.cuerpo}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
