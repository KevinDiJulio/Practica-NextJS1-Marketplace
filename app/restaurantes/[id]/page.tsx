import { use } from "react"
import Link from "next/link"
import { restaurantes } from "../../data/restaurantes"
import MenuRestaurante from "../../components/MenuRestaurante"
import styles from "./page.module.css"

export const instant = false

type Props = {
  params: Promise<{ id: string }>
}

export default function RestaurantePage({ params }: Props) {
  const { id } = use(params)
  const restaurante = restaurantes.find((r) => r.id === Number(id))

  if (!restaurante) {
    return <main><h1>Restaurante no encontrado</h1></main>
  }

  return (
    <main className={styles.container}>
      <Link href="/" className={styles.volver}>← Volver</Link>

      <h1 className={styles.nombre}>{restaurante.nombre}</h1>
      <p className={styles.info}>{restaurante.categoria} · ⭐ {restaurante.calificacion} · {restaurante.tiempoEntrega}</p>

      <MenuRestaurante restaurante={restaurante} />
    </main>
  )
}
