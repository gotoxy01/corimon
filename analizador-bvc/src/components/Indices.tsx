import { useMemo } from 'react'
import type { CompanyFinancials } from '../data/types'
import { computeRatios } from '../lib/ratios'

const grupos = ['Liquidez', 'Actividad', 'Endeudamiento', 'Rentabilidad'] as const

export function Indices({ company }: { company: CompanyFinancials }) {
  const ratios = useMemo(() => computeRatios(company), [company])
  const { labelY1, labelY0 } = company.meta

  return (
    <section id="indices" className="report-section">
      <h2>Índices: la historia en pocas cuentas</h2>
      <p className="lead">
        Un índice es solo una división que resume una pregunta. Aquí ves la fórmula, los números del
        informe y qué significa en la vida real ({labelY1} vs {labelY0}).
      </p>

      {grupos.map((grupo) => (
        <div key={grupo} className="ratio-group">
          <h3>{grupo}</h3>
          {ratios
            .filter((r) => r.grupo === grupo)
            .map((r) => (
              <article key={r.id} className="ratio-card">
                <header>
                  <h4>{r.nombre}</h4>
                  <code>{r.formula}</code>
                </header>
                <div className="ratio-grid">
                  <div>
                    <span className="chip">{labelY1}</span>
                    <p>
                      <strong>Sustitución:</strong> {r.sustitucionY1}
                    </p>
                    <p>
                      <strong>Resultado:</strong> {r.resultadoY1}
                    </p>
                  </div>
                  <div>
                    <span className="chip alt">{labelY0}</span>
                    <p>
                      <strong>Sustitución:</strong> {r.sustitucionY0}
                    </p>
                    <p>
                      <strong>Resultado:</strong> {r.resultadoY0}
                    </p>
                  </div>
                </div>
                <p className="interp">
                  <strong>Interpretación:</strong> {r.interpretacion}
                </p>
              </article>
            ))}
        </div>
      ))}
    </section>
  )
}
