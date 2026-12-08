import { createMinimalCompany } from './createMinimal'
import { emisoresBvc } from './emisoresBvc'

const emisor = emisoresBvc.find((e) => e.id === 'mpa')!

export const mpa = createMinimalCompany({
  emisor,
  labelY1: '2024 (cierre 31/12/2024)',
  labelY0: '2023 (cierre 31/12/2023)',
  periodoInicioY1: '01/01/2024',
  periodoCierreY1: '31/12/2024',
  periodoInicioY0: '01/01/2023',
  periodoCierreY0: '31/12/2023',
  unidadMonetaria: 'Bolívares constantes (según informe BVC)',
  fuenteUrl:
    'https://www.bolsadecaracas.com/manufacturas-de-papel-c-a-manpa-s-a-c-a-y-subsidiarias-estados-financieros-auditados-informacion-financiera-diciembre-2024-y-2023/',
  fuenteTitulo: 'Manpa — Estados financieros auditados diciembre 2024 y 2023',
  fuenteFechaPublicacion: 'Publicación BVC',
  limitacionFuente:
    'Cifras de las imágenes públicas del informe en la BVC (situación financiera y resultados).',
  objetoSocial:
    'Manufactura y comercialización de papeles y productos relacionados (grupo Manpa).',
  activo: {
    efectivo: [27061821, 33145282],
    cxc: [46293883, 84964029],
    inventarios: [151723541, 135384933],
    otrosCorrientes: [43048600, 35187841],
    totalCorriente: [268127845, 288682085],
    ppe: [1843808423, 1830677258],
    otrosNoCorrientes: [1066943, 1517690],
    totalNoCorriente: [1844875366, 1832194948],
    total: [2113003211, 2120877033],
  },
  pasivo: {
    totalCorriente: [381229414, 169388235],
    totalNoCorriente: [600800570, 656032816],
    total: [982029984, 825421114],
    deudaCorto: [81926463, 46228635],
    proveedores: [120324200, 80161313],
  },
  patrimonio: {
    total: [1130973227, 1295455913],
  },
  resultados: {
    ventas: [588173529, 618974403],
    costoVentas: [-711386568, -609979484],
    utilidadBruta: [-123213039, 8994919],
    utilidadOperativa: [-280662632, -171235312],
    rem: [118330441, 151065894],
    utilidadAntesImp: [-278322049, -157970533],
    impuesto: [29189040, 31369367],
    utilidadNeta: [-249133009, -126601166],
  },
})
