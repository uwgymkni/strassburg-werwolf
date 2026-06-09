import { useState } from 'react'
import { TEAM_LABEL, type RoleDef } from '../roles'
import RoleCodex from './RoleCodex'
import GameFlow from './GameFlow'

interface Props {
  roles: RoleDef[]
  onNewGame: () => void
}

type View = 'end' | 'leader' | 'codex' | 'flow'

export default function EndScreen({ roles, onNewGame }: Props) {
  const [view, setView] = useState<View>('end')

  if (view === 'leader') {
    return (
      <div className="screen leader">
        <header className="setup-header">
          <h1>Spielleiter</h1>
          <p className="subtitle">Rollen in Vergabe-Reihenfolge</p>
        </header>

        <ol className="leader-list">
          {roles.map((role, i) => (
            <li key={i} className={`leader-item team-${role.team}`}>
              <img src={role.image} alt="" className="preview-img" />
              <span className="leader-player">Spieler {i + 1}</span>
              <span className="leader-role">
                {role.name}
                <small>{TEAM_LABEL[role.team]}</small>
              </span>
            </li>
          ))}
        </ol>

        <button className="primary-btn big" onClick={() => setView('codex')}>
          Rollenübersicht
        </button>
        <button className="primary-btn big" onClick={() => setView('flow')}>
          Spielablauf
        </button>
        <button className="danger-btn big" onClick={onNewGame}>
          Neues Spiel
        </button>
      </div>
    )
  }

  if (view === 'codex') {
    return (
      <div className="screen leader">
        <header className="setup-header">
          <h1>Rollenübersicht</h1>
          <p className="subtitle">Tippe eine Rolle für Details</p>
        </header>
        <RoleCodex roles={roles} />
        <button className="primary-btn big" onClick={() => setView('leader')}>
          Zurück
        </button>
      </div>
    )
  }

  if (view === 'flow') {
    return (
      <div className="screen leader">
        <header className="setup-header">
          <h1>Spielablauf</h1>
          <p className="subtitle">Moderationshilfe für den Spielleiter</p>
        </header>
        <GameFlow roles={roles} />
        <button className="primary-btn big" onClick={() => setView('leader')}>
          Zurück
        </button>
      </div>
    )
  }

  return (
    <div className="screen end center">
      <div className="end-icon" aria-hidden>🦢</div>
      <h2 className="big-question">Alle Rollen wurden verteilt.</h2>
      <p className="end-sub">Das Spiel kann beginnen.</p>
      <button className="danger-btn big" onClick={() => setView('leader')}>
        Spielleiter aktivieren
      </button>
      <button className="primary-btn big" onClick={onNewGame}>
        Neues Spiel
      </button>
    </div>
  )
}
