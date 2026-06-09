import type { RoleDef } from './roles'

/**
 * Ein Schritt im nächtlichen Spielablauf.
 * - `requiresRole`: Rollen-ID, die im Spiel sein muss, damit der Schritt erscheint.
 *   `null` = immer anzeigen (z. B. "Alle schlafen ein").
 */
export interface FlowStep {
  requiresRole: string | null
  text: string
}

/** Erste Nacht – vollständige Reihenfolge. */
export const FIRST_NIGHT: FlowStep[] = [
  { requiresRole: 'amor', text: 'Amor erwacht und bestimmt zwei Verliebte.' },
  { requiresRole: 'storch', text: 'Störche erwachen und lernen sich kennen.' },
  { requiresRole: 'alphaStorch', text: 'Alpha-Storch erwacht und gibt sich zu erkennen.' },
  { requiresRole: 'seher', text: 'Seher erwacht und erfährt die Rolle eines Spielers.' },
  { requiresRole: 'flammkuchenhexe', text: 'Flammkuchenhexe erhält Information über das Opfer.' },
  { requiresRole: 'flammkuchenhexe', text: 'Flammkuchenhexe entscheidet über Heil- oder Gifttrank.' },
  { requiresRole: null, text: 'Alle schlafen ein.' },
]

/** Jede weitere Nacht. */
export const FURTHER_NIGHT: FlowStep[] = [
  { requiresRole: 'storch', text: 'Störche erwachen und wählen ein Opfer.' },
  { requiresRole: 'alphaStorch', text: 'Alpha-Storch gibt den Ausschlag bei der Wahl.' },
  { requiresRole: 'seher', text: 'Seher erwacht und erfährt die Rolle eines Spielers.' },
  { requiresRole: 'flammkuchenhexe', text: 'Flammkuchenhexe erwacht und nutzt ggf. einen Trank.' },
  { requiresRole: null, text: 'Alle schlafen ein.' },
]

/** Filtert die Schritte anhand der tatsächlich vergebenen Rollen. */
export function visibleSteps(steps: FlowStep[], assigned: RoleDef[]): FlowStep[] {
  const present = new Set(assigned.map((r) => r.id))
  return steps.filter((s) => s.requiresRole === null || present.has(s.requiresRole))
}
