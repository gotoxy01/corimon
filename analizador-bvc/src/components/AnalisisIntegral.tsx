import type { CompanyFinancials } from '../data/types'

export function AnalisisIntegral({ company }: { company: CompanyFinancials }) {
  return (
    <section id="analisis" className="report-section">
      <h2>La historia completa, en palabras sencillas</h2>
      <p className="lead">
        Lectura integral bajo VEN-NIF / NIC 29, contada como exposición y no como lista de
        respuestas.
      </p>
      {company.analisisIntegral.map((p, i) => (
        <p key={i} className="analysis-p">
          {p}
        </p>
      ))}
    </section>
  )
}
