import knittelfeld from '../assets/knittelfeld.png'
import dresden from '../assets/dresden.png'

/** Kleine Schul-Logos in den oberen Ecken – auf jeder Seite sichtbar. */
export default function Logos() {
  return (
    <div className="logos" aria-hidden>
      <img src={knittelfeld} alt="" className="logo logo-left" />
      <img src={dresden} alt="" className="logo logo-right" />
    </div>
  )
}
