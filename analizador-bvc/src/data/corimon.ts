import type { CompanyFinancials } from './types'

/**
 * Cifras extraídas de las imágenes oficiales publicadas por la BVC:
 * https://www.bolsadecaracas.com/corimon-c-a-y-subsidiarias-informacion-financiera-auditada-al-31-de-marzo-de-2023-2022/
 * Páginas del informe: Estado de Situación Financiera, Resultados, Cambios en Patrimonio y Flujos de Efectivo
 * (Expresados en bolívares constantes). Las notas 10–60 no fueron publicadas como imagen en esa página.
 */
export const corimon: CompanyFinancials = {
  meta: {
    id: 'crm-a',
    razonSocial: 'CORIMON, C.A. y Subsidiarias (Corporación Industrial Montana)',
    ticker: 'CRM.A',
    rif: 'J-00025641-1',
    rifFuente:
      'Ficha pública de emisora (BVC) citada por directorios bursátiles; no figura en las 4 páginas de estados publicadas como imagen.',
    objetoSocial:
      'Fabricación, distribución y comercialización de pinturas, recubrimientos químicos, resinas, tintas, envases flexibles y productos afines para los sectores construcción, industrial y automotriz, a través de sus filiales operativas.',
    subsidiarias: [
      'Corimon Pinturas, C.A.',
      'Resimon, C.A.',
      'Montana Gráfica, C.A.',
      'Cerdex, C.A.',
      'Tiendas Montana, C.A.',
    ],
    marcas: ['Montana', 'Pinco', 'Resimon', 'Cerdex', 'Grafis'],
    sector: 'Industria manufacturera — pinturas, químicos y empaques',
    periodoInicioY1: '01/04/2022',
    periodoCierreY1: '31/03/2023',
    periodoInicioY0: '01/05/2021',
    periodoCierreY0: '31/03/2022',
    labelY1: '2023 (cierre 31/03/2023)',
    labelY0: '2022 (cierre 31/03/2022)',
    unidadMonetaria: 'Bolívares constantes (reexpresados según NIC 29; unidad del informe BVC, no “miles” redondeados)',
    marcoContable: [
      'VEN-NIF para Grandes Entidades (GE)',
      'NIC 1 — Presentación de estados financieros',
      'NIC 7 — Estado de flujos de efectivo (método indirecto)',
      'NIC 29 — Información financiera en economías hiperinflacionarias (reexpresión a bolívares constantes / INPC)',
      'NIIF 15 — Ingresos de actividades ordinarias (marco conceptual de calidad de ingresos; el informe publicado presenta ventas por naturaleza)',
    ],
    fuenteUrl:
      'https://www.bolsadecaracas.com/corimon-c-a-y-subsidiarias-informacion-financiera-auditada-al-31-de-marzo-de-2023-2022/',
    fuenteTitulo:
      'CORIMON, C.A. Y SUBSIDIARIAS — Información financiera auditada al 31 de marzo de 2023-2022',
    fuenteFechaPublicacion: '4 de septiembre de 2023',
    limitacionFuente:
      'Trabajamos con el cierre auditado publicado por la BVC al 31/03/2023 (comparativo 31/03/2022), en bolívares constantes. Las notas extensas del auditor no vienen en las imágenes públicas de esa página; por transparencia, este informe se basa en los cuatro estados básicos verificables.',
    auditoria: 'Estados consolidados auditados (según publicación BVC)',
  },

  situacionFinanciera: [
    { label: 'ACTIVO', y1: null, y0: null, section: true, bold: true },
    { label: 'Activos corrientes', y1: null, y0: null, bold: true },
    { label: 'Efectivo y equivalentes al efectivo', note: '10', y1: 91200226, y0: 170072417, indent: 1 },
    {
      label: 'Deudores comerciales y otras cuentas por cobrar',
      note: '11',
      y1: 228020089,
      y0: 304608518,
      indent: 1,
    },
    { label: 'Inventarios', note: '8', y1: 2545715808, y0: 2441190351, indent: 1 },
    { label: 'Pagos por anticipado', y1: 532274, y0: 1288986, indent: 1 },
    { label: 'Total activos corrientes', y1: 2865468397, y0: 2917160272, bold: true },
    { label: 'Activos no corrientes', y1: null, y0: null, bold: true },
    { label: 'Propiedades, plantas y equipos', note: '9', y1: 599489003, y0: 574045005, indent: 1 },
    { label: 'Propiedades de inversión', note: '10', y1: 124275871, y0: 91241538, indent: 1 },
    {
      label: 'Depósitos en garantía y otros activos',
      y1: 67629215,
      y0: 123026074,
      indent: 1,
    },
    { label: 'Total activos no corrientes', y1: 791394089, y0: 788312617, bold: true },
    { label: 'TOTAL ACTIVO', y1: 3656862486, y0: 3705472889, bold: true },
    { label: 'PASIVO', y1: null, y0: null, section: true, bold: true },
    { label: 'Pasivos corrientes', y1: null, y0: null, bold: true },
    { label: 'Deuda financiera', note: '12', y1: 93632009, y0: 109214336, indent: 1 },
    {
      label: 'Acreedores comerciales y otras cuentas por pagar',
      y1: 176054409,
      y0: 479895018,
      indent: 1,
    },
    { label: 'Impuesto sobre la renta por pagar', note: '15', y1: 9115725, y0: 19448672, indent: 1 },
    { label: 'Gastos acumulados por pagar', y1: 65261555, y0: 82969066, indent: 1 },
    { label: 'Beneficios laborales', note: '16', y1: 12476543, y0: 16961623, indent: 1 },
    { label: 'Total pasivos corrientes', y1: 356540241, y0: 708488715, bold: true },
    { label: 'Pasivos no corrientes', y1: null, y0: null, bold: true },
    { label: 'Impuesto diferido', note: '15', y1: 1012444655, y0: 936030918, indent: 1 },
    { label: 'Beneficios laborales', note: '16', y1: 9636535, y0: 5575220, indent: 1 },
    { label: 'Total pasivos no corrientes', y1: 1022081190, y0: 941606138, bold: true },
    { label: 'TOTAL PASIVO', y1: 1378621431, y0: 1650094853, bold: true },
    { label: 'PATRIMONIO', y1: null, y0: null, section: true, bold: true },
    { label: 'Capital social', note: '17', y1: 246277177, y0: 228074838, indent: 1 },
    { label: 'Prima en emisión de acciones', note: '17', y1: 47207775, y0: 65410114, indent: 1 },
    { label: 'Acciones en tesorería', note: '17', y1: -552780, y0: -552780, indent: 1 },
    { label: 'Otras reservas', y1: 743316281, y0: 801350940, indent: 1 },
    { label: 'Reserva legal', note: '17', y1: 84525611, y0: 84525611, indent: 1 },
    { label: 'Utilidades no distribuidas', y1: 1157453457, y0: 876555721, indent: 1 },
    { label: 'Total utilidades retenidas', y1: 1241979068, y0: 961081332, bold: true, indent: 1 },
    {
      label: 'Total patrimonio atribuible a los accionistas',
      y1: 2278227521,
      y0: 2055364444,
      bold: true,
    },
    { label: 'Participaciones no controladoras', y1: 13534, y0: 13592, indent: 1 },
    { label: 'TOTAL PATRIMONIO', y1: 2278241055, y0: 2055378036, bold: true },
    { label: 'TOTAL PASIVO Y PATRIMONIO', y1: 3656862486, y0: 3705472889, bold: true },
  ],

  resultados: [
    { label: 'Ingresos por ventas y servicios', note: '20', y1: 1182795032, y0: 1189094049, bold: true },
    { label: 'Otros ingresos', y1: 13234946, y0: 9579006 },
    { label: 'Consumo de materia primas y envases', y1: -525248037, y0: -391939193 },
    { label: 'Materiales auxiliares', y1: -11178033, y0: -11572849 },
    { label: 'Gastos de personal', note: '16(d)', y1: -221224605, y0: -215412987 },
    { label: 'Reparación y mantenimiento', y1: -57086622, y0: -74597587 },
    { label: 'Servicios básicos', y1: -9843931, y0: -8975909 },
    { label: 'Alquiler de propiedades, plantas y equipos', note: '22', y1: -6639525, y0: -7901142 },
    { label: 'Seguros generales', y1: -9862054, y0: -12689037 },
    { label: 'Honorarios profesionales', y1: -25765616, y0: -27007282 },
    { label: 'Fletes a clientes', y1: -25115162, y0: -45752290 },
    { label: 'Gasto de viajes y representación', y1: -1639164, y0: -1224681 },
    { label: 'Impuestos, tasas y contribuciones', y1: -89321386, y0: -32186635 },
    { label: 'Servicios comprados', y1: -41713955, y0: -68220020 },
    { label: 'Depreciación de propiedades, planta y equipos', note: '9', y1: -16210017, y0: -17445332 },
    { label: 'Estimación de cuentas por cobrar', note: '23', y1: 0, y0: 13711 },
    { label: 'Publicidad, promoción y propaganda', y1: -20505549, y0: -3711115 },
    { label: 'Suministros de oficina', y1: -1253170, y0: -1071293 },
    { label: 'Regalías', y1: -154712, y0: -1269258 },
    {
      label: 'Cambios en el valor razonable de propiedades de inversión',
      note: '10',
      y1: 14000829,
      y0: 893611,
    },
    { label: 'Ingresos financieros', y1: 1442, y0: 338862 },
    { label: 'Gastos de intereses', y1: -37200333, y0: -12504275 },
    { label: 'Diferencial cambiario, neto', note: '5(a)', y1: -124359733, y0: -169729999 },
    {
      label: 'Resultado monetario del ejercicio (REME)',
      y1: 1137079138,
      y0: 763274377,
      bold: true,
    },
    { label: 'Utilidad antes de impuesto sobre la renta', y1: 1122789783, y0: 859982732, bold: true },
    { label: 'Gasto de impuesto — corriente', note: '15(a)', y1: -23892762, y0: -30831736 },
    { label: 'Gasto de impuesto — diferido', note: '15(d)', y1: -817116953, y0: -700287320 },
    { label: 'Utilidad neta', y1: 281780068, y0: 128863676, bold: true },
    { label: 'Otros resultados integrales', y1: null, y0: null, section: true, bold: true },
    {
      label: 'Impuesto diferido (OCI)',
      note: '15(b)',
      y1: -13558645,
      y0: 18286914,
      indent: 1,
    },
    {
      label: 'Cambios en el valor razonable de PPE',
      note: '15(b)',
      y1: 45654559,
      y0: -58677291,
      indent: 1,
    },
    {
      label: 'Remediciones actuariales de beneficios',
      note: '15(b)',
      y1: -5776191,
      y0: 4892250,
      indent: 1,
    },
    {
      label: 'Subtotal partidas que no se reclasifican',
      y1: 26319723,
      y0: -35498127,
      bold: true,
      indent: 1,
    },
    {
      label: 'Diferencias en conversión de negocios en el extranjero',
      y1: -84354382,
      y0: 6420061,
      indent: 1,
    },
    { label: 'Total otros resultados integrales', y1: -58034659, y0: -29078066, bold: true },
    { label: 'Utilidad integral neta', y1: 223745409, y0: 99785610, bold: true },
    { label: 'Utilidad neta por acción', note: '18', y1: 0.89, y0: 0.84 },
  ],

  flujoEfectivo: [
    { label: 'Flujos de efectivo de actividades operacionales', y1: null, y0: null, section: true, bold: true },
    { label: 'Utilidad neta', y1: 281780068, y0: 128863676 },
    { label: 'Ajustes por:', y1: null, y0: null, bold: true },
    {
      label: 'Depreciación de propiedades, planta y equipos',
      note: '9',
      y1: 16210017,
      y0: 17445332,
      indent: 1,
    },
    {
      label: 'Estimación por obsolescencia de inventarios',
      note: '8',
      y1: 15900935,
      y0: 21472878,
      indent: 1,
    },
    {
      label: 'Estimación por deterioro de cuentas por cobrar',
      y1: 7315709,
      y0: 30590170,
      indent: 1,
    },
    {
      label: 'Cambios en valor razonable de propiedades de inversión',
      y1: -14000829,
      y0: -893611,
      indent: 1,
    },
    { label: 'Diferencial cambiario no realizado', y1: 256413671, y0: 423938991, indent: 1 },
    { label: 'Impuesto diferido', note: '15(d)', y1: 817116953, y0: 700287320, indent: 1 },
    { label: 'Impuesto sobre la renta', note: '15(a)', y1: 23892762, y0: 30831736, indent: 1 },
    {
      label:
        'Resultado monetario de actividades de financiamiento e impuesto diferido',
      y1: -1222990631,
      y0: -1182983421,
      indent: 1,
      bold: true,
    },
    { label: 'Cambios en activos y pasivos operativos', y1: null, y0: null, bold: true },
    {
      label: 'Deudores comerciales y otras cuentas por cobrar',
      y1: 69272720,
      y0: -172043731,
      indent: 1,
    },
    { label: 'Inventarios', y1: -120426392, y0: -423772765, indent: 1 },
    { label: 'Pagos por anticipado', y1: 756712, y0: -776155, indent: 1 },
    { label: 'Inversiones disponibles para la venta', y1: 0, y0: 11, indent: 1 },
    { label: 'Depósitos en garantía y otros activos', y1: 55396859, y0: -44894752, indent: 1 },
    {
      label: 'Acreedores comerciales y otras cuentas por pagar',
      y1: -303840609,
      y0: 255294158,
      indent: 1,
    },
    { label: 'Gastos acumulados por pagar', y1: -17707511, y0: -9999171, indent: 1 },
    { label: 'Beneficios laborales', y1: 174612, y0: -13249062, indent: 1 },
    { label: 'Total ajustes', y1: -416515022, y0: -330514878, bold: true },
    { label: 'Intereses pagados', y1: -18087656, y0: 0 },
    { label: 'Impuesto sobre la renta pagado', y1: -328312, y0: -5086233 },
    {
      label: 'Efectivo neto usado en actividades operacionales',
      y1: -153150922,
      y0: -206737435,
      bold: true,
    },
    { label: 'Flujos de efectivo de actividades de inversión', y1: null, y0: null, section: true, bold: true },
    {
      label: 'Adquisiciones de propiedades, plantas y equipos',
      note: '9',
      y1: 0,
      y0: -1941787,
    },
    {
      label: 'Efectivo neto usado en actividades de inversión',
      y1: 0,
      y0: -1941787,
      bold: true,
    },
    { label: 'Flujos de efectivo de actividades de financiamiento', y1: null, y0: null, section: true, bold: true },
    { label: 'Dividendos pagados', note: '17(f)', y1: -882332, y0: -581804 },
    { label: 'Proveniente de deuda financiera', y1: 15453213, y0: 3100771 },
    { label: 'Pagos de deuda financiera', y1: -10800000, y0: -423359 },
    {
      label: 'Efectivo neto provisto por actividades de financiamiento',
      y1: 3770881,
      y0: 2095608,
      bold: true,
    },
    {
      label: 'Disminución neta en efectivo y equivalentes',
      y1: -149380041,
      y0: -206583614,
      bold: true,
    },
    { label: 'Efectivo al comienzo del año', y1: 170072417, y0: 307890641 },
    {
      label: 'Efecto de variaciones en tasas de cambio sobre el efectivo',
      y1: 70507850,
      y0: 68765390,
    },
    { label: 'Efectivo al final del año', y1: 91200226, y0: 170072417, bold: true },
  ],

  patrimonio: [
    { label: 'Saldos al 30/04/2021 (inicio comparativo)', y1: null, y0: 1896403833, bold: true },
    { label: 'Utilidad neta 2022', y1: null, y0: 128863676 },
    { label: 'Otros resultados integrales 2022', y1: null, y0: -29078066 },
    { label: 'Utilidad integral 2022', y1: null, y0: 99785610, bold: true },
    { label: 'Saldos al 31/03/2022', y1: 2055378036, y0: 2055378036, bold: true },
    {
      label: 'Capitalización de prima en emisión a capital social',
      y1: 0,
      y0: null,
    },
    { label: '  Capital social (incremento)', y1: 18202339, y0: null, indent: 1 },
    { label: '  Prima en emisión (disminución)', y1: -18202339, y0: null, indent: 1 },
    { label: 'Dividendos decretados', y1: -882332, y0: null },
    { label: 'Utilidad neta 2023', y1: 281780068, y0: null },
    { label: 'Otros resultados integrales 2023', y1: -58034659, y0: null },
    { label: 'Utilidad integral 2023', y1: 223745409, y0: null, bold: true },
    { label: 'Saldos al 31/03/2023', y1: 2278241055, y0: null, bold: true },
    { label: 'Composición al cierre', y1: null, y0: null, section: true, bold: true },
    { label: 'Capital social', y1: 246277177, y0: 228074838 },
    { label: 'Prima en emisión de acciones', y1: 47207775, y0: 65410114 },
    { label: 'Acciones en tesorería', y1: -552780, y0: -552780 },
    { label: 'Otras reservas', y1: 743316281, y0: 801350940 },
    { label: 'Reserva legal', y1: 84525611, y0: 84525611 },
    { label: 'Utilidades no distribuidas', y1: 1157453457, y0: 876555721 },
    { label: 'Participaciones no controladoras', y1: 13534, y0: 13592 },
    { label: 'Total patrimonio', y1: 2278241055, y0: 2055378036, bold: true },
  ],

  validacionFuente: [],

  guiasEstados: [
    {
      id: 'situacion',
      titulo: 'El balance: la foto de Corimon al 31 de marzo',
      paraQueSirve:
        'Piensa en una fotografía tomada el día de cierre. A un lado está lo que la empresa tiene (activo). Al otro, lo que debe (pasivo) y lo que les queda a los dueños (patrimonio). Esa foto permite explicar, sin jerga innecesaria, si Corimon estaba sólida, líquida y bien financiada.',
      comoSeLee: [
        'Lo corriente es lo de corto plazo: caja, clientes e inventarios.',
        'Lo no corriente es la fábrica y los equipos que producen a futuro.',
        'El pasivo corriente es lo que hay que pagar pronto; el no corriente, lo de más largo plazo (en Corimon pesa mucho el impuesto diferido).',
        'El patrimonio es el respaldo de los accionistas.',
      ],
      quePasoEnLaEmpresa: [
        'El activo total pasó de unos Bs. 3.705 millones (2022) a Bs. 3.657 millones (2023), en bolívares constantes.',
        'Los inventarios dominan el activo corriente (cerca de Bs. 2.546 millones en 2023): típico de una fábrica de pinturas y químicos.',
        'Las deudas de corto plazo bajaron con fuerza (de ~708 a ~357 millones), sobre todo por menos saldos con proveedores.',
        'El patrimonio subió a unos Bs. 2.278 millones: la empresa quedó más respaldada por sus dueños.',
        'La caja, sin embargo, bajó de ~170 a ~91 millones: hay “riqueza en inventario”, pero menos dinero inmediato.',
      ],
      conclusion:
        'En una frase: Corimon se ve más sólida en patrimonio y con menos presión de pasivos cortos, pero su liquidez “de verdad” depende de vender y cobrar inventarios, no solo de un ratio alto en el papel.',
    },
    {
      id: 'resultados',
      titulo: 'Los resultados: la película del año',
      paraQueSirve:
        'Si el balance es una foto, este estado es la película: cuánto vendió, cuánto gastó, qué hizo la inflación (REME), qué pasó con intereses e impuestos y cuánta utilidad quedó al final.',
      comoSeLee: [
        'Primero las ventas: el ingreso del negocio.',
        'Después costos y gastos del día a día.',
        'En Venezuela aparece el REME: el efecto de la inflación sobre deudas y dinero.',
        'Al cierre, la utilidad neta. Importante: utilidad no es lo mismo que efectivo en el banco.',
      ],
      quePasoEnLaEmpresa: [
        'Las ventas reexpresadas estuvieron casi planas (~1.189 a ~1.183 millones).',
        'Subió el consumo de materias primas, y eso apretó el margen bruto aproximado.',
        'El REME positivo fue enorme (~1.137 millones en 2023) y empujó la utilidad contable.',
        'El impuesto diferido también fue muy alto y redujo buena parte de ese resultado.',
        'Aun así, la utilidad neta creció de ~129 a ~282 millones.',
      ],
      conclusion:
        'La historia fácil de contar es: “ganó más”. La historia completa es: ganó más en el papel, en gran medida por el efecto de la inflación (REME), no porque las ventas se dispararan en moneda constante.',
    },
    {
      id: 'flujos',
      titulo: 'El flujo de efectivo: ¿entró o salió dinero?',
      paraQueSirve:
        'Este estado responde la pregunta que cualquiera entiende: ¿hubo más o menos dinero al final? Parte de la utilidad y limpia lo que no fue caja (depreciaciones, REME, etc.).',
      comoSeLee: [
        'Operación: el día a día del negocio.',
        'Inversión: compra de equipos.',
        'Financiamiento: préstamos, pagos de deuda y dividendos.',
        'El efectivo final debe coincidir con el efectivo del balance.',
      ],
      quePasoEnLaEmpresa: [
        'En ambos años la operación usó caja (unos 207 millones en 2022 y 153 en 2023). Mejoró, pero sigue en rojo.',
        'Se usó dinero en inventarios y en pagar a proveedores.',
        'Casi no hubo inversión en equipos en 2023.',
        'El financiamiento aportó poco en neto; los dividendos fueron bajos.',
        'La caja final se sostuvo en parte por el efecto del tipo de cambio sobre el efectivo (~70 millones).',
      ],
      conclusion:
        'Mensaje claro para cualquier público: Corimon puede mostrar utilidad y, al mismo tiempo, haber gastado efectivo en el ciclo operativo. Por eso este estado no puede faltar en la exposición.',
    },
    {
      id: 'patrimonio',
      titulo: 'El patrimonio: la historia de los dueños',
      paraQueSirve:
        'Cuenta cómo cambió lo que “les pertenece” a los accionistas: por utilidades, por otros ajustes y por dividendos.',
      comoSeLee: [
        'La utilidad suma a lo acumulado.',
        'Otros resultados (por ejemplo, conversión) pueden restar.',
        'Los dividendos son lo que se reparte.',
        'Pasar dinero de “prima” a “capital” solo reordena cuentas; no crea riqueza nueva.',
      ],
      quePasoEnLaEmpresa: [
        'El patrimonio creció hasta ~2.278 millones al 31/03/2023.',
        'Ese crecimiento viene sobre todo de utilidades retenidas.',
        'Los dividendos fueron modestos frente a la utilidad reportada.',
      ],
      conclusion:
        'Los dueños terminaron con más patrimonio en moneda constante, con una política de dividendos cuidadosa. Es una señal de solidez, siempre leída junto con la caja.',
    },
  ],

  notas: [
    {
      titulo: 'Cómo se presentan estos números',
      cuerpo:
        'Son estados consolidados de Corimon y sus subsidiarias, comparados al 31/03/2023 y 31/03/2022, en bolívares constantes. Eso permite hablar de dos años con el mismo poder de compra. El marco es VEN-NIF GE, con NIC 1, NIC 7 y NIC 29.',
    },
    {
      titulo: 'Por qué aparece la inflación (NIC 29)',
      cuerpo:
        'En una economía hiperinflacionaria, comparar bolívares “viejos” con bolívares “nuevos” engaña. Por eso se reexpresa. El REME (positivo y grande en Corimon) muestra el efecto de deber más dinero en moneda débil que el dinero líquido que se tiene: al perder valor la moneda, esa posición puede generar una ganancia contable. No es lo mismo que vender más pintura.',
    },
    {
      titulo: 'Fábrica y equipos',
      cuerpo:
        'Las propiedades, planta y equipo rondan Bs. 599 millones en 2023. Son el corazón productivo del grupo. También hay propiedades de inversión y cambios de valor que afectan otros resultados.',
    },
    {
      titulo: 'Deudas',
      cuerpo:
        'La deuda financiera publicada es de corto plazo. Además hay proveedores, acumulos e impuesto diferido de largo plazo. Bajar proveedores ayudó al balance, pero usó caja.',
    },
    {
      titulo: 'Qué no trae la publicación web de la BVC',
      cuerpo:
        'Las notas largas del auditor (páginas 10 a 60) no están en las imágenes publicadas. Este trabajo no inventa esos detalles: usa lo verificable de los 4 estados básicos y lo declara con transparencia.',
    },
  ],

  analisisIntegral: [
    'Corimon es una empresa industrial conocida por pinturas y productos relacionados (marcas como Montana). Su año no cierra en diciembre: cierra el 31 de marzo. Este informe compara los cierres 2022 y 2023 con cifras en bolívares constantes, tomados de la publicación oficial de la Bolsa de Valores de Caracas.',
    'Si miramos la foto del balance, la empresa terminó 2023 con menos deudas de corto plazo y más patrimonio. Eso suena a solidez. Pero hay un matiz importante: gran parte de lo que parece “líquido” es inventario. Por eso la razón corriente se ve muy holgada y la prueba ácida, más sobria.',
    'En la película de resultados, las ventas en moneda constante no crecieron de forma espectacular; estuvieron casi planas. Aun así, la utilidad neta subió con fuerza. La explicación honesta incluye el REME: un efecto grande de la inflación sobre la posición monetaria. Separar “negocio”, “finanzas/cambio” e “inflación” es la forma más clara de explicarlo a cualquier audiencia.',
    'Cuando pasamos al flujo de efectivo, aparece la otra cara: la operación usó caja en ambos años (aunque menos en 2023). Es decir, se puede ganar en el estado de resultados y, al mismo tiempo, haber pagado proveedores, llenado inventarios o ajustado partidas que no eran dinero. Esa tensión utilidad–caja es el corazón del análisis.',
    'Los índices resumen la historia en lenguaje simple. Liquidez aparente alta, liquidez inmediata más moderada. Endeudamiento total a la baja. Rentabilidad contable al alza, con la advertencia del REME. Actividad: inventarios pesados y un período de cobro que conviene vigilar.',
    'Cierre para la exposición: Corimon se puede presentar como una compañía patrimonialmente más fuerte en 2023, con utilidad contable mayor, pero todavía aprendiendo (o esforzándose) a convertir ese resultado en caja operativa. Esa lectura es rigurosa bajo VEN-NIF/NIC 29 y, a la vez, comprensible para un público no contador.',
  ],

  defensaOral: [
    {
      pregunta: '¿De qué trata esta exposición, en treinta segundos?',
      respuesta:
        'Voy a contar la historia financiera de Corimon con dos años de estados publicados en la Bolsa de Caracas. Veremos qué tiene, qué debe, cuánto ganó, si esa ganancia fue caja de verdad, y qué dicen los índices —todo en bolívares constantes para no confundirnos con la inflación.',
    },
    {
      pregunta: '¿Por qué los números están “ajustados por inflación”?',
      respuesta:
        'Porque si comparo bolívares de un año con bolívares de otro sin ajustar, puedo creer que la empresa creció solo porque subieron los precios. La NIC 29 pide medir ambos años con el mismo poder de compra.',
    },
    {
      pregunta: '¿Qué estado explicarías primero a alguien de otra carrera?',
      respuesta:
        'El balance, como una foto: qué tiene, qué debe y qué les queda a los dueños. Después el estado de resultados, como la película del año. Y al final el flujo de efectivo, para preguntar si entró o salió dinero real.',
    },
    {
      pregunta: '¿La utilidad alta significa que todo va bien?',
      respuesta:
        'No automáticamente. En Corimon la utilidad sube, pero el flujo operativo sigue negativo. Además hay un REME muy grande. La exposición seria muestra las tres piezas juntas.',
    },
    {
      pregunta: '¿Qué conclusión te llevas a casa?',
      respuesta:
        'Corimon cierra 2023 más respaldada por patrimonio y con menos pasivo corto, utilidad contable mayor y aún un reto de caja operativa. Esa es una lectura equilibrada, no un discurso de “todo perfecto” ni de “todo mal”.',
    },
  ],
}
