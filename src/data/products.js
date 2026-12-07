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
    name: "Olas de semillas",
    price: 260000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: [
      "/products/olas-de-semillas1.jpg",
      "/products/olas-de-semillas2.jpg",
    ],
    description:
      "Obra hecha a mano con elementos naturales y composición inspirada en el arte africano.",
  },
  {
    id: 2,
    name: "Olas de semillas",
    price: 260000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: [
      "/products/telar-en-movimiento.jpg",
    ],
    description:
      "Obra hecha a mano con elementos naturales y composición inspirada en el arte africano.",
  },
  {
    id: 3,
    name: "Camino de flores",
    price: 280000,
    category: "Botánicos y Bosques",
    status: "disponible",
    images: ["/products/camino-de-flores.jpg"],
    description:
      "Cuadro artesanal elaborado con elementos naturales secos en armonía botánica.",
  },
  {
    id: 4,
    name: "Bosque de Bambú",
    price: 95000,
    category: "Botánicos y Bosques",
    status: "vendido",
    images: ["/products/bosque-de-bambu.jpg"],
    description:
      "Composición natural inspirada en la serenidad y verticalidad del bambú.",
  },
  {
    id: 5,
    name: "Bosque de Eucalipto en Flor",
    price: 95000,
    category: "Botánicos y Bosques",
    status: "vendido",
    images: ["/products/bosque-de-eucalipto-en-flor.jpg"],
    description:
      "Pieza orgánica con detalles botánicos y matices naturales del eucalipto.",
  },
  {
    id: 6,
    name: "Nieve en Montañas",
    price: 90000,
    category: "Botánicos y Bosques",
    status: "vendido",
    images: ["/products/nieve-en-montanas.jpg"],
    description:
      "Cuadro hecho a mano que evoca senderos naturales y texturas orgánicas.",
  },
  {
    id: 7,
    name: "Corazón de Semillas",
    price: 50000,
    category: "Granos y Semillas",
    status: "vendido",
    images: ["/products/corazon-de-semillas.jpg"],
    description:
      "Diseño artesanal formado con semillas y granos seleccionados a mano.",
  },
  {
    id: 8,
    name: "Corona Frutos Tropicales",
    price: 100000,
    category: "Cáscaras y Cortezas",
    status: "vendido",
    images: ["/products/corona-frutos-tropicales.jpg"],
    description:
      "Obra hecha con cáscaras de frutas deshidratadas y materiales naturales.",
  },
  {
    id: 9,
    name: "Cortezas de un Viejo Acacia",
    price: 65000,
    category: "Cáscaras y Cortezas",
    status: "disponible",
    images: ["/products/cortezas-de-un-viejo-acacia.jpg"],
    description:
      "Textura auténtica de corteza natural de un Árbol de Acacia trabajada artesanalmente.",
  },
  {
    id: 10,
    name: "Diagonales",
    price: 95000,
    category: "Relieves y Texturas",
    status: "disponible",
    images: ["/products/diagonales.jpg"],
    description:
      "Composición geométrica en diagonal construida con elementos de la naturaleza.",
  },
  {
    id: 11,
    name: "Pirámide de Ajedrez",
    price: 110000,
    category: "Relieves y Texturas",
    status: "bajo_pedido",
    images: [
      "/products/piramide-de-ajedrez1.jpg",
      "/products/piramide-de-ajedrez2.jpg",
      "/products/piramide-de-ajedrez3.jpg",
    ],
    description:
      "Serie con volumen y profundidad lograda mediante materiales naturales y semillas.",
  },
  {
    id: 12,
    name: "Érase Una Vez la Luna",
    price: 60000,
    category: "Abstractos y Universo",
    status: "vendido",
    images: ["/products/erase-una-vez-la-luna.jpg"],
    description:
      "Obra evocadora hecha a mano con elementos naturales pintados que sugieren la luna. Perfecto para un nacimiento o bautizo.",
  },
  {
    id: 13,
    name: "Cortezas de un Eucalipto",
    price: 50000,
    category: "Cáscaras y Cortezas",
    status: "disponible",
    images: [
      "/products/cortezas-de-un-eucalipto.jpg",
    ],
    description:
      "Cuadro minimalista con corteza de eucalipto y acabado natural.",
  },
  {
    id: 14,
    name: "Perlas de Rocío sobre Fósil",
    price: 120000,
    category: "Relieves y Texturas",
    status: "disponible",
    images: ["/products/perlas-de-rocio-sobre-fosil.jpg"],
    description:
      "Detalle orgánico que combina formas fósiles y texturas naturales.",
  },
  {
    id: 15,
    name: "La Más Bella",
    price: 65000,
    category: "Botánicos y Bosques",
    status: "vendido",
    images: [
      "/products/la-mas-bella.jpg",
      "/products/la-mas-bella-2.jpg",
    ],
    description:
      "Pieza artesanal en relieve elaborada con elementos naturales seleccionados a mano.",
  },
  {
    id: 16,
    name: "Laberinto de Volcanes",
    price: 50000,
    category: "Relieves y Texturas",
    status: "bajo_pedido",
    images: ["/products/laberinto-de-volcanes.jpg"],
    description:
      "Recorrido visual tejido con materiales orgánicos y semillas.",
  },
  {
    id: 17,
    name: "Luna Llena",
    price: 80000,
    category: "Abstractos y Universo",
    status: "vendido",
    images: ["/products/luna-llena.jpg"],
    description:
      "Composición circular minimalista hecha con elementos de la tierra.",
  },
  {
    id: 18,
    name: "Desorden Neuronal",
    price: 110000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: ["/products/desorden-neuronal.jpg"],
    description:
      "Trama orgánica de líneas y semillas naturales con movimiento.",
  },
  {
    id: 19,
    name: "Marea Baja",
    price: 65000,
    category: "Relieves y Texturas",
    status: "vendido",
    images: ["/products/marea-baja.jpg"],
    description:
      "Ritmo y textura natural trabajados a mano en cada detalle.",
  },
  {
    id: 20,
    name: "Un Viejo Cerezo",
    price: 160000,
    category: "Cáscaras y Cortezas",
    status: "disponible",
    images: ["/products/un-viejo-cerezo.jpg"],
    description:
      "Cuadro elaborado con trozos de ramas de un viejo Cerezo.",
  },
  {
    id: 21,
    name: "Pared de Cortezas",
    price: 160000,
    category: "Cáscaras y Cortezas",
    status: "bajo_pedido",
    images: [
      "/products/pared-de-cortezas1.jpg",
      "/products/pared-de-cortezas2.jpg",
    ],
    description:
      "Superficie texturizada con variedad de cortezas.",
  },
  {
    id: 22,
    name: "Partitura Musical",
    price: 280000,
    category: "Abstractos y Universo",
    status: "vendido",
    images: ["/products/partitura-musical.jpg"],
    description:
      "Composición orgánica que sugiere el ritmo de una partitura en elementos naturales.",
  },
  {
    id: 23,
    name: "Ritmo",
    price: 50000,
    category: "Relieves y Texturas",
    status: "disponible",
    images: ["/products/ritmo.jpg"],
    description:
      "Secuencia visual de texturas y semillas con armonía natural.",
  },
  {
    id: 24,
    name: "Semillas Ardiendo",
    price: 220000,
    category: "Granos y Semillas",
    status: "disponible",
    images: ["/products/semillas-ardiendo.jpg"],
    description:
      "Obra hecha con semillas y granos de tonos cálidos y profundos en honor a los bosques Australianos quemados en 2019-2020.",
  },
  {
    id: 25,
    name: "Semillas de Flor",
    price: 70000,
    category: "Granos y Semillas",
    status: "vendido",
    images: [
      "/products/semillas-de-flor.jpg",
      "/products/semillas-de-flor-2.jpg",
    ],
    description:
      "2 composiciones florales artesanales creadas con semillas naturales. Precio por cada cuadro.",
  },
  {
    id: 26,
    name: "Simetrías",
    price: 140000,
    category: "Relieves y Texturas",
    status: "bajo_pedido",
    images: ["/products/simetrias.jpg"],
    description:
      "Equilibrio y simetría construidos con elementos orgánicos.",
  },
  {
    id: 27,
    name: "Corona Navideña",
    price: 180000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: ["/products/corona-navidena.jpg"],
    description:
      "Corona hecha con semillas, cáscaras y granos específicos y escazos. Perfecta para decorar tu hogar en Navidad.",
  },
  {
    id: 28,
    name: "Telar de Semillas",
    price: 240000,
    category: "Granos y Semillas",
    status: "disponible",
    images: ["/products/telar-de-semillas.jpg"],
    description:
      "Repetición de elementos naturales elaborada con semillas y granos para crear un ritmo visual único.",
  },
  {
    id: 29,
    name: "Tonos Fragmentados",
    price: 140000,
    category: "Relieves y Texturas",
    status: "disponible",
    images: ["/products/tonos-fragmentados.jpg"],
    description:
      "Fragmentos naturales combinados con matices orgánicos.",
  },
  {
    id: 30,
    name: "Tonos y Contrastes",
    price: 85000,
    category: "Relieves y Texturas",
    status: "disponible",
    images: ["/products/tonos-y-contrastes.jpg"],
    description:
      "Contraste sutil entre tonos claros y oscuros de la naturaleza.",
  },
  {
    id: 31,
    name: "Tres Perfiles",
    price: 95000,
    category: "Abstractos y Universo",
    status: "disponible",
    images: ["/products/tres-perfiles.jpg"],
    description:
      "Composición de tres perfiles originales de árboles nativos. Sin modificaciones, ni tallado.",
  },
  {
    id: 32,
    name: "Tu y Yo",
    price: 100000,
    category: "Abstractos y Universo",
    status: "vendido",
    images: ["/products/universo.jpg"],
    description:
      "2 composiciones de inspiración cósmica elaborada. Perfecto para decorar tu hogar en pareja o regalo de matrimonio. Precio por cada cuadro.",
  },
  {
    id: 33,
    name: "Viento en Hojas y Semillas",
    price: 120000,
    category: "Granos y Semillas",
    status: "vendido",
    images: [
      "/products/viento-en-hojas-y-semillas1.jpg",
      "/products/viento-en-hojas-y-semillas2.jpg",
      "/products/viento-en-hojas-y-semillas3.jpg",
    ],
    description:
      "Movimiento natural logrado con hojas secas, semillas y granos.",
  },
    {
    id: 34,
    name: "Sol",
    price: 360000,
    category: "Cascaras y Cortezas",
    status: "vendido",
    images: [
      "/products/sol1.jpg",
      "/products/sol2.jpg",
    ],
    description:
      "Composición natural que evoca la calidez y grandeza del sol con cortezas y elementos orgánicos.",
  },
];