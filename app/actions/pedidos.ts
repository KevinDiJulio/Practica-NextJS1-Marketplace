"use server"

import { ItemCarrito } from "../data/restaurantes"

type Pedido = {
  id: number
  items: ItemCarrito[]
  total: number
  fecha: string
}

const pedidos: Pedido[] = []
let contadorId = 1

export async function confirmarPedido(items: ItemCarrito[]): Promise<{ ok: boolean; numeroPedido: number }> {
  if (items.length === 0) {
    return { ok: false, numeroPedido: 0 }
  }

  const total = items.reduce((acc, item) => acc + item.plato.precio * item.cantidad, 0)

  const nuevoPedido: Pedido = {
    id: contadorId++,
    items,
    total,
    fecha: new Date().toISOString(),
  }

  pedidos.push(nuevoPedido)

  console.log(`Pedido #${nuevoPedido.id} confirmado — $${total}`)

  return { ok: true, numeroPedido: nuevoPedido.id }
}
