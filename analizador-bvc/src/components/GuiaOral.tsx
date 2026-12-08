import type { CompanyFinancials } from '../data/types'

export function GuiaOral({ company }: { company: CompanyFinancials }) {
  return (
    <section id="defensa" className="report-section">
      <h2>Guion breve para contar la historia en voz alta</h2>
      <p className="lead">
        No es un cuestionario de examen: son puntos para explicar el caso con naturalidad ante
        compañeros, profesor o cualquier audiencia.
      </p>
      <ol className="qa-list">
        {company.defensaOral.map((qa, i) => (
          <li key={i}>
            <p className="q">
              <strong>Momento {i + 1}.</strong> {qa.pregunta}
            </p>
            <p className="a">{qa.respuesta}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
