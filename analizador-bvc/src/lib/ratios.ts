import type { CompanyFinancials, MoneyLine } from '../data/types'
import { formatBs, formatPct, formatRatio, safeDiv } from './format'

function line(rows: MoneyLine[], ...labels: string[]): { y1: number; y0: number } {
  const row = rows.find((r) => labels.includes(r.label))
  return { y1: row?.y1 ?? 0, y0: row?.y0 ?? 0 }
}

export interface RatioStep {
  id: string
  grupo: 'Liquidez' | 'Actividad' | 'Endeudamiento' | 'Rentabilidad'
  nombre: string
  formula: string
  sustitucionY1: string
  resultadoY1: string
  sustitucionY0: string
  resultadoY0: string
  interpretacion: string
  rawY1: number | null
  rawY0: number | null
}

export function extractBalances(company: CompanyFinancials) {
  const sf = company.situacionFinanciera
  const re = company.resultados
  return {
    activoCorriente: line(sf, 'Total activos corrientes', 'Total Activo Corriente'),
    pasivoCorriente: line(sf, 'Total pasivos corrientes', 'Total Pasivo Corriente'),
    inventario: line(sf, 'Inventarios', 'Inventarios, neto'),
    cxc: line(
      sf,
      'Deudores comerciales y otras cuentas por cobrar',
      'Cuentas por cobrar comerciales, neto',
    ),
    efectivo: line(sf, 'Efectivo y equivalentes al efectivo', 'Efectivo y equivalentes de efectivo'),
    activoTotal: line(sf, 'TOTAL ACTIVO', 'Total activo'),
    pasivoTotal: line(sf, 'TOTAL PASIVO', 'Total pasivo'),
    patrimonio: line(sf, 'TOTAL PATRIMONIO', 'Total patrimonio'),
    ventas: line(re, 'Ingresos por ventas y servicios', 'Ingresos de operación', 'Ventas netas'),
    consumoMp: line(re, 'Consumo de materia primas y envases', 'Costo de ventas'),
    materiales: line(re, 'Materiales auxiliares'),
    utilidadNeta: line(re, 'Utilidad neta', 'Pérdida neta'),
    rem: line(re, 'Resultado monetario del ejercicio (REME)', 'Resultado monetario'),
    utilidadAntesImp: line(
      re,
      'Utilidad antes de impuesto sobre la renta',
      'Pérdida antes de impuesto',
    ),
  }
}

export function computeRatios(company: CompanyFinancials): RatioStep[] {
  const b = extractBalances(company)
  const y1 = company.meta.labelY1
  const y0 = company.meta.labelY0

  const cogsY1 = Math.abs(b.consumoMp.y1) + Math.abs(b.materiales.y1)
  const cogsY0 = Math.abs(b.consumoMp.y0) + Math.abs(b.materiales.y0)
  const utilidadBrutaY1 = b.ventas.y1 - cogsY1
  const utilidadBrutaY0 = b.ventas.y0 - cogsY0

  // Resultado operativo estimado = utilidad antes de IS − REME − ingresos financieros + gastos intereses + diferencial (se recalcula por líneas)
  const ingresosFin = line(company.resultados, 'Ingresos financieros')
  const gastosInt = line(company.resultados, 'Gastos de intereses')
  const difFx = line(company.resultados, 'Diferencial cambiario, neto')
  const opY1 = b.utilidadAntesImp.y1 - b.rem.y1 - ingresosFin.y1 - gastosInt.y1 - difFx.y1
  const opY0 = b.utilidadAntesImp.y0 - b.rem.y0 - ingresosFin.y0 - gastosInt.y0 - difFx.y0

  const invPromY1 = (b.inventario.y1 + b.inventario.y0) / 2
  const cxcPromY1 = (b.cxc.y1 + b.cxc.y0) / 2
  // Para 2022 usamos el mismo promedio de los dos cierres publicados (único promedio disponible sin saldo 2021 de CxC/Inv en situación)
  const invPromY0 = invPromY1
  const cxcPromY0 = cxcPromY1

  const rcY1 = safeDiv(b.activoCorriente.y1, b.pasivoCorriente.y1)
  const rcY0 = safeDiv(b.activoCorriente.y0, b.pasivoCorriente.y0)
  const acidoY1 = safeDiv(b.activoCorriente.y1 - b.inventario.y1, b.pasivoCorriente.y1)
  const acidoY0 = safeDiv(b.activoCorriente.y0 - b.inventario.y0, b.pasivoCorriente.y0)
  const ctnY1 = b.activoCorriente.y1 - b.pasivoCorriente.y1
  const ctnY0 = b.activoCorriente.y0 - b.pasivoCorriente.y0

  const rotInvY1 = safeDiv(cogsY1, invPromY1)
  const rotInvY0 = safeDiv(cogsY0, invPromY0)
  const rotCxcY1 = safeDiv(b.ventas.y1, cxcPromY1)
  const rotCxcY0 = safeDiv(b.ventas.y0, cxcPromY0)
  const ppcY1 = rotCxcY1 ? 365 / rotCxcY1 : null
  const ppcY0 = rotCxcY0 ? 365 / rotCxcY0 : null

  const endY1 = safeDiv(b.pasivoTotal.y1, b.activoTotal.y1)
  const endY0 = safeDiv(b.pasivoTotal.y0, b.activoTotal.y0)
  const apalY1 = safeDiv(b.pasivoTotal.y1, b.patrimonio.y1)
  const apalY0 = safeDiv(b.pasivoTotal.y0, b.patrimonio.y0)
  const concY1 = safeDiv(b.pasivoCorriente.y1, b.pasivoTotal.y1)
  const concY0 = safeDiv(b.pasivoCorriente.y0, b.pasivoTotal.y0)

  const mbY1 = safeDiv(utilidadBrutaY1, b.ventas.y1)
  const mbY0 = safeDiv(utilidadBrutaY0, b.ventas.y0)
  const moY1 = safeDiv(opY1, b.ventas.y1)
  const moY0 = safeDiv(opY0, b.ventas.y0)
  const mnY1 = safeDiv(b.utilidadNeta.y1, b.ventas.y1)
  const mnY0 = safeDiv(b.utilidadNeta.y0, b.ventas.y0)
  const roaY1 = safeDiv(b.utilidadNeta.y1, b.activoTotal.y1)
  const roaY0 = safeDiv(b.utilidadNeta.y0, b.activoTotal.y0)
  const roeY1 = safeDiv(b.utilidadNeta.y1, b.patrimonio.y1)
  const roeY0 = safeDiv(b.utilidadNeta.y0, b.patrimonio.y0)

  return [
    {
      id: 'razon-corriente',
      grupo: 'Liquidez',
      nombre: 'Razón corriente',
      formula: 'Activo corriente ÷ Pasivo corriente',
      sustitucionY1: `${formatBs(b.activoCorriente.y1)} ÷ ${formatBs(b.pasivoCorriente.y1)}`,
      resultadoY1: `${formatRatio(rcY1)} veces`,
      sustitucionY0: `${formatBs(b.activoCorriente.y0)} ÷ ${formatBs(b.pasivoCorriente.y0)}`,
      resultadoY0: `${formatRatio(rcY0)} veces`,
      interpretacion: `En ${y1} cubre ${formatRatio(rcY1)} veces el pasivo corriente (${formatRatio(rcY0)} en ${y0}). La mejora es fuerte, pero está sesgada por inventarios reexpresados bajo NIC 29.`,
      rawY1: rcY1,
      rawY0: rcY0,
    },
    {
      id: 'prueba-acida',
      grupo: 'Liquidez',
      nombre: 'Prueba ácida',
      formula: '(Activo corriente − Inventarios) ÷ Pasivo corriente',
      sustitucionY1: `(${formatBs(b.activoCorriente.y1)} − ${formatBs(b.inventario.y1)}) ÷ ${formatBs(b.pasivoCorriente.y1)}`,
      resultadoY1: `${formatRatio(acidoY1)} veces`,
      sustitucionY0: `(${formatBs(b.activoCorriente.y0)} − ${formatBs(b.inventario.y0)}) ÷ ${formatBs(b.pasivoCorriente.y0)}`,
      resultadoY0: `${formatRatio(acidoY0)} veces`,
      interpretacion: `Sin inventarios, la cobertura es ${formatRatio(acidoY1)}× en ${y1} vs ${formatRatio(acidoY0)}× en ${y0}. Muestra liquidez inmediata más ajustada que la razón corriente.`,
      rawY1: acidoY1,
      rawY0: acidoY0,
    },
    {
      id: 'capital-trabajo',
      grupo: 'Liquidez',
      nombre: 'Capital de trabajo neto',
      formula: 'Activo corriente − Pasivo corriente',
      sustitucionY1: `${formatBs(b.activoCorriente.y1)} − ${formatBs(b.pasivoCorriente.y1)}`,
      resultadoY1: `Bs. ${formatBs(ctnY1)}`,
      sustitucionY0: `${formatBs(b.activoCorriente.y0)} − ${formatBs(b.pasivoCorriente.y0)}`,
      resultadoY0: `Bs. ${formatBs(ctnY0)}`,
      interpretacion: `CTN positivo y creciente en bolívares constantes; la calidad depende de la realizabilidad del inventario y de la CxC.`,
      rawY1: ctnY1,
      rawY0: ctnY0,
    },
    {
      id: 'rot-inv',
      grupo: 'Actividad',
      nombre: 'Rotación de inventarios',
      formula: 'Costo de ventas aproximado ÷ Inventario promedio',
      sustitucionY1: `${formatBs(cogsY1)} ÷ ${formatBs(invPromY1)}`,
      resultadoY1: `${formatRatio(rotInvY1)} veces`,
      sustitucionY0: `${formatBs(cogsY0)} ÷ ${formatBs(invPromY0)}`,
      resultadoY0: `${formatRatio(rotInvY0)} veces`,
      interpretacion: `Proxy de COGS = consumo de MP/envases + materiales auxiliares (estado por naturaleza). Rotación baja implica capital inmovilizado en existencias reexpresadas.`,
      rawY1: rotInvY1,
      rawY0: rotInvY0,
    },
    {
      id: 'rot-cxc',
      grupo: 'Actividad',
      nombre: 'Rotación de cuentas por cobrar',
      formula: 'Ventas netas ÷ CxC promedio',
      sustitucionY1: `${formatBs(b.ventas.y1)} ÷ ${formatBs(cxcPromY1)}`,
      resultadoY1: `${formatRatio(rotCxcY1)} veces`,
      sustitucionY0: `${formatBs(b.ventas.y0)} ÷ ${formatBs(cxcPromY0)}`,
      resultadoY0: `${formatRatio(rotCxcY0)} veces`,
      interpretacion: `Mide cuántas veces se cobra la cartera en el año. Usamos el promedio de los dos cierres publicados.`,
      rawY1: rotCxcY1,
      rawY0: rotCxcY0,
    },
    {
      id: 'ppc',
      grupo: 'Actividad',
      nombre: 'Período promedio de cobro',
      formula: '365 ÷ Rotación de CxC',
      sustitucionY1: `365 ÷ ${formatRatio(rotCxcY1)}`,
      resultadoY1: `${formatRatio(ppcY1, 1)} días`,
      sustitucionY0: `365 ÷ ${formatRatio(rotCxcY0)}`,
      resultadoY0: `${formatRatio(ppcY0, 1)} días`,
      interpretacion: `Días promedio para convertir ventas en efectivo. Comparar con política comercial del sector pinturas/empaques.`,
      rawY1: ppcY1,
      rawY0: ppcY0,
    },
    {
      id: 'endeudamiento',
      grupo: 'Endeudamiento',
      nombre: 'Nivel de endeudamiento total',
      formula: 'Pasivo total ÷ Activo total',
      sustitucionY1: `${formatBs(b.pasivoTotal.y1)} ÷ ${formatBs(b.activoTotal.y1)}`,
      resultadoY1: formatPct(endY1),
      sustitucionY0: `${formatBs(b.pasivoTotal.y0)} ÷ ${formatBs(b.activoTotal.y0)}`,
      resultadoY0: formatPct(endY0),
      interpretacion: `Proporción del activo financiada con terceros. Descenso en ${y1} indica desapalancamiento contable en moneda constante.`,
      rawY1: endY1,
      rawY0: endY0,
    },
    {
      id: 'apalancamiento',
      grupo: 'Endeudamiento',
      nombre: 'Apalancamiento (Pasivo / Patrimonio)',
      formula: 'Pasivo total ÷ Patrimonio total',
      sustitucionY1: `${formatBs(b.pasivoTotal.y1)} ÷ ${formatBs(b.patrimonio.y1)}`,
      resultadoY1: `${formatRatio(apalY1)} veces`,
      sustitucionY0: `${formatBs(b.pasivoTotal.y0)} ÷ ${formatBs(b.patrimonio.y0)}`,
      resultadoY0: `${formatRatio(apalY0)} veces`,
      interpretacion: `Cuántos bolívares de pasivo hay por cada bolívar de patrimonio. Mejora si el ratio cae entre años.`,
      rawY1: apalY1,
      rawY0: apalY0,
    },
    {
      id: 'concentracion-cp',
      grupo: 'Endeudamiento',
      nombre: 'Concentración de deuda a corto plazo',
      formula: 'Pasivo corriente ÷ Pasivo total',
      sustitucionY1: `${formatBs(b.pasivoCorriente.y1)} ÷ ${formatBs(b.pasivoTotal.y1)}`,
      resultadoY1: formatPct(concY1),
      sustitucionY0: `${formatBs(b.pasivoCorriente.y0)} ÷ ${formatBs(b.pasivoTotal.y0)}`,
      resultadoY0: formatPct(concY0),
      interpretacion: `Peso de obligaciones exigibles en el corto plazo. En Corimon el pasivo no corriente está dominado por impuesto diferido (no “deuda bancaria” LP).`,
      rawY1: concY1,
      rawY0: concY0,
    },
    {
      id: 'margen-bruto',
      grupo: 'Rentabilidad',
      nombre: 'Margen bruto (aproximado)',
      formula: '(Ventas − Consumo MP/envases − Materiales auxiliares) ÷ Ventas',
      sustitucionY1: `(${formatBs(b.ventas.y1)} − ${formatBs(cogsY1)}) ÷ ${formatBs(b.ventas.y1)}`,
      resultadoY1: formatPct(mbY1),
      sustitucionY0: `(${formatBs(b.ventas.y0)} − ${formatBs(cogsY0)}) ÷ ${formatBs(b.ventas.y0)}`,
      resultadoY0: formatPct(mbY0),
      interpretacion: `Proxy necesario porque el estado está por naturaleza (no por función). No incluye MOD ni CIF no desglosados.`,
      rawY1: mbY1,
      rawY0: mbY0,
    },
    {
      id: 'margen-operativo',
      grupo: 'Rentabilidad',
      nombre: 'Margen operativo (estimado sin REME ni resultado financiero/FX)',
      formula: 'Resultado operativo estimado ÷ Ventas',
      sustitucionY1: `${formatBs(opY1)} ÷ ${formatBs(b.ventas.y1)}`,
      resultadoY1: formatPct(moY1),
      sustitucionY0: `${formatBs(opY0)} ÷ ${formatBs(b.ventas.y0)}`,
      resultadoY0: formatPct(moY0),
      interpretacion: `Se elimina REME, intereses, ingresos financieros y diferencial cambiario de la utilidad antes de impuesto para aproximar el margen del negocio.`,
      rawY1: moY1,
      rawY0: moY0,
    },
    {
      id: 'margen-neto',
      grupo: 'Rentabilidad',
      nombre: 'Margen neto',
      formula: 'Utilidad neta ÷ Ventas',
      sustitucionY1: `${formatBs(b.utilidadNeta.y1)} ÷ ${formatBs(b.ventas.y1)}`,
      resultadoY1: formatPct(mnY1),
      sustitucionY0: `${formatBs(b.utilidadNeta.y0)} ÷ ${formatBs(b.ventas.y0)}`,
      resultadoY0: formatPct(mnY0),
      interpretacion: `Margen contable final. En hiperinflación está muy influido por REME; contrastar con flujo operativo.`,
      rawY1: mnY1,
      rawY0: mnY0,
    },
    {
      id: 'roa',
      grupo: 'Rentabilidad',
      nombre: 'ROA',
      formula: 'Utilidad neta ÷ Activo total',
      sustitucionY1: `${formatBs(b.utilidadNeta.y1)} ÷ ${formatBs(b.activoTotal.y1)}`,
      resultadoY1: formatPct(roaY1),
      sustitucionY0: `${formatBs(b.utilidadNeta.y0)} ÷ ${formatBs(b.activoTotal.y0)}`,
      resultadoY0: formatPct(roaY0),
      interpretacion: `Rentabilidad del activo en moneda constante. Útil para ver eficiencia global, con la salvedad del REME.`,
      rawY1: roaY1,
      rawY0: roaY0,
    },
    {
      id: 'roe',
      grupo: 'Rentabilidad',
      nombre: 'ROE',
      formula: 'Utilidad neta ÷ Patrimonio total',
      sustitucionY1: `${formatBs(b.utilidadNeta.y1)} ÷ ${formatBs(b.patrimonio.y1)}`,
      resultadoY1: formatPct(roeY1),
      sustitucionY0: `${formatBs(b.utilidadNeta.y0)} ÷ ${formatBs(b.patrimonio.y0)}`,
      resultadoY0: formatPct(roeY0),
      interpretacion: `Retorno contable al accionista. Sube si la utilidad crece más que el patrimonio reexpresado.`,
      rawY1: roeY1,
      rawY0: roeY0,
    },
  ]
}
