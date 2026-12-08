export interface EmisorBvc {
  id: string
  ticker: string
  nombre: string
  sector: string
  /** URL del informe auditado más reciente conocido en bolsadecaracas.com (si existe) */
  informeUrl?: string
}

/**
 * Emisoras cotizadas en la Bolsa de Valores de Caracas (listado de mercado).
 * Una misma empresa con varias clases de acción aparece una sola vez para el análisis.
 */
export const emisoresBvc: EmisorBvc[] = [
  { id: 'bpv', ticker: 'BPV', nombre: 'Banco Provincial, S.A. Banco Universal', sector: 'Banca' },
  { id: 'mvz', ticker: 'MVZ.A / MVZ.B', nombre: 'Mercantil Servicios Financieros, C.A.', sector: 'Banca / finanzas' },
  { id: 'bnc', ticker: 'BNC', nombre: 'Banco Nacional de Crédito, C.A.', sector: 'Banca' },
  { id: 'bvl', ticker: 'BVL', nombre: 'Banco de Venezuela, S.A. Banco Universal', sector: 'Banca' },
  { id: 'abc', ticker: 'ABC.A / ABC.B', nombre: 'Banco del Caribe, C.A.', sector: 'Banca' },
  { id: 'baa', ticker: 'BAA', nombre: 'Bancamiga Banco Universal, C.A.', sector: 'Banca' },
  { id: 'bvcc', ticker: 'BVCC', nombre: 'Bolsa de Valores de Caracas, C.A.', sector: 'Finanzas' },
  { id: 'fvi', ticker: 'FVI.B', nombre: 'Fondo de Valores Inmobiliarios', sector: 'Finanzas' },
  { id: 'ivc', ticker: 'IVC.A / IVC.B', nombre: 'C.A. Inmuebles y Valores Caracas (Invaca)', sector: 'Finanzas / inmobiliario' },
  { id: 'piv', ticker: 'PIV.A / PIV.B', nombre: 'Pivca Promotora de Inversiones y Valores, C.A.', sector: 'Finanzas' },
  { id: 'ccp', ticker: 'CCP.B', nombre: 'Clabe Capital, C.A.', sector: 'Finanzas' },
  { id: 'icp', ticker: 'ICP.B', nombre: 'Inversiones Crecepymes, C.A.', sector: 'Finanzas' },
  { id: 'ffv', ticker: 'FFV.A / FFV.B', nombre: 'Fivenca Fondo de Capital Privado, S.A.', sector: 'Finanzas' },
  { id: 'vna', ticker: 'VNA.B', nombre: 'Venealternative, S.A.', sector: 'Finanzas' },
  { id: 'pcp', ticker: 'PCP.B', nombre: 'Fondo Petrolia, C.A.', sector: 'Energía / finanzas' },
  { id: 'gmc', ticker: 'GMC.B', nombre: 'Grupo Mantra Corp, C.A.', sector: 'Finanzas' },
  { id: 'mtc', ticker: 'MTC.B', nombre: 'Montesco Fondo Agroindustrial, C.A.', sector: 'Agro / finanzas' },
  { id: 'imp', ticker: 'IMP.A / IMP.B', nombre: 'Impulsa Agronegocios, C.A.', sector: 'Agro' },
  { id: 'tdv', ticker: 'TDV.D', nombre: 'CANTV (Compañía Anónima Nacional Teléfonos de Venezuela)', sector: 'Telecomunicaciones' },
  { id: 'rst', ticker: 'RST / RST.B', nombre: 'C.A. Ron Santa Teresa', sector: 'Consumo' },
  { id: 'env', ticker: 'ENV', nombre: 'Envases Venezolanos, S.A.', sector: 'Industrial' },
  { id: 'svs', ticker: 'SVS', nombre: 'Siderúrgica Venezolana Sivensa, S.A.', sector: 'Industrial' },
  { id: 'crm-a', ticker: 'CRM.A', nombre: 'Corimon, C.A.', sector: 'Industrial — pinturas' },
  { id: 'dom', ticker: 'DOM', nombre: 'Domínguez & Cía., S.A.', sector: 'Industrial' },
  { id: 'mpa', ticker: 'MPA', nombre: 'Manufacturas de Papel, C.A. (Manpa)', sector: 'Industrial — papel' },
  { id: 'efe', ticker: 'EFE', nombre: 'Productos EFE, S.A.', sector: 'Consumo — helados' },
  { id: 'ptn', ticker: 'PTN', nombre: 'Protinal, C.A.', sector: 'Agroindustrial' },
  { id: 'pgr', ticker: 'PGR', nombre: 'Proagro, C.A.', sector: 'Agroindustrial' },
  { id: 'tpg', ticker: 'TPG', nombre: 'Telares de Palo Grande, C.A.', sector: 'Industrial — textiles' },
  { id: 'gzl', ticker: 'GZL', nombre: 'Grupo Zuliano, C.A.', sector: 'Conglomerado' },
  { id: 'cie', ticker: 'CIE', nombre: 'Corporación Industrial de Energía, C.A.', sector: 'Energía' },
  { id: 'fnc', ticker: 'FNC', nombre: 'Fábrica Nacional de Cementos, C.A.', sector: 'Cemento' },
  { id: 'fnv', ticker: 'FNV', nombre: 'C.A. Fábrica Nacional de Vidrio', sector: 'Industrial — vidrio' },
  { id: 'ccr', ticker: 'CCR', nombre: 'Cerámica Carabobo, S.A.C.A.', sector: 'Industrial' },
  { id: 'cgq', ticker: 'CGQ', nombre: 'Corporación Grupo Químico, C.A.', sector: 'Químico' },
  { id: 'arc', ticker: 'ARC.A / ARC.B', nombre: 'Arca Inmuebles y Valores, C.A.', sector: 'Inmobiliario' },
  { id: 'alz', ticker: 'ALZ.B', nombre: 'Alalza Inversiones, C.A.', sector: 'Finanzas' },
]
