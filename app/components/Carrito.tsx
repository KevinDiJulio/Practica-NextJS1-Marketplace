"use client"

import { ItemCarrito } from "../data/restaurantes"
import styles from "./Carrito.module.css"

type Props = {
  items: ItemCarrito[]
  onVaciar: () => void
}

export default function Carrito({ items, onVaciar }: Props) {
  if (items.length === 0) {
    return (
      <div className={styles.carrito}>
        <h2 className={styles.titulo}>Tu pedido</h2>
        <p className={styles.vacio}>No agregaste nada todavía.</p>
      </div>
    )
  }

  const total = items.reduce((acc, item) => acc + item.plato.precio * item.cantidad, 0)

  return (
    <div className={styles.carrito}>
      <h2 className={styles.titulo}>Tu pedido</h2>

      <ul className={styles.lista}>
        {items.map((item) => (
          <li key={item.plato.id} className={styles.item}>
            <span>x{item.cantidad} {item.plato.nombre}</span>
            <span>${item.plato.precio * item.cantidad}</span>
          </li>
        ))}
      </ul>

      <div className={styles.total}>
        <span>Total</span>
        <span>${total}</span>
      </div>

      <button className={styles.botonPedir}>Confirmar pedido</button>
      <button className={styles.botonVaciar} onClick={onVaciar}>Vaciar</button>
    </div>
  )
}
