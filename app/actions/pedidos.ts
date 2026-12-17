"use server"

import { ItemCarrito } from "../data/restaurantes"
import { sql } from "../../lib/prisma"

export async function confirmarPedido(items: ItemCarrito[]): Promise<{ ok: boolean; numeroPedido: number }> {
  if (items.length === 0) {
    return { ok: false, numeroPedido: 0 }
  }

  const total = items.reduce((acc, item) => acc + item.plato.precio * item.cantidad, 0)

  const rows = await sql`
    INSERT INTO "Pedido" (items, total)
    VALUES (${JSON.stringify(items)}, ${total})
    RETURNING id
  `

  return { ok: true, numeroPedido: rows[0].id }
}
