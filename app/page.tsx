import { restaurantes } from "./data/restaurantes"
import CardRestaurante from "./components/CardRestaurante"
import styles from "./page.module.css"

export default function Home() {
  return (
    <main className={styles.container}>
      <h1 className={styles.titulo}>Marketplace</h1>
      <p className={styles.subtitulo}>Encontrá los mejores restaurantes cerca tuyo.</p>

      <div className={styles.lista}>
        {restaurantes.map((r) => (
          <CardRestaurante key={r.id} restaurante={r} />
        ))}
      </div>
    </main>
  )
}
