import type { CompanyFinancials, MoneyLine } from './types'
import type { EmisorBvc } from './emisoresBvc'

const z = (label: string, y1: number | null = 0, y0: number | null = 0, extra: Partial<MoneyLine> = {}): MoneyLine => ({
  label,
  y1,
  y0,
  ...extra,
})

export function createMinimalCompany(input: {
  emisor: EmisorBvc
  labelY1: string
  labelY0: string
  periodoInicioY1: string
  periodoCierreY1: string
  periodoInicioY0: string
  periodoCierreY0: string
  unidadMonetaria: string
  fuenteUrl: string
  fuenteTitulo: string
  fuenteFechaPublicacion: string
  limitacionFuente: string
  objetoSocial: string
  activo: {
    efectivo: [number, number]
    cxc: [number, number]
    inventarios: [number, number]
    otrosCorrientes?: [number, number]
    totalCorriente: [number, number]
    ppe: [number, number]
    otrosNoCorrientes?: [number, number]
    totalNoCorriente: [number, number]
    total: [number, number]
  }
  pasivo: {
    totalCorriente: [number, number]
    totalNoCorriente: [number, number]
    total: [number, number]
    deudaCorto?: [number, number]
    proveedores?: [number, number]
  }
  patrimonio: {
    total: [number, number]
  }
  resultados: {
    ventas: [number, number]
    costoVentas: [number, number]
    utilidadBruta: [number, number]
    utilidadOperativa?: [number, number]
    rem?: [number, number]
    utilidadAntesImp: [number, number]
    impuesto?: [number, number]
    utilidadNeta: [number, number]
  }
}): CompanyFinancials {
  const { activo: a, pasivo: p, patrimonio: pat, resultados: r } = input
  const sf: MoneyLine[] = [
    z('ACTIVO', null, null, { section: true, bold: true }),
    z('Activos corrientes', null, null, { bold: true }),
    z('Efectivo y equivalentes al efectivo', a.efectivo[0], a.efectivo[1], { indent: 1 }),
    z('Cuentas por cobrar comerciales, neto', a.cxc[0], a.cxc[1], { indent: 1 }),
    z('Inventarios', a.inventarios[0], a.inventarios[1], { indent: 1 }),
    ...(a.otrosCorrientes
      ? [z('Otros activos corrientes', a.otrosCorrientes[0], a.otrosCorrientes[1], { indent: 1 })]
      : []),
    z('Total activos corrientes', a.totalCorriente[0], a.totalCorriente[1], { bold: true }),
    z('Activos no corrientes', null, null, { bold: true }),
    z('Propiedades, plantas y equipos', a.ppe[0], a.ppe[1], { indent: 1 }),
    ...(a.otrosNoCorrientes
      ? [z('Otros activos no corrientes', a.otrosNoCorrientes[0], a.otrosNoCorrientes[1], { indent: 1 })]
      : []),
    z('Total activos no corrientes', a.totalNoCorriente[0], a.totalNoCorriente[1], { bold: true }),
    z('TOTAL ACTIVO', a.total[0], a.total[1], { bold: true }),
    z('PASIVO', null, null, { section: true, bold: true }),
    z('Pasivos corrientes', null, null, { bold: true }),
    ...(p.deudaCorto ? [z('Deuda financiera', p.deudaCorto[0], p.deudaCorto[1], { indent: 1 })] : []),
    ...(p.proveedores
      ? [z('Acreedores comerciales y otras cuentas por pagar', p.proveedores[0], p.proveedores[1], { indent: 1 })]
      : []),
    z('Total pasivos corrientes', p.totalCorriente[0], p.totalCorriente[1], { bold: true }),
    z('Pasivos no corrientes', null, null, { bold: true }),
    z('Total pasivos no corrientes', p.totalNoCorriente[0], p.totalNoCorriente[1], { bold: true }),
    z('TOTAL PASIVO', p.total[0], p.total[1], { bold: true }),
    z('PATRIMONIO', null, null, { section: true, bold: true }),
    z('TOTAL PATRIMONIO', pat.total[0], pat.total[1], { bold: true }),
    z('TOTAL PASIVO Y PATRIMONIO', a.total[0], a.total[1], { bold: true }),
  ]

  const re: MoneyLine[] = [
    z('Ingresos de operación', r.ventas[0], r.ventas[1], { bold: true }),
    z('Costo de ventas', r.costoVentas[0], r.costoVentas[1]),
    z('Utilidad bruta', r.utilidadBruta[0], r.utilidadBruta[1], { bold: true }),
    ...(r.utilidadOperativa
      ? [z('Utilidad en operaciones', r.utilidadOperativa[0], r.utilidadOperativa[1], { bold: true })]
      : []),
    ...(r.rem ? [z('Resultado monetario del ejercicio (REME)', r.rem[0], r.rem[1], { bold: true })] : []),
    z('Utilidad antes de impuesto sobre la renta', r.utilidadAntesImp[0], r.utilidadAntesImp[1], {
      bold: true,
    }),
    ...(r.impuesto ? [z('Impuesto sobre la renta', r.impuesto[0], r.impuesto[1])] : []),
    z(
      r.utilidadNeta[0] < 0 || r.utilidadNeta[1] < 0 ? 'Pérdida neta' : 'Utilidad neta',
      r.utilidadNeta[0],
      r.utilidadNeta[1],
      { bold: true },
    ),
  ]

  return {
    meta: {
      id: input.emisor.id,
      razonSocial: input.emisor.nombre,
      ticker: input.emisor.ticker,
      rif: 'Ver ficha BVC / informe',
      rifFuente: 'Informe publicado en la Bolsa de Valores de Caracas',
      objetoSocial: input.objetoSocial,
      subsidiarias: ['Ver notas del informe auditado'],
      marcas: [],
      sector: input.emisor.sector,
      periodoInicioY1: input.periodoInicioY1,
      periodoCierreY1: input.periodoCierreY1,
      periodoInicioY0: input.periodoInicioY0,
      periodoCierreY0: input.periodoCierreY0,
      labelY1: input.labelY1,
      labelY0: input.labelY0,
      unidadMonetaria: input.unidadMonetaria,
      marcoContable: ['VEN-NIF GE', 'NIC 1', 'NIC 29'],
      fuenteUrl: input.fuenteUrl,
      fuenteTitulo: input.fuenteTitulo,
      fuenteFechaPublicacion: input.fuenteFechaPublicacion,
      limitacionFuente: input.limitacionFuente,
      auditoria: 'Estados publicados como auditados en la BVC',
    },
    situacionFinanciera: sf,
    resultados: re,
    flujoEfectivo: [
      z('Detalle de flujo: ver informe completo en la BVC', null, null, { section: true, bold: true }),
      z('Utilidad neta / pérdida neta', r.utilidadNeta[0], r.utilidadNeta[1]),
    ],
    patrimonio: [
      z('Total patrimonio', pat.total[0], pat.total[1], { bold: true }),
    ],
    validacionFuente: [],
    guiasEstados: [],
    notas: [],
    analisisIntegral: [],
    defensaOral: [],
  }
}

export function createPendingCompany(emisor: EmisorBvc): CompanyFinancials {
  return {
    meta: {
      id: emisor.id,
      razonSocial: emisor.nombre,
      ticker: emisor.ticker,
      rif: 'Pendiente de extracción',
      rifFuente: 'Se completará con el informe BVC',
      objetoSocial: `Emisora del sector ${emisor.sector}, cotizada en la Bolsa de Valores de Caracas.`,
      subsidiarias: [],
      marcas: [],
      sector: emisor.sector,
      periodoInicioY1: '—',
      periodoCierreY1: '—',
      periodoInicioY0: '—',
      periodoCierreY0: '—',
      labelY1: 'Pendiente',
      labelY0: 'Pendiente',
      unidadMonetaria: 'Se tomará del informe auditado BVC',
      marcoContable: ['VEN-NIF GE', 'NIC 1', 'NIC 29'],
      fuenteUrl: emisor.informeUrl ?? 'https://www.bolsadecaracas.com/?s=' + encodeURIComponent(emisor.nombre),
      fuenteTitulo: `Buscar informe de ${emisor.nombre} en la BVC`,
      fuenteFechaPublicacion: 'Pendiente',
      limitacionFuente:
        'Esta emisora ya está en el catálogo de la app. Todavía no extrajimos automáticamente todas sus cifras del informe BVC. Puedes abrir la fuente y, mientras tanto, revisar las empresas marcadas como “listas”.',
      auditoria: 'Pendiente de carga',
    },
    situacionFinanciera: [],
    resultados: [],
    flujoEfectivo: [],
    patrimonio: [],
    validacionFuente: [],
    guiasEstados: [],
    notas: [
      {
        titulo: 'Estado del informe',
        cuerpo:
          'La empresa cotiza en la BVC. El análisis completo (tablas + índices + explicación) aparece solo cuando ya extrajimos las cifras del informe publicado. Seguimos ampliando el catálogo con datos reales, sin inventar números.',
      },
    ],
    analisisIntegral: [
      `${emisor.nombre} (${emisor.ticker}) forma parte del mercado de la Bolsa de Valores de Caracas, sector ${emisor.sector}.`,
      'Aún no tenemos aquí las tablas auditadas cargadas. Por eso no calculamos índices inventados: preferimos esperar cifras reales de la BVC.',
      'Abre el enlace de fuente para ver el informe publicado y, en esta app, elige por ahora una empresa marcada como lista (por ejemplo Corimon, EFE, Grupo Químico o Manpa).',
    ],
    defensaOral: [
      {
        pregunta: '¿Qué digo si me preguntan por esta emisora?',
        respuesta: `Que cotiza en la BVC como ${emisor.ticker}, sector ${emisor.sector}, y que el análisis numérico completo se hace con el informe auditado publicado en bolsadecaracas.com.`,
      },
    ],
  }
}
