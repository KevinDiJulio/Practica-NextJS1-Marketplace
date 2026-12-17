import Link from "next/link"
import { Restaurante } from "../data/restaurantes"
import styles from "./CardRestaurante.module.css"

type Props = {
  restaurante: Restaurante
}

export default function CardRestaurante({ restaurante }: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <h2>{restaurante.nombre}</h2>
        <p>{restaurante.categoria} · ⭐ {restaurante.calificacion} · {restaurante.tiempoEntrega}</p>
      </div>
      <Link href={`/restaurantes/${restaurante.id}`} className={styles.botonVer}>
        Ver menú →
      </Link>
    </div>
  )
}
