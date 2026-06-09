import { useMemo, useState } from 'react'
import { ROLES, SPECIAL_ROLE_IDS, type RoleDef } from '../roles'
import { buildRoleSet, storkCount } from '../gameLogic'

const MIN_PLAYERS = 4
const MAX_PLAYERS = 22

interface Props {
  onStart: (roles: RoleDef[]) => void
}

export default function SetupScreen({ onStart }: Props) {
  const [players, setPlayers] = useState(8)
  const [selected, setSelected] = useState<Set<string>>(new Set(['seher']))

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectedList = useMemo(() => [...selected], [selected])

  // Vorschau des erzeugten Rollensets (gruppiert + gezählt).
  const preview = useMemo(() => {
    const storks = storkCount(players)
    const hasAlpha = selected.has('alphaStorch')
    const nonStorkSpecials = selectedList.filter((id) => id !== 'alphaStorch')
    const usedSeats = storks + nonStorkSpecials.length
    const fillers = Math.max(0, players - usedSeats)

    const counts: { role: RoleDef; count: number }[] = []
    counts.push({ role: ROLES.parlamentarier, count: fillers })
    for (const id of nonStorkSpecials) counts.push({ role: ROLES[id], count: 1 })
    if (hasAlpha) {
      counts.push({ role: ROLES.alphaStorch, count: 1 })
      counts.push({ role: ROLES.storch, count: storks - 1 })
    } else {
      counts.push({ role: ROLES.storch, count: storks })
    }

    return {
      counts: counts.filter((c) => c.count > 0),
      storks,
      fillers,
      overbooked: usedSeats > players,
    }
  }, [players, selected, selectedList])

  function handleStart() {
    const set = buildRoleSet(players, selectedList)
    onStart(set.roles)
  }

  return (
    <div className="screen setup">
      <header className="setup-header">
        <h1>Straßburg-Werwolf</h1>
        <p className="subtitle">Digitale Rollenverteilung</p>
      </header>

      <section className="card">
        <h2>Spieleranzahl</h2>
        <div className="stepper">
          <button
            className="stepper-btn"
            aria-label="Weniger Spieler"
            onClick={() => setPlayers((p) => Math.max(MIN_PLAYERS, p - 1))}
            disabled={players <= MIN_PLAYERS}
          >
            −
          </button>
          <span className="stepper-value">{players}</span>
          <button
            className="stepper-btn"
            aria-label="Mehr Spieler"
            onClick={() => setPlayers((p) => Math.min(MAX_PLAYERS, p + 1))}
            disabled={players >= MAX_PLAYERS}
          >
            +
          </button>
        </div>
        <p className="hint">{preview.storks} Störche bei {players} Spielern</p>
      </section>

      <section className="card">
        <h2>Sonderrollen</h2>
        <div className="role-options">
          {SPECIAL_ROLE_IDS.map((id) => {
            const role = ROLES[id]
            const active = selected.has(id)
            return (
              <label key={id} className={`role-option ${active ? 'active' : ''}`}>
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggle(id)}
                />
                <img src={role.image} alt="" className="role-option-img" />
                <span className="role-option-name">{role.name}</span>
                <span className="checkmark" aria-hidden>{active ? '✓' : ''}</span>
              </label>
            )
          })}
        </div>
      </section>

      <section className="card">
        <h2>Übersicht</h2>
        <ul className="preview-list">
          {preview.counts.map(({ role, count }) => (
            <li key={role.id} className={`preview-item team-${role.team}`}>
              <img src={role.image} alt="" className="preview-img" />
              <span className="preview-name">{role.name}</span>
              <span className="preview-count">×{count}</span>
            </li>
          ))}
        </ul>
        {preview.overbooked && (
          <p className="warning">
            Zu viele Sonderrollen für {players} Spieler. Bitte Spieleranzahl erhöhen
            oder Rollen abwählen.
          </p>
        )}
      </section>

      <button
        className="primary-btn big"
        onClick={handleStart}
        disabled={preview.overbooked}
      >
        Rollen verteilen
      </button>
    </div>
  )
}
