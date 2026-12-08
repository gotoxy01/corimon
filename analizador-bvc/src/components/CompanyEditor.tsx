import type { CompanyFinancials, MoneyLine } from '../data/types'

interface Props {
  company: CompanyFinancials
  onChange: (next: CompanyFinancials) => void
  onClose: () => void
  onRegenerate?: () => void
}

function parseNum(raw: string): number | null {
  const t = raw.trim()
  if (t === '' || t === '—') return null
  const neg = t.startsWith('(') && t.endsWith(')')
  const cleaned = t.replace(/[()\s.]/g, '').replace(',', '.')
  const n = Number(cleaned)
  if (!Number.isFinite(n)) return 0
  return neg ? -Math.abs(n) : n
}

function updateRows(
  rows: MoneyLine[],
  index: number,
  field: 'y1' | 'y0' | 'label',
  value: string,
): MoneyLine[] {
  return rows.map((row, i) => {
    if (i !== index) return row
    if (field === 'label') return { ...row, label: value }
    return { ...row, [field]: parseNum(value) }
  })
}

export function CompanyEditor({ company, onChange, onClose, onRegenerate }: Props) {
  const setMeta = (key: keyof CompanyFinancials['meta'], value: string) => {
    onChange({ ...company, meta: { ...company.meta, [key]: value } })
  }

  const blocks: { key: keyof Pick<CompanyFinancials, 'situacionFinanciera' | 'resultados' | 'flujoEfectivo' | 'patrimonio'>; title: string }[] =
    [
      { key: 'situacionFinanciera', title: 'Situación financiera' },
      { key: 'resultados', title: 'Resultados' },
      { key: 'flujoEfectivo', title: 'Flujo de efectivo' },
      { key: 'patrimonio', title: 'Patrimonio' },
    ]

  return (
    <div className="editor-panel">
      <div className="editor-head">
        <h3>Poner los datos de tu empresa</h3>
        <div className="top-actions">
          {onRegenerate ? (
            <button type="button" className="btn secondary" onClick={onRegenerate}>
              Regenerar explicación
            </button>
          ) : null}
          <button type="button" className="btn ghost" onClick={onClose}>
            Listo
          </button>
        </div>
      </div>
      <p className="muted">
        1) Pega la URL del informe en la BVC. 2) Escribe razón social, ticker y años. 3) Llena las
        tablas con las cifras exactas. 4) Pulsa “Regenerar explicación” para armar el relato en
        lenguaje claro. Los índices se calculan solos.
      </p>

      <div className="editor-meta">
        <label>
          Razón social
          <input
            value={company.meta.razonSocial}
            onChange={(e) => setMeta('razonSocial', e.target.value)}
          />
        </label>
        <label>
          Ticker
          <input value={company.meta.ticker} onChange={(e) => setMeta('ticker', e.target.value)} />
        </label>
        <label>
          Etiqueta año actual
          <input value={company.meta.labelY1} onChange={(e) => setMeta('labelY1', e.target.value)} />
        </label>
        <label>
          Etiqueta año comparativo
          <input value={company.meta.labelY0} onChange={(e) => setMeta('labelY0', e.target.value)} />
        </label>
        <label className="span-2">
          URL fuente BVC
          <input
            value={company.meta.fuenteUrl}
            onChange={(e) => setMeta('fuenteUrl', e.target.value)}
          />
        </label>
        <label className="span-2">
          Título de la publicación
          <input
            value={company.meta.fuenteTitulo}
            onChange={(e) => setMeta('fuenteTitulo', e.target.value)}
          />
        </label>
        <label className="span-2">
          Objeto social
          <textarea
            rows={2}
            value={company.meta.objetoSocial}
            onChange={(e) => setMeta('objetoSocial', e.target.value)}
          />
        </label>
        <label className="span-2">
          Referencia a PDF / archivo local (opcional)
          <input
            type="file"
            accept="application/pdf,image/*"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (!file) return
              setMeta(
                'limitacionFuente',
                `Archivo de trabajo cargado localmente: ${file.name} (${Math.round(file.size / 1024)} KB). Las cifras deben digitarse desde este documento; el navegador no extrae automáticamente tablas de PDF escaneados.`,
              )
            }}
          />
        </label>
      </div>

      {blocks.map((block) => (
        <details key={block.key} className="editor-block" open={block.key === 'situacionFinanciera'}>
          <summary>{block.title}</summary>
          <div className="table-wrap">
            <table className="fin-table edit">
              <thead>
                <tr>
                  <th>Partida</th>
                  <th className="num">{company.meta.labelY1}</th>
                  <th className="num">{company.meta.labelY0}</th>
                </tr>
              </thead>
              <tbody>
                {company[block.key].map((row, idx) => (
                  <tr key={`${block.key}-${idx}`}>
                    <td>
                      <input
                        value={row.label}
                        onChange={(e) =>
                          onChange({
                            ...company,
                            [block.key]: updateRows(company[block.key], idx, 'label', e.target.value),
                          })
                        }
                      />
                    </td>
                    <td>
                      <input
                        className="num-input"
                        defaultValue={row.y1 ?? ''}
                        key={`${block.key}-${idx}-y1-${row.y1}`}
                        onBlur={(e) =>
                          onChange({
                            ...company,
                            [block.key]: updateRows(company[block.key], idx, 'y1', e.target.value),
                          })
                        }
                      />
                    </td>
                    <td>
                      <input
                        className="num-input"
                        defaultValue={row.y0 ?? ''}
                        key={`${block.key}-${idx}-y0-${row.y0}`}
                        onBlur={(e) =>
                          onChange({
                            ...company,
                            [block.key]: updateRows(company[block.key], idx, 'y0', e.target.value),
                          })
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ))}
    </div>
  )
}
