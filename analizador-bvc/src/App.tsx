import { useMemo, useState } from 'react'
import { isReadyCompany, seededCompanies } from './data/companies'
import { AnalisisIntegral } from './components/AnalisisIntegral'
import { EstadosFinancieros } from './components/EstadosFinancieros'
import { FichaTecnica } from './components/FichaTecnica'
import { GuiaOral } from './components/GuiaOral'
import { GuiasEstados } from './components/GuiasEstados'
import { Indices } from './components/Indices'
import { Notas } from './components/Notas'
import { Pendiente } from './components/Pendiente'
import { ResumenSimple } from './components/ResumenSimple'
import { enriquecerNarrativa } from './lib/narrativa'
import './App.css'

const companies = seededCompanies.map((c) =>
  isReadyCompany(c.meta.id) ? enriquecerNarrativa(c) : c,
)

export default function App() {
  const [activeId, setActiveId] = useState('crm-a')

  const active = useMemo(
    () => companies.find((c) => c.meta.id === activeId) ?? companies[0],
    [activeId],
  )

  if (!active) return null
  const ready = isReadyCompany(active.meta.id)
  const readyCount = companies.filter((c) => isReadyCompany(c.meta.id)).length

  return (
    <div className="app-shell simple">
      <header className="simple-header no-print">
        <div>
          <p className="eyebrow">Bolsa de Valores de Caracas · catálogo completo</p>
          <h1>Elige cualquier emisora</h1>
          <p className="muted intro">
            Aquí están todas las empresas del listado BVC. Las marcadas con ✓ ya traen informe
            explicado con cifras reales ({readyCount} listas). El resto aparece en el catálogo con
            enlace a su publicación en la Bolsa; vamos cargando cifras sin inventarlas.
          </p>
        </div>

        <label className="company-picker">
          <span>Empresa</span>
          <select value={active.meta.id} onChange={(e) => setActiveId(e.target.value)}>
            <optgroup label="Informe completo listo">
              {companies
                .filter((c) => isReadyCompany(c.meta.id))
                .map((c) => (
                  <option key={c.meta.id} value={c.meta.id}>
                    ✓ {c.meta.razonSocial} ({c.meta.ticker})
                  </option>
                ))}
            </optgroup>
            <optgroup label="Resto del catálogo BVC">
              {companies
                .filter((c) => !isReadyCompany(c.meta.id))
                .map((c) => (
                  <option key={c.meta.id} value={c.meta.id}>
                    {c.meta.razonSocial} ({c.meta.ticker})
                  </option>
                ))}
            </optgroup>
          </select>
        </label>

        {ready ? (
          <button type="button" className="btn primary" onClick={() => window.print()}>
            Imprimir / guardar PDF
          </button>
        ) : null}
      </header>

      {ready ? (
        <>
          <nav className="toc no-print">
            <a href="#resumen">Resumen</a>
            <a href="#ficha">Empresa</a>
            <a href="#estados">Números</a>
            <a href="#guias">Qué significan</a>
            <a href="#indices">Índices</a>
            <a href="#analisis">Conclusión</a>
            <a href="#defensa">Cómo contarlo</a>
          </nav>

          <main className="report" key={active.meta.id}>
            <div className="report-cover">
              <p className="eyebrow">Exposición lista para entregar</p>
              <h2>
                {active.meta.razonSocial}
                <span className="ticker-pill">{active.meta.ticker}</span>
              </h2>
              <p className="cover-plain">
                Comparando <strong>{active.meta.labelY0}</strong> con{' '}
                <strong>{active.meta.labelY1}</strong>, en {active.meta.unidadMonetaria.toLowerCase()}
                .
              </p>
              <p className="source-line">
                Fuente oficial:{' '}
                <a href={active.meta.fuenteUrl} target="_blank" rel="noreferrer">
                  {active.meta.fuenteTitulo}
                </a>
              </p>
            </div>

            <ResumenSimple company={active} />
            <FichaTecnica company={active} />
            <EstadosFinancieros company={active} />
            <GuiasEstados company={active} />
            <Notas company={active} />
            <Indices company={active} />
            <AnalisisIntegral company={active} />
            <GuiaOral company={active} />

            <footer className="report-foot">
              <p>
                Informe generado al elegir la empresa. Cifras de {active.meta.ticker} según la
                publicación de la BVC citada arriba.
              </p>
            </footer>
          </main>
        </>
      ) : (
        <main className="report" key={active.meta.id}>
          <div className="report-cover">
            <p className="eyebrow">Catálogo BVC</p>
            <h2>
              {active.meta.razonSocial}
              <span className="ticker-pill">{active.meta.ticker}</span>
            </h2>
            <p className="cover-plain">Sector: {active.meta.sector}</p>
          </div>
          <Pendiente company={active} onPickReady={setActiveId} />
        </main>
      )}
    </div>
  )
}
