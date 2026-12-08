import type { CompanyFinancials } from '../data/types'

export function FichaTecnica({ company }: { company: CompanyFinancials }) {
  const { meta } = company
  return (
    <section id="ficha" className="report-section">
      <h2>¿Quién es esta empresa?</h2>
      <p className="lead">Datos básicos para situar el caso antes de mirar los números.</p>
      <dl className="ficha-grid">
        <div>
          <dt>Razón social</dt>
          <dd>{meta.razonSocial}</dd>
        </div>
        <div>
          <dt>Ticker BVC</dt>
          <dd>{meta.ticker}</dd>
        </div>
        <div>
          <dt>RIF</dt>
          <dd>
            {meta.rif}
            <span className="tiny"> — {meta.rifFuente}</span>
          </dd>
        </div>
        <div>
          <dt>Sector</dt>
          <dd>{meta.sector}</dd>
        </div>
        <div className="span-2">
          <dt>Objeto social</dt>
          <dd>{meta.objetoSocial}</dd>
        </div>
        <div>
          <dt>Principales subsidiarias</dt>
          <dd>
            <ul>
              {meta.subsidiarias.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>Marcas</dt>
          <dd>{meta.marcas.join(', ') || '—'}</dd>
        </div>
        <div>
          <dt>Período fiscal {meta.labelY1}</dt>
          <dd>
            {meta.periodoInicioY1} → {meta.periodoCierreY1}
          </dd>
        </div>
        <div>
          <dt>Período fiscal {meta.labelY0}</dt>
          <dd>
            {meta.periodoInicioY0} → {meta.periodoCierreY0}
          </dd>
        </div>
        <div className="span-2">
          <dt>Marco contable aplicable</dt>
          <dd>
            <ul>
              {meta.marcoContable.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div className="span-2">
          <dt>Fuente obligatoria (BVC)</dt>
          <dd>
            <a href={meta.fuenteUrl} target="_blank" rel="noreferrer">
              {meta.fuenteTitulo}
            </a>
            <br />
            Publicado: {meta.fuenteFechaPublicacion} · {meta.auditoria}
            <br />
            <span className="tiny">{meta.unidadMonetaria}</span>
          </dd>
        </div>
        <div className="span-2 callout">
          <dt>Limitación de fuente</dt>
          <dd>{meta.limitacionFuente}</dd>
        </div>
      </dl>
    </section>
  )
}
