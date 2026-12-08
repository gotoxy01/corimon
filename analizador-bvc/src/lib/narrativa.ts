import type { CompanyFinancials, StatementGuide } from '../data/types'
import { computeRatios, extractBalances } from './ratios'
import { formatBs, formatPct, formatRatio } from './format'

/** Genera guías y relato accesible a partir de las cifras cargadas. */
export function enriquecerNarrativa(company: CompanyFinancials): CompanyFinancials {
  const b = extractBalances(company)
  const ratios = computeRatios(company)
  const find = (id: string) => ratios.find((r) => r.id === id)
  const nombre = company.meta.razonSocial
  const y1 = company.meta.labelY1
  const y0 = company.meta.labelY0

  const rc = find('razon-corriente')
  const acido = find('prueba-acida')
  const end = find('endeudamiento')
  const mb = find('margen-bruto')
  const mn = find('margen-neto')
  const roe = find('roe')

  const guiasEstados: StatementGuide[] = [
    {
      id: 'situacion',
      titulo: 'El balance: una foto de la empresa en una fecha',
      paraQueSirve:
        'Imagina una fotografía tomada el día de cierre. A un lado están las cosas que la empresa tiene (activo). Al otro, lo que debe (pasivo) y lo que les queda a los dueños (patrimonio). Esa foto ayuda a entender si la compañía está sólida, si puede pagar pronto y cómo está financiada.',
      comoSeLee: [
        'Lo que vence o se convierte en dinero pronto se llama corriente (caja, clientes, inventarios).',
        'Lo que sirve para producir a largo plazo (fábricas, equipos) es no corriente.',
        'Las deudas de pronto pago son pasivo corriente; las de más largo plazo, no corriente.',
        'El patrimonio es el “colchón” de los accionistas: capital, reservas y utilidades guardadas.',
      ],
      quePasoEnLaEmpresa: [
        `En ${nombre}, el activo total pasó de Bs. ${formatBs(b.activoTotal.y0)} (${y0}) a Bs. ${formatBs(b.activoTotal.y1)} (${y1}).`,
        `El inventario es una pieza clave del activo corriente (Bs. ${formatBs(b.inventario.y1)} en ${y1}).`,
        `El pasivo total quedó en Bs. ${formatBs(b.pasivoTotal.y1)} y el patrimonio en Bs. ${formatBs(b.patrimonio.y1)}.`,
      ],
      conclusion: `Esta foto dice cómo está armada la empresa al cierre: qué tanta liquidez aparente tiene, cuánto debe y cuánto respaldan los dueños. En ${nombre}, conviene mirar el inventario antes de celebrar solo la razón corriente.`,
    },
    {
      id: 'resultados',
      titulo: 'El estado de resultados: la película del año',
      paraQueSirve:
        'Si el balance es una foto, este estado es la película del período: cuánto vendió, cuánto le costó operar, qué pasó con intereses, inflación (REME) e impuestos, y al final cuánta utilidad quedó.',
      comoSeLee: [
        'Primero las ventas: el ingreso del negocio.',
        'Luego costos y gastos: lo que se “comió” ese ingreso.',
        'En Venezuela, bajo NIC 29 aparece el REME: el efecto de la inflación sobre deudas y dinero.',
        'Al final, la utilidad neta. Ojo: utilidad alta no siempre significa que entró esa misma caja.',
      ],
      quePasoEnLaEmpresa: [
        `Ventas: Bs. ${formatBs(b.ventas.y0)} (${y0}) vs Bs. ${formatBs(b.ventas.y1)} (${y1}).`,
        `Utilidad neta: Bs. ${formatBs(b.utilidadNeta.y0)} → Bs. ${formatBs(b.utilidadNeta.y1)}.`,
        `REME del último año: Bs. ${formatBs(b.rem.y1)} (partida clave en hiperinflación).`,
      ],
      conclusion: `La película de resultados de ${nombre} se entiende mejor separando el negocio diario, el costo financiero/cambiario y el efecto de la inflación (REME). Así cualquier audiencia ve de dónde salió realmente la utilidad.`,
    },
    {
      id: 'flujos',
      titulo: 'El flujo de efectivo: ¿entró o salió dinero de verdad?',
      paraQueSirve:
        'Este estado responde la pregunta más concreta: ¿la empresa generó o gastó efectivo? Parte de la utilidad y quita lo que no fue dinero (depreciaciones, REME, etc.), además de mirar cobros, pagos, inversiones y deudas.',
      comoSeLee: [
        'Operación: el día a día del negocio.',
        'Inversión: compra de equipos o activos de largo plazo.',
        'Financiamiento: préstamos, pagos de deuda y dividendos.',
        'El efectivo final debe cuadrar con el efectivo del balance.',
      ],
      quePasoEnLaEmpresa: [
        'Revisa en la tabla de flujos si la operación fue positiva o negativa.',
        'Mira si hubo inversión (CAPEX) y si el financiamiento aportó o quitó caja.',
        'Si la utilidad sube pero la operación es negativa, hay que explicarlo con claridad al público.',
      ],
      conclusion:
        'El flujo es el “detector de humo” de la utilidad. Una buena exposición siempre confronta utilidad neta con caja operativa, sin tecnicismos innecesarios.',
    },
    {
      id: 'patrimonio',
      titulo: 'Los cambios en el patrimonio: la historia de los dueños',
      paraQueSirve:
        'Explica cómo creció o bajó el capital de los accionistas: por utilidades, por otros resultados (revaluaciones, conversión), por dividendos o por ajustes de capital.',
      comoSeLee: [
        'Utilidad neta suma a lo acumulado.',
        'Otros resultados integrales pueden subir o bajar reservas.',
        'Los dividendos son dinero que se reparte y reduce patrimonio.',
        'Una capitalización interna (prima → capital) no crea riqueza nueva: solo reordena cuentas.',
      ],
      quePasoEnLaEmpresa: [
        `Patrimonio al cierre más reciente: Bs. ${formatBs(b.patrimonio.y1)}.`,
        `Comparado con el año anterior: Bs. ${formatBs(b.patrimonio.y0)}.`,
      ],
      conclusion: `El patrimonio cuenta si los dueños salieron fortalecidos. En ${nombre}, esa lectura se completa mirando si las utilidades se retuvieron o se repartieron.`,
    },
  ]

  const analisisIntegral = [
    `${nombre} se analiza aquí con cifras en ${company.meta.unidadMonetaria}, para comparar dos años con el mismo poder adquisitivo (idea central de la NIC 29 en Venezuela).`,
    `En liquidez, la razón corriente pasa de ${formatRatio(rc?.rawY0 ?? null)} a ${formatRatio(rc?.rawY1 ?? null)} veces, y la prueba ácida de ${formatRatio(acido?.rawY0 ?? null)} a ${formatRatio(acido?.rawY1 ?? null)}. Eso significa cuántos bolívares de respaldo de corto plazo hay por cada bolívar que vence pronto; la prueba ácida es más exigente porque deja fuera los inventarios.`,
    `En endeudamiento, el peso de los pasivos sobre el activo es ${formatPct(end?.rawY0 ?? null)} en ${y0} y ${formatPct(end?.rawY1 ?? null)} en ${y1}. Un porcentaje menor suele leerse como más holgura patrimonial, siempre mirando la calidad de esos pasivos.`,
    `En rentabilidad, el margen bruto aproximado va de ${formatPct(mb?.rawY0 ?? null)} a ${formatPct(mb?.rawY1 ?? null)}, el margen neto de ${formatPct(mn?.rawY0 ?? null)} a ${formatPct(mn?.rawY1 ?? null)} y el ROE de ${formatPct(roe?.rawY0 ?? null)} a ${formatPct(roe?.rawY1 ?? null)}. Conviene explicar si esa utilidad viene del negocio, de efectos financieros o de la inflación (REME).`,
    `Cierre para cualquier público: ${nombre} se entiende en tres preguntas simples — ¿tiene con qué pagar pronto?, ¿cuánto depende de deudas?, ¿su utilidad es de verdad y viene acompañada de caja? Las tablas y los índices de este informe responden esas preguntas con los datos cargados y la fuente citada.`,
  ]

  const defensaOral = [
    {
      pregunta: '¿Qué es esta empresa, en una frase?',
      respuesta: `${nombre} (${company.meta.ticker}) se dedica a: ${company.meta.objetoSocial}`,
    },
    {
      pregunta: '¿Por qué los números están en “bolívares constantes”?',
      respuesta:
        'Porque en Venezuela la inflación cambia el valor del dinero. La NIC 29 pide reexpresar para comparar dos años con el mismo poder de compra. Así evitamos confundir subidas de precios con mejoras reales del negocio.',
    },
    {
      pregunta: '¿Cuál es la idea del balance?',
      respuesta:
        'Es la foto del cierre: qué tiene, qué debe y qué queda para los dueños. Sirve para hablar de liquidez y de solidez patrimonial sin enredarse en jerga.',
    },
    {
      pregunta: '¿Utilidad alta significa que todo va bien?',
      respuesta:
        'No necesariamente. Hay que mirar el flujo de efectivo y, en hiperinflación, el REME. Se puede ganar en el estado de resultados y aun así haber usado caja en el día a día.',
    },
    {
      pregunta: '¿Qué índice explicarías primero a alguien no contador?',
      respuesta: `La razón corriente y la prueba ácida: son la forma más intuitiva de decir si la empresa puede atender lo que vence pronto. En este caso: ${formatRatio(rc?.rawY1 ?? null)} y ${formatRatio(acido?.rawY1 ?? null)} veces en ${y1}.`,
    },
  ]

  const notasBase =
    company.notas?.length > 0
      ? company.notas
      : [
          {
            titulo: 'Cómo se preparó este informe',
            cuerpo: `Fuente citada: ${company.meta.fuenteUrl}. Unidad: ${company.meta.unidadMonetaria}. Marco: ${company.meta.marcoContable.join('; ')}.`,
          },
          {
            titulo: 'Inflación (NIC 29)',
            cuerpo:
              'Las cifras se trabajan en moneda constante para comparar años. El REME refleja el efecto de la inflación sobre la posición monetaria.',
          },
          {
            titulo: 'Límite honesto',
            cuerpo: company.meta.limitacionFuente,
          },
        ]

  // Si ya trae guías/análisis ricos (p. ej. Corimon), no pisar salvo que estén vacíos
  const keepExistingGuides = company.guiasEstados?.some((g) => g.quePasoEnLaEmpresa?.length > 1)
  const keepExistingAnalisis = company.analisisIntegral?.length > 3
  const keepExistingDefensa = company.defensaOral?.length > 3 && company.meta.id === 'crm-a'

  return {
    ...company,
    guiasEstados: keepExistingGuides ? company.guiasEstados : guiasEstados,
    analisisIntegral: keepExistingAnalisis ? company.analisisIntegral : analisisIntegral,
    defensaOral: keepExistingDefensa ? company.defensaOral : defensaOral,
    notas: notasBase,
    validacionFuente: [],
  }
}
