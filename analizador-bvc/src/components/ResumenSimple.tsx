import { useMemo } from 'react'
import type { CompanyFinancials } from '../data/types'
import { computeRatios, extractBalances } from '../lib/ratios'
import { formatBs, formatPct, formatRatio } from '../lib/format'

export function ResumenSimple({ company }: { company: CompanyFinancials }) {
  const b = useMemo(() => extractBalances(company), [company])
  const ratios = useMemo(() => computeRatios(company), [company])
  const get = (id: string) => ratios.find((r) => r.id === id)

  const rc = get('razon-corriente')
  const acido = get('prueba-acida')
  const end = get('endeudamiento')
  const mn = get('margen-neto')
  const roe = get('roe')

  const y1 = company.meta.labelY1
  const y0 = company.meta.labelY0

  return (
    <section id="resumen" className="report-section">
      <h2>Empecemos por lo simple</h2>
      <p className="lead">
        Si solo tuvieras un minuto para entender {company.meta.razonSocial}, esto es lo esencial.
      </p>

      <div className="plain-box">
        <p>
          <strong>¿Qué hace la empresa?</strong> {company.meta.objetoSocial}
        </p>
        <p>
          <strong>¿Qué años estamos comparando?</strong> {y0} y {y1}. Los números están en moneda
          constante para que la inflación no nos confunda.
        </p>
        <p>
          <strong>¿Cuánto tiene y cuánto debe?</strong> Al cierre más reciente el activo total es
          Bs. {formatBs(b.activoTotal.y1)} y el pasivo total Bs. {formatBs(b.pasivoTotal.y1)}. A los
          dueños les corresponde un patrimonio de Bs. {formatBs(b.patrimonio.y1)}.
        </p>
        <p>
          <strong>¿Vendió y ganó?</strong> Ventas Bs. {formatBs(b.ventas.y1)} y utilidad neta Bs.{' '}
          {formatBs(b.utilidadNeta.y1)} en {y1} (antes: utilidad Bs. {formatBs(b.utilidadNeta.y0)}).
        </p>
      </div>

      <div className="summary-cards">
        <article>
          <h3>¿Puede pagar lo de corto plazo?</h3>
          <p className="big-num">{formatRatio(rc?.rawY1 ?? null)}×</p>
          <p>
            Razón corriente en {y1} (antes {formatRatio(rc?.rawY0 ?? null)}×). En palabras: por cada
            bolívar que vence pronto, tiene {formatRatio(rc?.rawY1 ?? null)} de respaldo en el corto
            plazo.
          </p>
          <p className="tiny">
            Si quitamos inventarios (prueba ácida): {formatRatio(acido?.rawY1 ?? null)}×.
          </p>
        </article>
        <article>
          <h3>¿Cuánto depende de deudas?</h3>
          <p className="big-num">{formatPct(end?.rawY1 ?? null)}</p>
          <p>
            Eso es el porcentaje del activo financiado con pasivos en {y1} (antes{' '}
            {formatPct(end?.rawY0 ?? null)}). Mientras más bajo, más respaldo de los dueños.
          </p>
        </article>
        <article>
          <h3>¿Qué tan rentable se ve?</h3>
          <p className="big-num">{formatPct(mn?.rawY1 ?? null)}</p>
          <p>
            Margen neto en {y1}: de cada 100 que vende, quedan unos{' '}
            {((mn?.rawY1 ?? 0) * 100).toFixed(0)} de utilidad contable. El ROE (retorno a dueños) es{' '}
            {formatPct(roe?.rawY1 ?? null)}.
          </p>
          <p className="tiny">
            Ojo: en Venezuela hay que mirar también el REME (efecto inflación) y si hubo caja de
            verdad.
          </p>
        </article>
      </div>
    </section>
  )
}
