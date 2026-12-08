import type { CompanyFinancials } from '../data/types'
import { StatementTable } from './StatementTable'

export function EstadosFinancieros({ company }: { company: CompanyFinancials }) {
  const { meta } = company
  const unit = `Unidad: ${meta.unidadMonetaria}. Reclasificado por liquidez (activo) y exigibilidad (pasivo) para análisis.`

  return (
    <section id="estados" className="report-section">
      <h2>Los números de los dos años</h2>
      <p className="lead">
        Abajo están las tablas comparativas ({meta.labelY0} y {meta.labelY1}). No hace falta
        memorizarlas: en la siguiente sección te contamos, en palabras, qué pasó.
      </p>

      <StatementTable
        title="Balance (situación financiera)"
        subtitle={unit}
        labelY1={meta.labelY1}
        labelY0={meta.labelY0}
        rows={company.situacionFinanciera}
      />

      <StatementTable
        title="Resultados del período"
        subtitle={`Presentación por naturaleza · ${meta.unidadMonetaria}`}
        labelY1={meta.labelY1}
        labelY0={meta.labelY0}
        rows={company.resultados}
        moneyDecimals={0}
      />

      <StatementTable
        title="Flujo de efectivo"
        subtitle="Operación, inversión, financiamiento y efecto del tipo de cambio / inflación"
        labelY1={meta.labelY1}
        labelY0={meta.labelY0}
        rows={company.flujoEfectivo}
      />

      <StatementTable
        title="Cambios en el patrimonio"
        subtitle="Cómo se movió lo de los dueños entre un año y otro"
        labelY1={meta.labelY1}
        labelY0={meta.labelY0}
        rows={company.patrimonio}
      />
    </section>
  )
}
