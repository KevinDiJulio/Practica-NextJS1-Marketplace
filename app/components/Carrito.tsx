"use client"

import { useState } from "react"
import { ItemCarrito } from "../data/restaurantes"
import { confirmarPedido } from "../actions/pedidos"
import styles from "./Carrito.module.css"

type Props = {
  items: ItemCarrito[]
  onVaciar: () => void
}

export default function Carrito({ items, onVaciar }: Props) {
  const [confirmado, setConfirmado] = useState<number | null>(null)
  const [cargando, setCargando] = useState(false)

  async function handleConfirmar() {
    setCargando(true)
    const resultado = await confirmarPedido(items)
    setCargando(false)

    if (resultado.ok) {
      setConfirmado(resultado.numeroPedido)
      onVaciar()
    }
  }

  if (confirmado) {
    return (
      <div className={styles.carrito}>
        <p className={styles.confirmado}>✓ ¡Pedido #{confirmado} confirmado!</p>
        <button className={styles.botonVaciar} onClick={() => setConfirmado(null)}>
          Hacer otro pedido
        </button>
      </div>
    )
  }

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

      <button
        className={styles.botonPedir}
        onClick={handleConfirmar}
        disabled={cargando}
      >
        {cargando ? "Confirmando..." : "Confirmar pedido"}
      </button>
      <button className={styles.botonVaciar} onClick={onVaciar}>Vaciar</button>
    </div>
  )
}
