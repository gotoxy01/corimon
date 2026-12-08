import type { CompanyFinancials } from './types'

/** Valores del informe en millones de Bs. constantes × 1.000.000 para trabajar en bolívares. */
const M = (n: number) => Math.round(n * 1_000_000)

/**
 * Fuente BVC (imágenes de estados):
 * https://www.bolsadecaracas.com/productos-efe-s-a-y-subsidiaria-estados-financieros-auditados-septiembre-2024-2023/
 */
export const efe: CompanyFinancials = {
  meta: {
    id: 'efe',
    razonSocial: 'PRODUCTOS EFE, S.A. y Subsidiaria',
    ticker: 'EFE',
    rif: 'Por confirmar en ficha BVC',
    rifFuente: 'No aparece en las páginas de estados publicadas como imagen',
    objetoSocial:
      'Elaboración y comercialización de helados y productos congelados de consumo masivo en Venezuela.',
    subsidiarias: ['Subsidiaria consolidada (según informe BVC)'],
    marcas: ['EFE'],
    sector: 'Consumo — helados y congelados',
    periodoInicioY1: '01/10/2023',
    periodoCierreY1: '30/09/2024',
    periodoInicioY0: '01/10/2022',
    periodoCierreY0: '30/09/2023',
    labelY1: '2024 (cierre 30/09/2024)',
    labelY0: '2023 (cierre 30/09/2023)',
    unidadMonetaria: 'Bolívares constantes (el informe original viene en millones; aquí se muestran convertidos)',
    marcoContable: ['VEN-NIF GE', 'NIC 1', 'NIC 29', 'NIC 7 (cuando el flujo esté publicado)'],
    fuenteUrl:
      'https://www.bolsadecaracas.com/productos-efe-s-a-y-subsidiaria-estados-financieros-auditados-septiembre-2024-2023/',
    fuenteTitulo: 'PRODUCTOS EFE — Estados financieros auditados septiembre 2024-2023',
    fuenteFechaPublicacion: '5 de diciembre de 2024',
    limitacionFuente:
      'Cifras tomadas de las imágenes públicas de la BVC (situación financiera, resultados, ORI y patrimonio). El flujo de efectivo completo no vino en esas cuatro páginas; por eso esa sección queda resumida.',
    auditoria: 'Estados consolidados auditados (publicación BVC)',
  },

  situacionFinanciera: [
    { label: 'ACTIVO', y1: null, y0: null, section: true, bold: true },
    { label: 'Activos corrientes', y1: null, y0: null, bold: true },
    { label: 'Efectivo y equivalentes al efectivo', note: '7', y1: M(58.7), y0: M(33.7), indent: 1 },
    {
      label: 'Cuentas por cobrar comerciales, neto',
      note: '6',
      y1: M(8.9),
      y0: M(12.8),
      indent: 1,
    },
    { label: 'Cuentas por cobrar a relacionadas', note: '14', y1: M(2.6), y0: M(0.5), indent: 1 },
    { label: 'Inventarios, neto', note: '5', y1: M(60.1), y0: M(33.3), indent: 1 },
    { label: 'Otros activos', note: '4', y1: M(3.3), y0: M(6.9), indent: 1 },
    { label: 'Total activos corrientes', y1: M(133.6), y0: M(87.2), bold: true },
    { label: 'Activos no corrientes', y1: null, y0: null, bold: true },
    { label: 'Propiedades, plantas y equipos', note: '3', y1: M(369.6), y0: M(416.0), indent: 1 },
    {
      label: 'Cuentas por cobrar a relacionada (largo plazo)',
      note: '14',
      y1: M(162.2),
      y0: M(766.6),
      indent: 1,
    },
    { label: 'Total activos no corrientes', y1: M(531.8), y0: M(1182.6), bold: true },
    { label: 'TOTAL ACTIVO', y1: M(665.4), y0: M(1269.8), bold: true },
    { label: 'PASIVO', y1: null, y0: null, section: true, bold: true },
    { label: 'Pasivos corrientes', y1: null, y0: null, bold: true },
    { label: 'Cuentas por pagar a relacionadas', note: '14', y1: M(10.1), y0: M(406.1), indent: 1 },
    { label: 'Cuentas por pagar comerciales', note: '11', y1: M(3.8), y0: M(11.8), indent: 1 },
    { label: 'Impuesto sobre la renta por pagar', note: '13', y1: M(1.7), y0: M(0.5), indent: 1 },
    { label: 'Otros pasivos', note: '12', y1: M(7.3), y0: M(5.4), indent: 1 },
    { label: 'Total pasivos corrientes', y1: M(22.9), y0: M(423.8), bold: true },
    { label: 'Pasivos no corrientes', y1: null, y0: null, bold: true },
    { label: 'Impuesto diferido', note: '13', y1: M(125.1), y0: M(143.7), indent: 1 },
    { label: 'Provisión beneficios sociales', note: '10', y1: M(0.9), y0: M(1.8), indent: 1 },
    { label: 'Plan de beneficios definidos', note: '9', y1: M(148.2), y0: M(103.7), indent: 1 },
    { label: 'Total pasivos no corrientes', y1: M(274.2), y0: M(249.2), bold: true },
    { label: 'TOTAL PASIVO', y1: M(297.1), y0: M(673.0), bold: true },
    { label: 'PATRIMONIO', y1: null, y0: null, section: true, bold: true },
    { label: 'Capital social actualizado', note: '8', y1: M(244.5), y0: M(244.5), indent: 1 },
    { label: 'Resultado por traducción de subsidiaria', y1: M(874.2), y0: M(1021.2), indent: 1 },
    { label: 'Superávit por revalorización', y1: M(193.8), y0: M(224.1), indent: 1 },
    { label: 'Obligaciones laborales (patrimonio)', y1: M(-434.1), y0: M(-472.3), indent: 1 },
    { label: 'Reserva patrimonial', y1: M(147.4), y0: M(147.4), indent: 1 },
    { label: 'Reserva legal', y1: M(24.4), y0: M(24.4), indent: 1 },
    { label: 'Pérdidas acumuladas', y1: M(-681.9), y0: M(-592.5), indent: 1 },
    { label: 'TOTAL PATRIMONIO', y1: M(368.3), y0: M(596.8), bold: true },
    { label: 'TOTAL PASIVO Y PATRIMONIO', y1: M(665.4), y0: M(1269.8), bold: true },
  ],

  resultados: [
    { label: 'Ingresos de operación', y1: M(266.0), y0: M(261.9), bold: true },
    { label: 'Costo de ventas', y1: M(-217.2), y0: M(-202.7) },
    { label: 'Utilidad bruta', y1: M(48.8), y0: M(59.2), bold: true },
    { label: 'Gastos de distribución y ventas', y1: M(-93.5), y0: M(-117.7) },
    { label: 'Gastos de administración', y1: M(-28.8), y0: M(-30.4) },
    { label: 'Publicidad y mercadeo', y1: M(-16.7), y0: M(-19.0) },
    { label: 'Pérdida en operaciones', y1: M(-90.2), y0: M(-107.9), bold: true },
    { label: 'Fluctuación en cambio, neta', note: '16', y1: M(-45.9), y0: M(-827.2) },
    { label: 'Resultado monetario del ejercicio (REME)', y1: M(176.6), y0: M(890.6), bold: true },
    { label: 'Costos financieros, neto', y1: M(-109.2), y0: M(-18.0) },
    { label: 'Otros egresos, neto', y1: M(-26.6), y0: M(-7.7) },
    { label: 'Pérdida antes de impuesto', y1: M(-95.3), y0: M(-70.2), bold: true },
    { label: 'Beneficio de impuesto diferido', note: '13', y1: M(7.0), y0: M(8.4) },
    { label: 'Impuesto corriente', note: '13', y1: M(-1.7), y0: M(-0.5) },
    { label: 'Pérdida neta', y1: M(-90.0), y0: M(-62.3), bold: true },
    { label: 'Total otros resultados integrales', y1: M(-138.5), y0: M(-3.5), bold: true },
    { label: 'Resultado integral total', y1: M(-228.5), y0: M(-65.8), bold: true },
  ],

  flujoEfectivo: [
    {
      label: 'Flujos de efectivo de actividades operacionales',
      y1: null,
      y0: null,
      section: true,
      bold: true,
    },
    { label: 'Pérdida neta', y1: M(-90.0), y0: M(-62.3) },
    {
      label: 'Detalle completo de flujo no publicado en las 4 páginas BVC usadas',
      y1: null,
      y0: null,
    },
  ],

  patrimonio: [
    { label: 'Saldos al 30/09/2022', y1: null, y0: M(662.6), bold: true },
    { label: 'Pérdida neta 2023', y1: null, y0: M(-62.3) },
    { label: 'Otros resultados integrales 2023', y1: null, y0: M(-3.5) },
    { label: 'Saldos al 30/09/2023', y1: M(596.8), y0: M(596.8), bold: true },
    { label: 'Pérdida neta 2024', y1: M(-90.0), y0: null },
    { label: 'Otros resultados integrales 2024', y1: M(-138.5), y0: null },
    { label: 'Saldos al 30/09/2024', y1: M(368.3), y0: null, bold: true },
    { label: 'Total patrimonio', y1: M(368.3), y0: M(596.8), bold: true },
  ],

  validacionFuente: [],
  guiasEstados: [],
  notas: [],
  analisisIntegral: [],
  defensaOral: [],
}
