import { useState } from 'react'
import { TEAM_LABEL, usedRolesInOrder, type RoleDef } from '../roles'

interface Props {
  roles: RoleDef[]
}

/** Rollenlexikon: aufklappbare Karten je verwendeter Rolle. */
export default function RoleCodex({ roles }: Props) {
  const used = usedRolesInOrder(roles)
  const [openId, setOpenId] = useState<string | null>(null)

  function toggle(id: string) {
    setOpenId((cur) => (cur === id ? null : id))
  }

  return (
    <div className="codex-list">
      {used.map((role) => {
        const open = openId === role.id
        return (
          <div key={role.id} className={`accordion team-${role.team} ${open ? 'open' : ''}`}>
            <button
              type="button"
              className="accordion-head"
              aria-expanded={open}
              onClick={() => toggle(role.id)}
            >
              <span className="accordion-title">
                {role.name}
                <small>{TEAM_LABEL[role.team]}</small>
              </span>
              <span className="accordion-chevron" aria-hidden>
                {open ? '▾' : '▸'}
              </span>
            </button>
            {open && (
              <div className="accordion-body">
                <img src={role.image} alt={role.name} className="accordion-img" />
                <p className="accordion-desc">{role.description}</p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
