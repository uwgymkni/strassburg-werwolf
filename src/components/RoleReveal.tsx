import { useState } from 'react'
import { TEAM_LABEL, type RoleDef } from '../roles'

interface Props {
  roles: RoleDef[]
  onFinished: () => void
}

type Step = 'ready' | 'shown' | 'pass'

export default function RoleReveal({ roles, onFinished }: Props) {
  const [index, setIndex] = useState(0)
  const [step, setStep] = useState<Step>('ready')

  const role = roles[index]
  const isLast = index === roles.length - 1
  const playerNumber = index + 1

  function reveal() {
    setStep('shown')
  }

  function cover() {
    setStep('pass')
  }

  function next() {
    if (isLast) {
      onFinished()
      return
    }
    setIndex((i) => i + 1)
    setStep('ready')
  }

  function viewAgain() {
    setStep('shown')
  }

  return (
    <div className="screen reveal">
      <div className="reveal-progress">
        Spieler {playerNumber} / {roles.length}
      </div>

      {step === 'ready' && (
        <div className="reveal-panel center">
          <div className="big-question">Spieler {playerNumber} bereit?</div>
          <p className="hint">Nimm das Smartphone und tippe, wenn nur du draufschaust.</p>
          <button className="primary-btn big" onClick={reveal}>
            Rolle anzeigen
          </button>
        </div>
      )}

      {step === 'shown' && (
        <div className={`reveal-panel role-card team-${role.team}`}>
          <div className="role-image-wrap">
            <img src={role.image} alt={role.name} className="role-image" />
          </div>
          <div className="role-team-badge">{TEAM_LABEL[role.team]}</div>
          <h2 className="role-name">{role.name}</h2>
          <p className="role-description">{role.description}</p>
          <button className="primary-btn big" onClick={cover}>
            Verdecken
          </button>
        </div>
      )}

      {step === 'pass' && (
        <div className="reveal-panel center">
          <div className="pass-icon" aria-hidden>📱→</div>
          <div className="big-question">
            Smartphone an den nächsten Spieler weitergeben
          </div>
          <button className="danger-btn big" onClick={viewAgain}>
            Erneut ansehen
          </button>
          <button className="primary-btn big" onClick={next}>
            {isLast ? 'Fertig' : 'Weiter'}
          </button>
        </div>
      )}
    </div>
  )
}
