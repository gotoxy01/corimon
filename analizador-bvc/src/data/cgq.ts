import { createMinimalCompany } from './createMinimal'
import { emisoresBvc } from './emisoresBvc'

const emisor = emisoresBvc.find((e) => e.id === 'cgq')!

/** Informe BVC dic-2025 vs 2024. Columna reciente = 2025. */
export const cgq = createMinimalCompany({
  emisor,
  labelY1: '2025 (cierre 31/12/2025)',
  labelY0: '2024 (cierre 31/12/2024)',
  periodoInicioY1: '01/01/2025',
  periodoCierreY1: '31/12/2025',
  periodoInicioY0: '01/01/2024',
  periodoCierreY0: '31/12/2024',
  unidadMonetaria: 'Miles de bolívares constantes (según informe BVC)',
  fuenteUrl:
    'https://www.bolsadecaracas.com/corporacion-grupo-quimico-ca-informacion-financiera-auditada-correspondiente-al-31-de-diciembre-2025-comparativo-2024/',
  fuenteTitulo: 'Corporación Grupo Químico — Información financiera auditada dic. 2025-2024',
  fuenteFechaPublicacion: 'Publicación BVC (informe 2025)',
  limitacionFuente:
    'Cifras de las imágenes públicas del informe en la BVC (situación financiera y resultados). El flujo completo está en la fuente original.',
  objetoSocial:
    'Grupo industrial químico: fabricación y comercialización de productos químicos y afines a través de subsidiarias.',
  activo: {
    efectivo: [1150768, 631475],
    cxc: [2154696, 1923503],
    inventarios: [1442816, 1621910],
    otrosCorrientes: [852217 + 361645, 1060232 + 482789],
    totalCorriente: [5962142, 5719909],
    ppe: [7221563, 7795450],
    otrosNoCorrientes: [1545, 14046],
    totalNoCorriente: [7223108, 7809496],
    total: [13185250, 13529405],
  },
  pasivo: {
    totalCorriente: [3552678, 4808593],
    totalNoCorriente: [3119642, 3056845],
    total: [6672320, 7865438],
    deudaCorto: [1759437, 1802026],
    proveedores: [1497543, 2836044],
  },
  patrimonio: {
    total: [6512930, 5663967],
  },
  resultados: {
    ventas: [8492317, 6172235],
    costoVentas: [-4752415, -3647048],
    utilidadBruta: [3739902, 2525187],
    utilidadOperativa: [2062337, 682126],
    rem: [-220549, 107861],
    utilidadAntesImp: [1072541, 31875],
    impuesto: [-141347, -14499],
    utilidadNeta: [931194, 17376],
  },
})
