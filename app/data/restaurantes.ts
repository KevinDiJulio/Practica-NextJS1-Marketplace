export type Ingrediente = {
  nombre: string
  cantidad: string
}

export type Plato = {
  id: number
  nombre: string
  descripcion: string
  precio: number
  ingredientes: Ingrediente[]
}

export type Restaurante = {
  id: number
  nombre: string
  categoria: string
  calificacion: number
  tiempoEntrega: string
  platos: Plato[]
}

export type ItemCarrito = {
  plato: Plato
  cantidad: number
}

export const restaurantes: Restaurante[] = [
  {
    id: 1,
    nombre: "La Parrilla de Juan",
    categoria: "Carnes",
    calificacion: 4.8,
    tiempoEntrega: "30-45 min",
    platos: [
      {
        id: 1,
        nombre: "Asado mixto",
        descripcion: "Combinación de cortes de res y cerdo a la parrilla",
        precio: 2800,
        ingredientes: [
          { nombre: "Costilla de res", cantidad: "400g" },
          { nombre: "Chorizo", cantidad: "2 unidades" },
          { nombre: "Morcilla", cantidad: "1 unidad" },
          { nombre: "Chimichurri", cantidad: "50ml" },
        ],
      },
      {
        id: 2,
        nombre: "Entraña a la parrilla",
        descripcion: "Entraña jugosa con papas fritas",
        precio: 2200,
        ingredientes: [
          { nombre: "Entraña", cantidad: "350g" },
          { nombre: "Papa", cantidad: "200g" },
          { nombre: "Sal gruesa", cantidad: "al gusto" },
          { nombre: "Limón", cantidad: "1 unidad" },
        ],
      },
    ],
  },
  {
    id: 2,
    nombre: "Sushi Osaka",
    categoria: "Japonesa",
    calificacion: 4.5,
    tiempoEntrega: "40-55 min",
    platos: [
      {
        id: 1,
        nombre: "Roll California",
        descripcion: "Roll clásico con cangrejo, palta y pepino",
        precio: 1600,
        ingredientes: [
          { nombre: "Arroz para sushi", cantidad: "150g" },
          { nombre: "Cangrejo", cantidad: "80g" },
          { nombre: "Palta", cantidad: "1/2 unidad" },
          { nombre: "Pepino", cantidad: "30g" },
          { nombre: "Nori", cantidad: "1 hoja" },
        ],
      },
      {
        id: 2,
        nombre: "Sashimi de salmón",
        descripcion: "Láminas de salmón fresco con salsa de soja",
        precio: 1900,
        ingredientes: [
          { nombre: "Salmón fresco", cantidad: "180g" },
          { nombre: "Salsa de soja", cantidad: "30ml" },
          { nombre: "Jengibre encurtido", cantidad: "20g" },
          { nombre: "Wasabi", cantidad: "5g" },
        ],
      },
    ],
  },
  {
    id: 3,
    nombre: "Pizza Napoli",
    categoria: "Pizza",
    calificacion: 4.7,
    tiempoEntrega: "25-35 min",
    platos: [
      {
        id: 1,
        nombre: "Margherita",
        descripcion: "Pizza clásica con tomate y mozzarella",
        precio: 1400,
        ingredientes: [
          { nombre: "Masa de pizza", cantidad: "250g" },
          { nombre: "Salsa de tomate", cantidad: "100ml" },
          { nombre: "Mozzarella", cantidad: "150g" },
          { nombre: "Albahaca fresca", cantidad: "al gusto" },
        ],
      },
      {
        id: 2,
        nombre: "Cuatro quesos",
        descripcion: "Pizza con mozzarella, roquefort, parmesano y provolone",
        precio: 1700,
        ingredientes: [
          { nombre: "Masa de pizza", cantidad: "250g" },
          { nombre: "Mozzarella", cantidad: "80g" },
          { nombre: "Roquefort", cantidad: "50g" },
          { nombre: "Parmesano", cantidad: "50g" },
          { nombre: "Provolone", cantidad: "50g" },
        ],
      },
    ],
  },
  {
    id: 4,
    nombre: "Burger Bros",
    categoria: "Hamburguesas",
    calificacion: 4.3,
    tiempoEntrega: "20-30 min",
    platos: [
      {
        id: 1,
        nombre: "Classic Burger",
        descripcion: "Hamburguesa clásica con queso cheddar y vegetales",
        precio: 1200,
        ingredientes: [
          { nombre: "Pan brioche", cantidad: "1 unidad" },
          { nombre: "Medallón de res", cantidad: "180g" },
          { nombre: "Queso cheddar", cantidad: "2 fetas" },
          { nombre: "Lechuga", cantidad: "2 hojas" },
          { nombre: "Tomate", cantidad: "2 rodajas" },
          { nombre: "Salsa especial", cantidad: "30ml" },
        ],
      },
      {
        id: 2,
        nombre: "BBQ Bacon Burger",
        descripcion: "Hamburguesa con bacon crocante y salsa BBQ",
        precio: 1500,
        ingredientes: [
          { nombre: "Pan brioche", cantidad: "1 unidad" },
          { nombre: "Medallón de res", cantidad: "200g" },
          { nombre: "Bacon", cantidad: "3 fetas" },
          { nombre: "Queso cheddar", cantidad: "2 fetas" },
          { nombre: "Salsa BBQ", cantidad: "40ml" },
          { nombre: "Cebolla caramelizada", cantidad: "30g" },
        ],
      },
    ],
  },
  {
    id: 5,
    nombre: "El Rincón Vegano",
    categoria: "Vegana",
    calificacion: 4.6,
    tiempoEntrega: "35-50 min",
    platos: [
      {
        id: 1,
        nombre: "Bowl de quinoa",
        descripcion: "Bowl nutritivo con quinoa, vegetales asados y hummus",
        precio: 1300,
        ingredientes: [
          { nombre: "Quinoa", cantidad: "150g" },
          { nombre: "Zapallo asado", cantidad: "100g" },
          { nombre: "Espinaca", cantidad: "80g" },
          { nombre: "Hummus", cantidad: "60g" },
          { nombre: "Semillas de girasol", cantidad: "20g" },
        ],
      },
      {
        id: 2,
        nombre: "Burger de lentejas",
        descripcion: "Hamburguesa vegana de lentejas con pan integral",
        precio: 1100,
        ingredientes: [
          { nombre: "Pan integral", cantidad: "1 unidad" },
          { nombre: "Medallón de lentejas", cantidad: "150g" },
          { nombre: "Palta", cantidad: "1/2 unidad" },
          { nombre: "Tomate", cantidad: "2 rodajas" },
          { nombre: "Rúcula", cantidad: "30g" },
          { nombre: "Mayonesa vegana", cantidad: "20g" },
        ],
      },
    ],
  },
]
