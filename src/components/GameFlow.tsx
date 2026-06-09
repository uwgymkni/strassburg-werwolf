import { useState } from 'react'
import type { RoleDef } from '../roles'
import { FIRST_NIGHT, FURTHER_NIGHT, visibleSteps } from '../gameFlow'

interface Props {
  roles: RoleDef[]
}

type Phase = 'first' | 'further'

/** Moderationshilfe: nächtliche Reihenfolge, dynamisch nach aktiven Rollen. */
export default function GameFlow({ roles }: Props) {
  const [phase, setPhase] = useState<Phase>('first')
  const steps = visibleSteps(phase === 'first' ? FIRST_NIGHT : FURTHER_NIGHT, roles)

  return (
    <div className="flow">
      <div className="flow-tabs">
        <button
          className={`flow-tab ${phase === 'first' ? 'active' : ''}`}
          onClick={() => setPhase('first')}
        >
          Erste Nacht
        </button>
        <button
          className={`flow-tab ${phase === 'further' ? 'active' : ''}`}
          onClick={() => setPhase('further')}
        >
          Weitere Nächte
        </button>
      </div>

      <ol className="flow-list">
        {steps.map((step, i) => (
          <li key={i} className="flow-step">
            <span className="flow-step-no">🔹 Schritt {i + 1}</span>
            <span className="flow-step-text">{step.text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
