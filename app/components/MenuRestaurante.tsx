"use client"

import { useState } from "react"
import { Plato, Restaurante, ItemCarrito } from "../data/restaurantes"
import CardPlato from "./CardPlato"
import Carrito from "./Carrito"
import styles from "./MenuRestaurante.module.css"

type Props = {
  restaurante: Restaurante
}

export default function MenuRestaurante({ restaurante }: Props) {
  const [carrito, setCarrito] = useState<ItemCarrito[]>([])

  function agregarAlCarrito(plato: Plato) {
    const existente = carrito.find((item) => item.plato.id === plato.id)

    if (existente) {
      setCarrito(carrito.map((item) =>
        item.plato.id === plato.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      ))
    } else {
      setCarrito([...carrito, { plato, cantidad: 1 }])
    }
  }

  function vaciarCarrito() {
    setCarrito([])
  }

  return (
    <div className={styles.layout}>
      <div className={styles.menu}>
        <h2 className={styles.titulo}>Menú</h2>
        <div className={styles.platos}>
          {restaurante.platos.map((plato) => (
            <CardPlato
              key={plato.id}
              plato={plato}
              onAgregar={agregarAlCarrito}
            />
          ))}
        </div>
      </div>

      <div className={styles.sidebar}>
        <Carrito items={carrito} onVaciar={vaciarCarrito} />
      </div>
    </div>
  )
}
