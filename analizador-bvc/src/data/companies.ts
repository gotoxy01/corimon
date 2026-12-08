import { corimon } from './corimon'
import { efe } from './efe'
import { cgq } from './cgq'
import { mpa } from './mpa'
import { emisoresBvc } from './emisoresBvc'
import { informeUrls } from './informeUrls'
import { createPendingCompany } from './createMinimal'
import type { CompanyFinancials } from './types'

const full: CompanyFinancials[] = [corimon, efe, cgq, mpa]

const fullIds = new Set(full.map((c) => c.meta.id))

export const readyIds = fullIds

export const seededCompanies: CompanyFinancials[] = emisoresBvc.map((emisor) => {
  const withUrl = { ...emisor, informeUrl: informeUrls[emisor.id] ?? emisor.informeUrl }
  const ready = full.find((c) => c.meta.id === emisor.id)
  if (ready) {
    if (withUrl.informeUrl) {
      return {
        ...ready,
        meta: {
          ...ready.meta,
          // Mantener la fuente ya validada del dataset listo; no pisar si es más precisa
        },
      }
    }
    return ready
  }
  return createPendingCompany(withUrl)
})

export function isReadyCompany(id: string) {
  return fullIds.has(id)
}
