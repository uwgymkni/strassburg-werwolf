import { useState } from 'react'
import type { RoleDef } from './roles'
import SetupScreen from './components/SetupScreen'
import RoleReveal from './components/RoleReveal'
import EndScreen from './components/EndScreen'
import Logos from './components/Logos'

type Phase = 'setup' | 'reveal' | 'end'

export default function App() {
  const [phase, setPhase] = useState<Phase>('setup')
  const [roles, setRoles] = useState<RoleDef[]>([])

  function startGame(generated: RoleDef[]) {
    setRoles(generated)
    setPhase('reveal')
  }

  function finish() {
    setPhase('end')
  }

  function newGame() {
    setRoles([])
    setPhase('setup')
  }

  return (
    <div className="app">
      <Logos />
      {phase === 'setup' && <SetupScreen onStart={startGame} />}
      {phase === 'reveal' && <RoleReveal roles={roles} onFinished={finish} />}
      {phase === 'end' && <EndScreen roles={roles} onNewGame={newGame} />}
    </div>
  )
}
