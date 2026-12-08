export type YearKey = 'y1' | 'y0'

export interface MoneyLine {
  label: string
  note?: string
  y1: number | null
  y0: number | null
  bold?: boolean
  indent?: number
  section?: boolean
}

export interface CompanyMeta {
  id: string
  razonSocial: string
  ticker: string
  rif: string
  rifFuente: string
  objetoSocial: string
  subsidiarias: string[]
  marcas: string[]
  sector: string
  periodoInicioY1: string
  periodoCierreY1: string
  periodoInicioY0: string
  periodoCierreY0: string
  labelY1: string
  labelY0: string
  unidadMonetaria: string
  marcoContable: string[]
  fuenteUrl: string
  fuenteTitulo: string
  fuenteFechaPublicacion: string
  limitacionFuente: string
  auditoria: string
}

export interface StatementGuide {
  id: string
  titulo: string
  paraQueSirve: string
  comoSeLee: string[]
  /** Qué ocurrió en la empresa con los datos cargados */
  quePasoEnLaEmpresa: string[]
  conclusion: string
}

export interface ValidationPoint {
  tema: string
  textoIlustrativo: string
  datoRealBvc: string
  veredicto: 'coincide' | 'parcial' | 'no_coincide'
  explicacion: string
}

export interface CompanyFinancials {
  meta: CompanyMeta
  situacionFinanciera: MoneyLine[]
  resultados: MoneyLine[]
  flujoEfectivo: MoneyLine[]
  patrimonio: MoneyLine[]
  guiasEstados: StatementGuide[]
  validacionFuente: ValidationPoint[]
  notas: {
    titulo: string
    cuerpo: string
  }[]
  defensaOral: {
    pregunta: string
    respuesta: string
  }[]
  analisisIntegral: string[]
}

export interface EditableCompanyPayload {
  meta: Partial<CompanyMeta> & Pick<CompanyMeta, 'id' | 'razonSocial' | 'ticker' | 'labelY1' | 'labelY0'>
  situacionFinanciera: MoneyLine[]
  resultados: MoneyLine[]
  flujoEfectivo: MoneyLine[]
  patrimonio: MoneyLine[]
}
