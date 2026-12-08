import type { CompanyFinancials } from '../data/types'
import { readyIds, seededCompanies } from '../data/companies'

export function Pendiente({
  company,
  onPickReady,
}: {
  company: CompanyFinancials
  onPickReady: (id: string) => void
}) {
  const listas = seededCompanies.filter((c) => readyIds.has(c.meta.id))

  return (
    <section className="report-section">
      <h2>Esta emisora ya está en el catálogo</h2>
      <p className="lead">
        <strong>{company.meta.razonSocial}</strong> ({company.meta.ticker}) cotiza en la Bolsa de
        Caracas — sector {company.meta.sector}.
      </p>

      <div className="plain-box">
        <p>
          Todavía no cargamos aquí automáticamente todas sus cifras del informe auditado. No
          inventamos números: cuando el informe esté extraído, al elegirla verás el análisis
          completo igual que en Corimon o EFE.
        </p>
        <p>
          Mientras tanto puedes abrir la fuente en la BVC:
          <br />
          <a href={company.meta.fuenteUrl} target="_blank" rel="noreferrer">
            {company.meta.fuenteUrl}
          </a>
        </p>
      </div>

      <h3>Empresas con informe completo listo ahora</h3>
      <div className="hub-grid">
        {listas.map((c) => (
          <button
            key={c.meta.id}
            type="button"
            className="hub-card ready-pick"
            onClick={() => onPickReady(c.meta.id)}
          >
            <strong>{c.meta.ticker}</strong>
            <span>{c.meta.razonSocial}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
