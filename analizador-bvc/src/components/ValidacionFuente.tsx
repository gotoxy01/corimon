import type { CompanyFinancials } from '../data/types'

const label = {
  coincide: 'Coincide',
  parcial: 'Parcial',
  no_coincide: 'No coincide',
} as const

export function ValidacionFuente({ company }: { company: CompanyFinancials }) {
  if (!company.validacionFuente?.length) return null

  return (
    <section id="validacion" className="report-section">
      <h2>0. Validación del material ilustrativo vs. fuente BVC</h2>
      <p className="lead">
        Contraste entre el texto didáctico con cifras redondas (a veces etiquetado 2023-2024 /
        2024-2025) y el informe auditado publicado por la Bolsa de Valores de Caracas. Para la
        entrega académica deben usarse solo las cifras verificables.
      </p>
      <div className="validation-list">
        {company.validacionFuente.map((v) => (
          <article key={v.tema} className={`validation-card ${v.veredicto}`}>
            <header>
              <h3>{v.tema}</h3>
              <span className={`badge ${v.veredicto}`}>{label[v.veredicto]}</span>
            </header>
            <p>
              <strong>Texto ilustrativo:</strong> {v.textoIlustrativo}
            </p>
            <p>
              <strong>Dato real BVC:</strong> {v.datoRealBvc}
            </p>
            <p className="interp">
              <strong>Qué hacer en la tarea:</strong> {v.explicacion}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
