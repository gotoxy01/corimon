import type { CompanyFinancials } from '../data/types'

export function GuiasEstados({ company }: { company: CompanyFinancials }) {
  if (!company.guiasEstados?.length) return null

  return (
    <section id="guias" className="report-section">
      <h2>Cómo leer cada estado (para cualquier público)</h2>
      <p className="lead">
        Cada bloque explica para qué sirve el estado, cómo mirarlo, qué ocurrió en la empresa con
        los datos cargados y una conclusión en lenguaje claro.
      </p>
      <div className="guides-list">
        {company.guiasEstados.map((g, idx) => (
          <article key={g.id} className="guide-card">
            <h3>
              {idx + 1}. {g.titulo}
            </h3>
            <p>
              <strong>Para qué sirve.</strong> {g.paraQueSirve}
            </p>
            <p>
              <strong>Cómo mirarlo:</strong>
            </p>
            <ul>
              {g.comoSeLee.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              <strong>Qué pasó en esta empresa:</strong>
            </p>
            <ul>
              {(g.quePasoEnLaEmpresa ?? []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="conclusion-box">
              <strong>Conclusión.</strong> {g.conclusion}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
