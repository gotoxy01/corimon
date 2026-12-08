export interface EmisoraCatalogo {
  id: string
  ticker: string
  nombre: string
  sector: string
  tieneDatosPrecargados: boolean
  urlBusqueda: string
  nota: string
}

/** Emisoras frecuentes de la BVC para buscar y luego cargar sus estados. */
export const catalogoBvc: EmisoraCatalogo[] = [
  {
    id: 'crm-a',
    ticker: 'CRM.A',
    nombre: 'Corimon, C.A.',
    sector: 'Pinturas, químicos y empaques',
    tieneDatosPrecargados: true,
    urlBusqueda:
      'https://www.bolsadecaracas.com/corimon-c-a-y-subsidiarias-informacion-financiera-auditada-al-31-de-marzo-de-2023-2022/',
    nota: 'Lista para entrega con estados auditados 2022-2023.',
  },
  {
    id: 'bnc',
    ticker: 'BNC',
    nombre: 'Banco Nacional de Crédito',
    sector: 'Banca',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=BNC+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
  {
    id: 'bpv',
    ticker: 'BPV',
    nombre: 'Banco Provincial',
    sector: 'Banca',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=Provincial+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
  {
    id: 'mvz-a',
    ticker: 'MVZ.A',
    nombre: 'Mercantil Servicios Financieros',
    sector: 'Banca / finanzas',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=Mercantil+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
  {
    id: 'rst',
    ticker: 'RST',
    nombre: 'Ron Santa Teresa',
    sector: 'Consumo',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=Santa+Teresa+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
  {
    id: 'efe',
    ticker: 'EFE',
    nombre: 'Productos EFE',
    sector: 'Consumo',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=EFE+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
  {
    id: 'svs',
    ticker: 'SVS',
    nombre: 'Sivensa',
    sector: 'Industrial',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=Sivensa+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
  {
    id: 'tdv-d',
    ticker: 'TDV.D',
    nombre: 'CANTV',
    sector: 'Telecomunicaciones',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=CANTV+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
  {
    id: 'env',
    ticker: 'ENV',
    nombre: 'Envases Venezolanos',
    sector: 'Industrial',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=Envases+Venezolanos+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
  {
    id: 'dom',
    ticker: 'DOM',
    nombre: 'Domínguez & Cía.',
    sector: 'Industrial',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=Dominguez+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
  {
    id: 'bvl',
    ticker: 'BVL',
    nombre: 'Banco de Venezuela',
    sector: 'Banca',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=Banco+de+Venezuela+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
  {
    id: 'cgq',
    ticker: 'CGQ',
    nombre: 'Corporación Grupo Químico',
    sector: 'Químico',
    tieneDatosPrecargados: false,
    urlBusqueda: 'https://www.bolsadecaracas.com/?s=Grupo+Quimico+estados+financieros',
    nota: 'Busca el informe en la BVC y cárgalo con “Poner mis datos”.',
  },
]
