import amor from './assets/roles/amor.jpg'
import bilderjaeger from './assets/roles/bilderjaeger.jpg'
import storchenei from './assets/roles/storchenei.jpg'
import flammkuchenhexe from './assets/roles/flammkuchenhexe.jpg'
import storch from './assets/roles/storch.jpg'
import buergermeister from './assets/roles/buergermeister.jpg'
import seher from './assets/roles/seher.jpg'
import alphaStorch from './assets/roles/alpha-storch.jpg'
import parlamentarier from './assets/roles/parlamentarier.jpg'

export type Team = 'dorf' | 'storch' | 'neutral'

export interface RoleDef {
  id: string
  name: string
  team: Team
  image: string
  description: string
}

/** Alle Rollen der App. */
export const ROLES: Record<string, RoleDef> = {
  parlamentarier: {
    id: 'parlamentarier',
    name: 'Parlamentarier',
    team: 'dorf',
    image: parlamentarier,
    description:
      'Standardrolle des Dorfes. Du hast keine besondere Fähigkeit – nutze Diskussion und Abstimmung, um die Störche zu enttarnen.',
  },
  seher: {
    id: 'seher',
    name: 'Seher',
    team: 'dorf',
    image: seher,
    description:
      'Jede Nacht darfst du die wahre Rolle eines Mitspielers erkennen. Dein Wissen ist mächtig – aber verrate dich nicht zu früh.',
  },
  flammkuchenhexe: {
    id: 'flammkuchenhexe',
    name: 'Flammkuchenhexe',
    team: 'dorf',
    image: flammkuchenhexe,
    description:
      'Du besitzt zwei Tränke: einen zum Heilen und einen zum Vergiften. Jeden Trank kannst du nur einmal im Spiel einsetzen.',
  },
  buergermeister: {
    id: 'buergermeister',
    name: 'Bürgermeister',
    team: 'dorf',
    image: buergermeister,
    description:
      'Deine Stimme zählt bei Abstimmungen doppelt. Bei Gleichstand entscheidest du, wer aus der Stadt verbannt wird.',
  },
  amor: {
    id: 'amor',
    name: 'Amor',
    team: 'dorf',
    image: amor,
    description:
      'Zu Spielbeginn verliebst du zwei Mitspieler ineinander. Stirbt einer der beiden, stirbt auch der andere vor Kummer.',
  },
  bilderjaeger: {
    id: 'bilderjaeger',
    name: 'Bilderjäger',
    team: 'dorf',
    image: bilderjaeger,
    description:
      'Wirst du ausgeschaltet, machst du im letzten Moment ein Foto: Du nimmst einen Mitspieler deiner Wahl mit aus dem Spiel.',
  },
  storch: {
    id: 'storch',
    name: 'Storch',
    team: 'storch',
    image: storch,
    description:
      'Du gehörst zum Team der Störche. Jede Nacht wählt ihr gemeinsam ein Opfer. Tagsüber tarnst du dich als harmloser Bürger.',
  },
  alphaStorch: {
    id: 'alphaStorch',
    name: 'Alpha-Storch',
    team: 'storch',
    image: alphaStorch,
    description:
      'Du bist der Anführer der Störche. Du kennst deine Verbündeten und gibst in der Nacht den Ton an. Verliert das Dorf dich, verliert es seinen gefährlichsten Gegner.',
  },
  storchenei: {
    id: 'storchenei',
    name: 'Storchenei',
    team: 'neutral',
    image: storchenei,
    description:
      'Du bist neutral und schlüpfst erst noch. Folge deinem eigenen Ziel – du gehörst weder fest zum Dorf noch zu den Störchen.',
  },
}

/** Zentrale Team-Bezeichnungen (einzige Quelle, keine Duplikate in den UIs). */
export const TEAM_LABEL: Record<Team, string> = {
  dorf: 'Dorfbewohner',
  storch: 'Störche',
  neutral: 'Neutral',
}

/** Anzeige-Reihenfolge der Rollen im Lexikon. */
export const ROLE_ORDER = [
  'parlamentarier',
  'storch',
  'alphaStorch',
  'seher',
  'flammkuchenhexe',
  'amor',
  'buergermeister',
  'bilderjaeger',
  'storchenei',
] as const

/**
 * Liefert die im aktuellen Spiel tatsächlich vergebenen Rollen,
 * eindeutig und in fester Anzeige-Reihenfolge.
 */
export function usedRolesInOrder(assigned: RoleDef[]): RoleDef[] {
  const present = new Set(assigned.map((r) => r.id))
  return ROLE_ORDER.filter((id) => present.has(id)).map((id) => ROLES[id])
}

/** Pflichtrolle, mit der freie Plätze aufgefüllt werden. */
export const FILLER_ROLE_ID = 'parlamentarier'

/** Per Checkbox auswählbare Sonderrollen (jeweils genau einmal). */
export const SPECIAL_ROLE_IDS = [
  'seher',
  'flammkuchenhexe',
  'buergermeister',
  'amor',
  'bilderjaeger',
  'alphaStorch',
  'storchenei',
] as const

export type SpecialRoleId = (typeof SPECIAL_ROLE_IDS)[number]
