import { Plato } from "../data/restaurantes"
import styles from "./CardPlato.module.css"

type Props = {
  plato: Plato
  onAgregar: (plato: Plato) => void
}

export default function CardPlato({ plato, onAgregar }: Props) {
  return (
    <div className={styles.plato}>
      <div className={styles.header}>
        <span className={styles.nombre}>{plato.nombre}</span>
        <span className={styles.precio}>${plato.precio}</span>
      </div>
      <p className={styles.descripcion}>{plato.descripcion}</p>

      <p className={styles.ingredientesTitulo}>Ingredientes</p>
      <ul className={styles.ingredientes}>
        {plato.ingredientes.map((ing) => (
          <li key={ing.nombre} className={styles.ingrediente}>
            {ing.nombre} — {ing.cantidad}
          </li>
        ))}
      </ul>

      <button className={styles.botonAgregar} onClick={() => onAgregar(plato)}>
        + Agregar al pedido
      </button>
    </div>
  )
}
