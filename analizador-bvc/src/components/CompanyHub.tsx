import { useMemo, useState } from 'react'
import { catalogoBvc } from '../data/catalogoBvc'

interface Props {
  onOpenCorimon: () => void
  onStartFromCatalog: (ticker: string, nombre: string, url: string) => void
  onStartBlank: () => void
}

export function CompanyHub({ onOpenCorimon, onStartFromCatalog, onStartBlank }: Props) {
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return catalogoBvc
    return catalogoBvc.filter(
      (e) =>
        e.ticker.toLowerCase().includes(term) ||
        e.nombre.toLowerCase().includes(term) ||
        e.sector.toLowerCase().includes(term),
    )
  }, [q])

  return (
    <section className="hub no-print">
      <div className="hub-hero">
        <p className="eyebrow">Listo para entrega · lenguaje claro · cualquier emisora</p>
        <h2>Elige cómo quieres trabajar</h2>
        <p className="muted">
          Puedes abrir Corimon (ya cargado con datos reales de la BVC), buscar otra emisora del
          catálogo o cargar tú mismo los datos de la empresa que quieras analizar.
        </p>
        <div className="hub-actions">
          <button type="button" className="btn primary" onClick={onOpenCorimon}>
            Abrir Corimon (entrega lista)
          </button>
          <button type="button" className="btn secondary" onClick={onStartBlank}>
            Poner mis datos de otra empresa
          </button>
        </div>
      </div>

      <div className="hub-search">
        <label>
          Buscar emisora de la Bolsa de Caracas
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ej. BNC, Santa Teresa, CANTV, pinturas…"
          />
        </label>
      </div>

      <div className="hub-grid">
        {filtered.map((e) => (
          <article key={e.id} className="hub-card">
            <header>
              <strong>{e.ticker}</strong>
              <span>{e.sector}</span>
            </header>
            <h3>{e.nombre}</h3>
            <p>{e.nota}</p>
            <div className="hub-card-actions">
              {e.tieneDatosPrecargados ? (
                <button type="button" className="btn primary" onClick={onOpenCorimon}>
                  Ver informe
                </button>
              ) : (
                <button
                  type="button"
                  className="btn"
                  onClick={() => onStartFromCatalog(e.ticker, e.nombre, e.urlBusqueda)}
                >
                  Cargar mis datos
                </button>
              )}
              <a className="btn ghost" href={e.urlBusqueda} target="_blank" rel="noreferrer">
                Buscar en BVC
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
