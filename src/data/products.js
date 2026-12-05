export const CATEGORIES = [
  "Todos",
  "Granos y Semillas",
  "Cáscaras y Cortezas",
  "Botánicos y Bosques",
  "Relieves y Texturas",
  "Abstractos y Universo",
];

// status: "disponible" | "vendido" | "bajo_pedido"
export const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Arte Africano",
    price: 95000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: [
      "/products/arte-africano1.jpg",
      "/products/arte-africano2.jpg",
      "/products/arte-africano3.jpg",
    ],
    description:
      "Obra hecha a mano con elementos naturales y composición inspirada en el arte africano.",
  },
  {
    id: 2,
    name: "Boque de Rosas",
    price: 85000,
    category: "Botánicos y Bosques",
    status: "vendido",
    images: ["/products/boque-de-rosas.jpg"],
    description:
      "Cuadro artesanal elaborado con elementos naturales secos en armonía botánica.",
  },
  {
    id: 3,
    name: "Bosque de Bambú",
    price: 90000,
    category: "Botánicos y Bosques",
    status: "bajo_pedido",
    images: ["/products/bosque-de-bambu.jpg"],
    description:
      "Composición natural inspirada en la serenidad y verticalidad del bambú.",
  },
  {
    id: 4,
    name: "Bosque de Eucalipto en Flor",
    price: 95000,
    category: "Botánicos y Bosques",
    status: "disponible",
    images: ["/products/bosque-de-eucalipto-en-flor.jpg"],
    description:
      "Pieza orgánica con detalles botánicos y matices naturales del eucalipto.",
  },
  {
    id: 5,
    name: "Camino de un Eucalipto",
    price: 85000,
    category: "Botánicos y Bosques",
    status: "disponible",
    images: ["/products/camino-de-un-eucalipto.jpg"],
    description:
      "Cuadro hecho a mano que evoca senderos naturales y texturas orgánicas.",
  },
  {
    id: 6,
    name: "Corazón de Semillas",
    price: 75000,
    category: "Granos y Semillas",
    status: "disponible",
    images: ["/products/corazon-de-semillas.jpg"],
    description:
      "Diseño artesanal formado con semillas y granos seleccionados a mano.",
  },
  {
    id: 7,
    name: "Corona Frutos Tropicales",
    price: 90000,
    category: "Cáscaras y Cortezas",
    status: "bajo_pedido",
    images: ["/products/corona-frutos-tropicales.jpg"],
    description:
      "Obra hecha con cáscaras de frutas deshidratadas y materiales naturales.",
  },
  {
    id: 8,
    name: "Cortezas de un Viejo Acacia",
    price: 100000,
    category: "Cáscaras y Cortezas",
    status: "disponible",
    images: ["/products/cortezas-de-un-viejo-acacia.jpg"],
    description:
      "Textura auténtica de corteza natural trabajada artesanalmente.",
  },
  {
    id: 9,
    name: "Diagonales",
    price: 80000,
    category: "Relieves y Texturas",
    status: "disponible",
    images: ["/products/diagonales.jpg"],
    description:
      "Composición geométrica en diagonal construida con elementos de la naturaleza.",
  },
  {
    id: 10,
    name: "En Relieve",
    price: 110000,
    category: "Relieves y Texturas",
    status: "bajo_pedido",
    images: [
      "/products/en-relieve1.jpg",
      "/products/en-relieve2.jpg",
      "/products/en-relieve3.jpg",
    ],
    description:
      "Serie con volumen y profundidad lograda mediante materiales naturales y semillas.",
  },
  {
    id: 11,
    name: "Érase Una Vez la Luna",
    price: 90000,
    category: "Abstractos y Universo",
    status: "vendido",
    images: ["/products/erase-una-vez-la-luna.jpg"],
    description:
      "Obra evocadora hecha a mano con texturas y tonos naturales.",
  },
  {
    id: 12,
    name: "Eucalyptus Bark",
    price: 95000,
    category: "Cáscaras y Cortezas",
    status: "disponible",
    images: [
      "/products/eucalyptus-bark1.jpg",
      "/products/eucalyptus-bark2.jpg",
    ],
    description:
      "Cuadro minimalista con corteza de eucalipto y acabado natural.",
  },
  {
    id: 13,
    name: "Gotas de Rocío Sobre un Fósil",
    price: 90000,
    category: "Relieves y Texturas",
    status: "disponible",
    images: ["/products/gotas-de-rocio-sobre-un-fosil.jpg"],
    description:
      "Detalle orgánico que combina formas fósiles y texturas naturales.",
  },
  {
    id: 14,
    name: "La Más Bella",
    price: 95000,
    category: "Botánicos y Bosques",
    status: "disponible",
    images: [
      "/products/la-mas-bella.jpg",
      "/products/la-mas-bella-2.jpg",
    ],
    description:
      "Pieza artesanal elaborada con elementos naturales seleccionados a mano.",
  },
  {
    id: 15,
    name: "Laberinto Natural",
    price: 85000,
    category: "Relieves y Texturas",
    status: "bajo_pedido",
    images: ["/products/laberinto-natural.jpg"],
    description:
      "Recorrido visual tejido con materiales orgánicos y semillas.",
  },
  {
    id: 16,
    name: "Luna Llena",
    price: 85000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: ["/products/luna-llena.jpg"],
    description:
      "Composición circular minimalista hecha con elementos de la tierra.",
  },
  {
    id: 17,
    name: "Movimiento Neuronal",
    price: 90000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: ["/products/movimiento-neuronal.jpg"],
    description:
      "Trama orgánica de líneas y semillas naturales con movimiento.",
  },
  {
    id: 18,
    name: "Movimientos",
    price: 85000,
    category: "Relieves y Texturas",
    status: "vendido",
    images: ["/products/movimientos.jpg"],
    description:
      "Ritmo y textura natural trabajados a mano en cada detalle.",
  },
  {
    id: 19,
    name: "Palitos Viejo Cerezo",
    price: 80000,
    category: "Cáscaras y Cortezas",
    status: "disponible",
    images: ["/products/palitos-viejo-cerezo.jpg"],
    description:
      "Cuadro elaborado con ramas y restos naturales de cerezo.",
  },
  {
    id: 20,
    name: "Pared de Cortezas",
    price: 105000,
    category: "Cáscaras y Cortezas",
    status: "bajo_pedido",
    images: [
      "/products/pared-de-cortezas1.jpg",
      "/products/pared-de-cortezas2.jpg",
    ],
    description:
      "Superficie texturizada con cortezas naturales dispuestas a mano.",
  },
  {
    id: 21,
    name: "Partitura Musical",
    price: 85000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: ["/products/partitura-musical.jpg"],
    description:
      "Composición orgánica que sugiere el ritmo de una partitura en elementos naturales.",
  },
  {
    id: 22,
    name: "Ritmo",
    price: 80000,
    category: "Relieves y Texturas",
    status: "disponible",
    images: ["/products/ritmo.jpg"],
    description:
      "Secuencia visual de texturas y semillas con armonía natural.",
  },
  {
    id: 23,
    name: "Semillas Ardiendo",
    price: 90000,
    category: "Granos y Semillas",
    status: "disponible",
    images: ["/products/semillas-ardiendo.jpg"],
    description:
      "Obra hecha con semillas y granos de tonos cálidos y profundos.",
  },
  {
    id: 24,
    name: "Semillas de Flor",
    price: 85000,
    category: "Granos y Semillas",
    status: "disponible",
    images: [
      "/products/semillas-de-flor.jpg",
      "/products/semillas-de-flor-2.jpg",
    ],
    description:
      "Composición floral artesanal creada con semillas naturales.",
  },
  {
    id: 25,
    name: "Simetrías",
    price: 85000,
    category: "Relieves y Texturas",
    status: "bajo_pedido",
    images: ["/products/simetrias.jpg"],
    description:
      "Equilibrio y simetría construidos con elementos orgánicos.",
  },
  {
    id: 26,
    name: "Sol",
    price: 95000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: ["/products/sol1.jpg", "/products/sol2.jpg", "/products/sol3.jpg"],
    description:
      "Serie inspirada en el sol con detalles y texturas naturales.",
  },
  {
    id: 27,
    name: "Telas de Semillas",
    price: 90000,
    category: "Granos y Semillas",
    status: "disponible",
    images: ["/products/telas-de-semillas.jpg"],
    description:
      "Trama natural elaborada con semillas y granos dispuestos a mano.",
  },
  {
    id: 28,
    name: "Tonos Fragmentados",
    price: 85000,
    category: "Relieves y Texturas",
    status: "vendido",
    images: ["/products/tonos-fragmentados.jpg"],
    description:
      "Fragmentos naturales combinados con matices orgánicos.",
  },
  {
    id: 29,
    name: "Tonos y Contrastes",
    price: 85000,
    category: "Relieves y Texturas",
    status: "disponible",
    images: ["/products/tonos-y-contrastes.jpg"],
    description:
      "Contraste sutil entre tonos claros y oscuros de la naturaleza.",
  },
  {
    id: 30,
    name: "Tres Perfiles",
    price: 95000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: ["/products/tres-perfiles.jpg"],
    description:
      "Composición de tres perfiles trabajada con materiales naturales.",
  },
  {
    id: 31,
    name: "Universo",
    price: 100000,
    category: "Abstractos y Universo",
    status: "bajo_pedido",
    images: ["/products/universo.jpg"],
    description:
      "Obra de inspiración cósmica elaborada con elementos naturales.",
  },
  {
    id: 32,
    name: "Viento en Hojas y Semillas",
    price: 95000,
    category: "Granos y Semillas",
    status: "disponible",
    images: [
      "/products/viento-en-hojas-y-semillas1.jpg",
      "/products/viento-en-hojas-y-semillas2.jpg",
      "/products/viento-en-hojas-y-semillas3.jpg",
    ],
    description:
      "Movimiento natural logrado con hojas secas, semillas y granos.",
  },
];