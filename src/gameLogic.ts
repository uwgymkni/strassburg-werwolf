import { FILLER_ROLE_ID, ROLES, type RoleDef } from './roles'

/**
 * Anzahl der Störche anhand der Spielerzahl.
 * 8–10 → 2, 11–14 → 3, 15–18 → 4, 19–22 → 5.
 * Außerhalb des Bereichs wird sinnvoll extrapoliert.
 */
export function storkCount(players: number): number {
  if (players <= 10) return 2
  if (players <= 14) return 3
  if (players <= 18) return 4
  if (players <= 22) return 5
  return Math.max(2, Math.round(players / 4))
}

export interface RoleSet {
  /** Fertig gemischte Rollenliste, ein Eintrag pro Spieler. */
  roles: RoleDef[]
  storks: number
  fillers: number
}

/**
 * Erzeugt das Rollenset:
 * - Der Alpha-Storch (falls gewählt) zählt zu den Störchen.
 * - Übrige Störche werden mit normalen Störchen aufgefüllt.
 * - Sonstige Sonderrollen genau einmal.
 * - Restliche Plätze: Parlamentarier.
 */
export function buildRoleSet(players: number, selectedSpecials: string[]): RoleSet {
  const storks = storkCount(players)
  const result: RoleDef[] = []

  const hasAlpha = selectedSpecials.includes('alphaStorch')
  // Sonderrollen, die KEINE Störche sind (Alpha wird separat als Storch gezählt).
  const nonStorkSpecials = selectedSpecials.filter((id) => id !== 'alphaStorch')

  // 1. Störche zusammenstellen.
  let normalStorks = storks
  if (hasAlpha) {
    result.push(ROLES.alphaStorch)
    normalStorks -= 1
  }
  for (let i = 0; i < normalStorks; i++) {
    result.push(ROLES.storch)
  }

  // 2. Nicht-Storch-Sonderrollen je einmal.
  for (const id of nonStorkSpecials) {
    if (ROLES[id]) result.push(ROLES[id])
  }

  // 3. Mit Parlamentariern auffüllen.
  let fillers = players - result.length
  if (fillers < 0) fillers = 0
  for (let i = 0; i < fillers; i++) {
    result.push(ROLES[FILLER_ROLE_ID])
  }

  // 4. Mischen.
  shuffle(result)

  return { roles: result, storks, fillers }
}

/** Fisher–Yates In-Place-Shuffle. */
export function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Validierung: passt die Auswahl überhaupt in die Spielerzahl?
 * Liefert die Mindestanzahl benötigter Plätze.
 */
export function requiredSeats(players: number, selectedSpecials: string[]): number {
  const storks = storkCount(players)
  const hasAlpha = selectedSpecials.includes('alphaStorch')
  const nonStorkSpecials = selectedSpecials.filter((id) => id !== 'alphaStorch')
  return storks + nonStorkSpecials.length + (hasAlpha ? 0 : 0)
}
