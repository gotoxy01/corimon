import type { MoneyLine } from '../data/types'
import { formatBs } from '../lib/format'

interface Props {
  title: string
  subtitle?: string
  labelY1: string
  labelY0: string
  rows: MoneyLine[]
  moneyDecimals?: number
}

function cellDecimals(value: number | null | undefined, fallback: number): number {
  if (value === null || value === undefined) return fallback
  const abs = Math.abs(value)
  if (abs > 0 && abs < 100) return 2
  return fallback
}

export function StatementTable({
  title,
  subtitle,
  labelY1,
  labelY0,
  rows,
  moneyDecimals = 0,
}: Props) {
  return (
    <div className="statement-block">
      <h3>{title}</h3>
      {subtitle ? <p className="muted">{subtitle}</p> : null}
      <div className="table-wrap">
        <table className="fin-table">
          <thead>
            <tr>
              <th>Partida</th>
              <th>Nota</th>
              <th className="num">{labelY1}</th>
              <th className="num">{labelY0}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => {
              const empty = row.section && row.y1 === null && row.y0 === null
              return (
                <tr
                  key={`${row.label}-${idx}`}
                  className={[row.section ? 'section-row' : '', row.bold ? 'bold-row' : '']
                    .filter(Boolean)
                    .join(' ')}
                >
                  <td style={{ paddingLeft: `${12 + (row.indent ?? 0) * 16}px` }}>{row.label}</td>
                  <td className="note-col">{row.note ?? ''}</td>
                  <td className="num">
                    {empty ? '' : formatBs(row.y1, cellDecimals(row.y1, moneyDecimals))}
                  </td>
                  <td className="num">
                    {empty ? '' : formatBs(row.y0, cellDecimals(row.y0, moneyDecimals))}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
