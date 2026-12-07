import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import { CATEGORIES, INITIAL_PRODUCTS } from "./data/products";


const STATUS_CONFIG = {
  disponible: {
    label: "Pieza única · Disponible",
    filterLabel: "Disponibles",
    waNote: "Pieza única disponible",
    cta: "Agregar al pedido",
    badgeClass: "bg-[#2F4538]/14 text-[#23382B] border-[#2F4538]/30",
  },
  vendido: {
    label: "Vendido · Pedir similar",
    filterLabel: "Vendidos (similar)",
    waNote: "Ya vendido — consultar encargo similar",
    cta: "Pedir similar",
    badgeClass: "bg-[#6E5B4F]/16 text-[#4A3B32] border-[#6E5B4F]/30",
  },
};

const CATEGORY_BADGE_CLASSES = {
  "Granos y Semillas": "bg-[#7C5A36]/14 text-[#543B20] border-[#7C5A36]/25",
  "Cáscaras y Cortezas": "bg-[#8C4A32]/14 text-[#5C2E1E] border-[#8C4A32]/25",
  "Botánicos y Bosques": "bg-[#2F4538]/14 text-[#22352A] border-[#2F4538]/25",
  "Relieves y Texturas": "bg-[#4A5D66]/14 text-[#2D3B42] border-[#4A5D66]/25",
  "Abstractos y Universo": "bg-[#5D496E]/14 text-[#3D2E4A] border-[#5D496E]/25",
};

const formatPrice = (price) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(price);

const getProductImages = (product) => {
  if (!product) return [];
  if (Array.isArray(product.images) && product.images.length > 0) {
    return product.images;
  }
  return product.image ? [product.image] : [];
};

export default function App() {
  // Reemplaza por el número real de tu mamá (con indicativo de país, sin + ni espacios) y su Instagram
  const numeroWhatsapp = "573164194853";
  const instagramUrl = "https://www.instagram.com/";

  // Multiselección de categorías y estados ([] significa "sin filtro / todos")
  const [sortOrder, setSortOrder] = useState("default");
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [isFiltersOpen, setIsFiltersOpen] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Índice de imagen activa por producto { [productId]: index }
  const [imageIndexes, setImageIndexes] = useState({});

  const [favorites, setFavorites] = useState([]);
  const [isFavOpen, setIsFavOpen] = useState(false);

  const [carrito, setCarrito] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [highlightedId, setHighlightedId] = useState(null);

  const [reviews, setReviews] = useState({});
  const [openReviewId, setOpenReviewId] = useState(null);
  const [reviewForm, setReviewForm] = useState({ author: "", rating: 5, text: "" });

  // selectedArtwork guarda { product, imageIndex }
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  // Descargar reseñas reales desde Supabase al abrir la página
  useEffect(() => {
    const descargarResenas = async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .order("created_at", { ascending: true });

      if (!error && data) {
        const agrupadas = {};
        data.forEach((r) => {
          if (!agrupadas[r.product_id]) {
            agrupadas[r.product_id] = [];
          }
          agrupadas[r.product_id].push({
            id: r.id,
            author: r.author,
            rating: r.rating,
            text: r.text,
          });
        });
        setReviews(agrupadas);
      }
    };

    descargarResenas();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const getActiveImgIndex = (productId, totalImages) => {
    if (!totalImages) return 0;
    const current = imageIndexes[productId] || 0;
    return current >= totalImages ? 0 : current;
  };

  const changeProductImage = (productId, totalImages, delta) => {
    if (totalImages <= 1) return;
    setImageIndexes((prev) => {
      const current = prev[productId] || 0;
      const next = (current + delta + totalImages) % totalImages;
      return { ...prev, [productId]: next };
    });
  };

  const setSpecificProductImage = (productId, index) => {
    setImageIndexes((prev) => ({ ...prev, [productId]: index }));
  };

  const toggleCategory = (cat) => {
    if (cat === "Todos") {
      setSelectedCategories([]);
      return;
    }
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const toggleStatus = (statusKey) => {
    setSelectedStatuses((prev) =>
      prev.includes(statusKey)
        ? prev.filter((item) => item !== statusKey)
        : [...prev, statusKey]
    );
  };

  const limpiarTodosLosFiltros = () => {
    setSelectedCategories([]);
    setSelectedStatuses([]);
    setSortOrder("default");
  };

  const filteredProducts = INITIAL_PRODUCTS.filter((p) => {
    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(p.category);
    const itemStatus = p.status || "disponible";
    const matchesStatus =
      selectedStatuses.length === 0 || selectedStatuses.includes(itemStatus);
    return matchesCategory && matchesStatus;
  }).sort((a, b) => {
    if (sortOrder === "price_asc") return a.price - b.price;
    if (sortOrder === "price_desc") return b.price - a.price;
    return 0;
  });

  const favoriteProducts = INITIAL_PRODUCTS.filter((p) =>
    favorites.includes(p.id)
  );

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existente = prev.find((item) => item.id === producto.id);
      if (existente) {
        return prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const cambiarCantidad = (id, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + delta } : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const irAProducto = (productId) => {
    setIsCartOpen(false);
    setIsFavOpen(false);
    limpiarTodosLosFiltros();

    setTimeout(() => {
      const el = document.getElementById(`producto-${productId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        setHighlightedId(productId);
        setTimeout(() => setHighlightedId(null), 2200);
      }
    }, 120);
  };

  const totalItemsCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalEstimado = carrito.reduce(
    (acc, item) => acc + item.price * item.cantidad,
    0
  );

  const enviarPedidoWhatsApp = () => {
    if (carrito.length === 0) return;

    let mensaje =
      "Hola Naturaleza Minimalista, me gustaría consultar/pedir estas obras únicas:\n\n";

    carrito.forEach((item) => {
      const estadoInfo = STATUS_CONFIG[item.status] || STATUS_CONFIG.disponible;
      const subtotal = item.price * item.cantidad;
      mensaje += `• ${item.cantidad}x ${item.name} (${formatPrice(subtotal)}) — [${estadoInfo.waNote}]\n`;
    });

    mensaje += `\nTotal estimado: ${formatPrice(totalEstimado)}\n`;
    mensaje +=
      "Quedo atento/a para confirmar disponibilidad, detalles naturales o medidas a medida y envío.";

    window.open(
      `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensaje)}`,
      "_blank"
    );
  };

  const handleAddReview = async (e, productId) => {
    e.preventDefault();
    if (!reviewForm.author.trim() || !reviewForm.text.trim()) return;

    const nuevaResena = {
      product_id: productId,
      author: reviewForm.author.trim(),
      rating: reviewForm.rating,
      text: reviewForm.text.trim(),
    };

    const { data, error } = await supabase
      .from("reviews")
      .insert([nuevaResena])
      .select();

    if (error) {
      console.error("Error al guardar reseña:", error);
      alert(`No se pudo guardar la reseña: ${error.message}`);
      return;
    }

    const guardada = data?.[0] || { id: Date.now(), ...nuevaResena };

    setReviews((prev) => ({
      ...prev,
      [productId]: [...(prev[productId] || []), guardada],
    }));
    setReviewForm({ author: "", rating: 5, text: "" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalFiltrosActivos =
    selectedCategories.length +
    selectedStatuses.length +
    (sortOrder !== "default" ? 1 : 0);

  const hayFiltrosActivos = totalFiltrosActivos > 0;

  const modalProduct = selectedArtwork?.product || null;
  const modalImages = getProductImages(modalProduct);
  const modalImgIndex =
    modalImages.length > 0
      ? Math.min(selectedArtwork?.imageIndex || 0, modalImages.length - 1)
      : 0;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F4EC] text-[#23261E] selection:bg-[#2F4538] selection:text-[#F7F4EC]">
      {/* Barra superior */}
      <header className="sticky top-0 z-30 bg-[#F7F4EC]/95 backdrop-blur-md border-b border-[#23261E]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="font-serif text-lg sm:text-2xl tracking-tight text-[#23261E] block truncate">
              Naturaleza Minimalista
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 text-xs shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsAboutOpen(true);
                setTimeout(() => {
                  document
                    .getElementById("sobre-mi-panel")
                    ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }, 60);
              }}
              className="hidden sm:inline uppercase tracking-[0.14em] hover:text-[#2F4538] transition cursor-pointer"
            >
              Sobre mí
            </button>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline uppercase tracking-[0.14em] hover:text-[#2F4538] transition"
            >
              Instagram
            </a>
            <button
              type="button"
              onClick={() => setIsFavOpen(true)}
              className="whitespace-nowrap px-3 py-1.5 rounded-full border border-[#23261E]/20 bg-[#EFEAE0] hover:bg-[#E4DDD0] transition text-xs"
            >
              Guardados ({favorites.length})
            </button>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="whitespace-nowrap px-3.5 py-2 rounded-full bg-[#2F4538] text-[#F7F4EC] font-medium hover:bg-[#23261E] transition"
            >
              Pedido ({totalItemsCarrito})
            </button>
          </div>
        </div>
      </header>

      {/* Portada editorial */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 border-b border-[#23261E]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#2F4538] font-medium">
              Obras únicas · Disponibles, vendidos como referencia o a medida
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.1] text-[#1D2019]">
              Lo que la tierra ofrece, convertido en cuadro.
            </h1>
            <p className="text-sm sm:text-base text-[#555146] max-w-xl leading-relaxed">
              Por amor y respeto por los árboles y la naturaleza, hago una
              metamorfosis de obras únicas a partir de materiales derivados de
              árboles nativos, trabajados a mano.
            </p>

            {/* Botones principales: Ver Cuadros + Sobre mí */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="#obras"
                className="bg-[#23261E] text-[#F7F4EC] px-6 py-3 rounded-full text-xs uppercase tracking-[0.14em] hover:bg-[#2F4538] transition"
              >
                Ver Cuadros
              </a>

              <button
                type="button"
                onClick={() => setIsAboutOpen((prev) => !prev)}
                className={`px-6 py-3 rounded-full text-xs uppercase tracking-[0.14em] border transition cursor-pointer ${
                  isAboutOpen
                    ? "bg-[#2F4538] text-[#F7F4EC] border-[#2F4538]"
                    : "bg-[#FCFBF7] text-[#23261E] border-[#23261E]/25 hover:bg-[#EFEAE0]"
                }`}
              >
                {isAboutOpen ? "Cerrar Sobre mí" : "Sobre mí"}
              </button>

              
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#EFEAE0] border border-[#23261E]/15 rounded-3xl p-5 sm:p-7 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B6659]">
                Materia prima natural
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Cortezas de árbol",
                  "Frutas secas",
                  "Granos",
                  "Semillas",
                  "Hojas",
                  "Cáscaras",
                  "Flores",
                  "Otros elementos naturales",
                ].map((mat) => (
                  <span
                    key={mat}
                    className="text-xs px-3 py-1.5 rounded-full bg-[#F7F4EC] text-[#2F4538] border border-[#2F4538]/15"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Panel desplegable: SOLO existe en pantalla cuando dan clic en "Sobre mí" */}
        {isAboutOpen && (
          <div
            id="sobre-mi-panel"
            className="mt-8 pt-8 border-t border-[#23261E]/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            <div className="lg:col-span-7 bg-[#FCFBF7] border border-[#23261E]/12 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#2F4538] font-medium">
                    Sobre mí · La mirada de la artista
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsAboutOpen(false)}
                    className="text-xs text-[#6B6659] underline hover:text-[#1D2019]"
                  >
                    Cerrar
                  </button>
                </div>
                <blockquote className="font-serif text-base sm:text-lg text-[#1D2019] leading-relaxed space-y-3 italic">
                  <p>
                    “Los olvidados del mundo: los árboles. Pasamos junto a las
                    cosas evidentes, cotidianas, y nos da igual: una hoja seca,
                    una corteza, una semilla, una pepa... a mí no.”
                  </p>
                  <p>
                    “Recolecto, lavo, cepillo suavemente, limpio, dejo secar,
                    organizo, compongo creando una metamorfosis a través
                    de movimientos, ritmos y simetrías para colgar en las
                    paredes algo eterno, delicado, sorprendente y cálido,
                    dejando que quienes vean mis cuadros perciban esa conexión.”
                  </p>
                </blockquote>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#EFEAE0] border border-[#23261E]/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B6659]">
                  Del bosque a tu pared
                </p>
                <h3 className="font-serif text-xl sm:text-2xl text-[#1D2019] leading-snug">
                  Cada espacio pide su propia historia natural.
                </h3>
                <p className="text-xs sm:text-sm text-[#555146] leading-relaxed">
                  Ningún cuadro se repite igual. Puedes elegir una{" "}
                  <strong>pieza única disponible</strong> en el catálogo o
                  escribirnos para <strong>cotizar una obra a medida</strong>{" "}
                  inspirada en tus tonos, materia prima y dimensiones ideales.
                </p>
              </div>

              <a
                href={`https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(
                  "Hola Naturaleza Minimalista, leí sobre el proceso artesanal y me gustaría conversar sobre un cuadro o encargo a medida."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#2F4538] text-[#F7F4EC] text-xs uppercase tracking-[0.14em] hover:bg-[#23261E] transition"
              >
                Cotizar una idea por WhatsApp
              </a>
            </div>
          </div>
        )}
      </section>

      {/* Catálogo con menú lateral izquierdo ocultable y multiselección */}
      <main id="obras" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#23261E]/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B6659]">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "obra" : "obras"}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1D2019]">
              Catálogo
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hayFiltrosActivos && (
              <button
                type="button"
                onClick={limpiarTodosLosFiltros}
                className="px-3.5 py-2 rounded-full text-xs border border-[#23261E]/20 bg-[#FCFBF7] text-[#555146] hover:text-[#1D2019]"
              >
                Limpiar ({totalFiltrosActivos})
              </button>
            )}

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              aria-label="Ordenar por precio"
              className="px-3.5 py-2 rounded-full text-xs border border-[#23261E]/20 bg-[#FCFBF7] text-[#23261E] focus:outline-none focus:border-[#2F4538] cursor-pointer"
            >
              <option value="default">Ordenar: Destacados</option>
              <option value="price_asc">Precio: menor a mayor</option>
              <option value="price_desc">Precio: mayor a menor</option>
            </select>

            <button
              type="button"
              onClick={() => setIsFiltersOpen((prev) => !prev)}
              className="px-4 py-2 rounded-full text-xs font-medium bg-[#23261E] text-[#F7F4EC] hover:bg-[#2F4538] transition"
            >
              {isFiltersOpen ? "Ocultar filtros" : "Mostrar filtros"}
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {isFiltersOpen && (
            <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 bg-[#FCFBF7] border border-[#23261E]/12 rounded-2xl p-5 space-y-6">
              <div className="flex items-center justify-between lg:hidden pb-2 border-b border-[#23261E]/10">
                <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#1D2019]">
                  Filtros múltiples
                </span>
                <button
                  type="button"
                  onClick={() => setIsFiltersOpen(false)}
                  className="text-xs text-[#6B6659] underline"
                >
                  Cerrar
                </button>
              </div>

              {/* Multiselección por estado */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B6659] font-medium">
                    Disponibilidad
                  </p>
                  {selectedStatuses.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedStatuses([])}
                      className="text-[11px] text-[#2F4538] underline"
                    >
                      Todos
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap lg:flex-col gap-1.5">
                  {Object.entries(STATUS_CONFIG).map(([key, cfg]) => {
                    const active = selectedStatuses.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleStatus(key)}
                        className={`text-left px-3.5 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition ${
                          active
                            ? "bg-[#23261E] text-[#F7F4EC] font-medium"
                            : "bg-[#F4F0E6] text-[#23261E] hover:bg-[#EAE4D7]"
                        }`}
                      >
                        <span>{cfg.filterLabel}</span>
                        <span className="text-[11px] opacity-80">
                          {active ? "✓" : "+"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Multiselección por categoría */}
              <div className="space-y-2.5 pt-4 border-t border-[#23261E]/10">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B6659] font-medium">
                    Categoría
                  </p>
                  {selectedCategories.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategories([])}
                      className="text-[11px] text-[#2F4538] underline"
                    >
                      Limpiar
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap lg:flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleCategory("Todos")}
                    className={`text-left px-3.5 py-2 rounded-xl text-xs transition ${
                      selectedCategories.length === 0
                        ? "bg-[#2F4538] text-[#F7F4EC] font-medium"
                        : "bg-[#F4F0E6] text-[#23261E] hover:bg-[#EAE4D7]"
                    }`}
                  >
                    Todos
                  </button>

                  {CATEGORIES.filter((cat) => cat !== "Todos").map((cat) => {
                    const active = selectedCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`text-left px-3.5 py-2 rounded-xl text-xs flex items-center justify-between gap-2 transition ${
                          active
                            ? "bg-[#2F4538] text-[#F7F4EC] font-medium"
                            : "bg-[#F4F0E6] text-[#23261E] hover:bg-[#EAE4D7]"
                        }`}
                      >
                        <span>{cat}</span>
                        <span className="text-[11px] opacity-80">
                          {active ? "✓" : "+"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          )}

          {/* Cuadrícula principal */}
          <div className="flex-1 w-full">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 px-4 bg-[#FCFBF7] rounded-2xl border border-[#23261E]/10">
                <p className="text-sm text-[#555146] mb-3">
                  No hay cuadros que coincidan con los filtros seleccionados.
                </p>
                <button
                  type="button"
                  onClick={limpiarTodosLosFiltros}
                  className="px-4 py-2 rounded-full bg-[#2F4538] text-[#F7F4EC] text-xs"
                >
                  Ver todos los cuadros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const isFav = favorites.includes(product.id);
                  const productReviews = reviews[product.id] || [];
                  const reviewCount = productReviews.length;
                  const avgRating =
                    reviewCount > 0
                      ? (
                          productReviews.reduce(
                            (sum, r) => sum + Number(r.rating || 0),
                            0
                          ) / reviewCount
                        ).toFixed(1)
                      : null;

                  const isOpen = openReviewId === product.id;
                  const statusInfo =
                    STATUS_CONFIG[product.status] || STATUS_CONFIG.disponible;
                  const categoryBadge =
                    CATEGORY_BADGE_CLASSES[product.category] ||
                    "bg-[#EFEAE0] text-[#23261E] border-[#23261E]/15";

                  const productImages = getProductImages(product);
                  const activeIdx = getActiveImgIndex(
                    product.id,
                    productImages.length
                  );
                  const currentSrc = productImages[activeIdx] || "";
                  const isHighlighted = highlightedId === product.id;

                  return (
                    <article
                      key={product.id}
                      id={`producto-${product.id}`}
                      className={`group bg-[#FCFBF7] rounded-2xl p-4 flex flex-col justify-between transition-all border ${
                        isHighlighted
                          ? "ring-4 ring-[#2F4538]/35 border-[#2F4538]"
                          : "border-[#23261E]/12 hover:border-[#2F4538]/40"
                      }`}
                    >
                      <div>
                        <div className="relative aspect-square rounded-xl overflow-hidden bg-[#EFEAE0] mb-4">
                          <img
                            src={currentSrc}
                            alt={
                              productImages.length > 1
                                ? `${product.name} (${activeIdx + 1}/${productImages.length})`
                                : product.name
                            }
                            onClick={() =>
                              setSelectedArtwork({
                                product,
                                imageIndex: activeIdx,
                              })
                            }
                            className="w-full h-full object-cover cursor-zoom-in group-hover:scale-[1.03] transition duration-500"
                          />

                          {/* Controles para múltiples fotos */}
                          {productImages.length > 1 && (
                            <>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  changeProductImage(
                                    product.id,
                                    productImages.length,
                                    -1
                                  );
                                }}
                                aria-label="Foto anterior"
                                className="absolute left-2.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-[#F7F4EC]/90 text-[#23261E] border border-[#23261E]/15 shadow flex items-center justify-center text-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition"
                              >
                                ‹
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  changeProductImage(
                                    product.id,
                                    productImages.length,
                                    1
                                  );
                                }}
                                aria-label="Siguiente foto"
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-[#F7F4EC]/90 text-[#23261E] border border-[#23261E]/15 shadow flex items-center justify-center text-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition"
                              >
                                ›
                              </button>

                              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#1D2019]/55 backdrop-blur-xs px-2.5 py-1 rounded-full">
                                {productImages.map((_, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSpecificProductImage(product.id, idx);
                                    }}
                                    aria-label={`Ver foto ${idx + 1}`}
                                    className={`h-1.5 rounded-full transition-all ${
                                      idx === activeIdx
                                        ? "w-4 bg-[#F7F4EC]"
                                        : "w-1.5 bg-[#F7F4EC]/55"
                                    }`}
                                  />
                                ))}
                              </div>
                            </>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleFavorite(product.id)}
                            aria-label="Guardar en favoritos"
                            className="absolute top-3 right-3 h-9 w-9 rounded-full bg-[#F7F4EC]/95 border border-[#23261E]/15 flex items-center justify-center text-sm shadow-sm"
                          >
                            {isFav ? "♥" : "♡"}
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span
                            className={`text-[11px] font-medium px-2.5 py-1 rounded-full border ${statusInfo.badgeClass}`}
                          >
                            {statusInfo.label}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedArtwork({
                                product,
                                imageIndex: activeIdx,
                              })
                            }
                            className="text-[11px] uppercase tracking-[0.14em] underline underline-offset-4 text-[#6B6659] hover:text-[#23261E]"
                          >
                            Ampliar
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`text-[10px] uppercase tracking-[0.14em] font-medium px-2.5 py-0.5 rounded-full border ${categoryBadge}`}
                          >
                            {product.category}
                          </span>

                          {reviewCount > 0 && (
                            <span
                              className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#EFEAE0] text-[#23261E] border border-[#23261E]/15 shrink-0"
                              title={`${avgRating} de 5 (${reviewCount} reseñas)`}
                            >
                              <span className="text-[#B47B2B]">★</span>
                              <span>{avgRating}</span>
                              <span className="text-[#6B6659]">({reviewCount})</span>
                            </span>
                          )}
                        </div>

                        <h3 className="font-serif text-lg sm:text-xl text-[#1D2019] mb-1.5">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#555146] leading-relaxed mb-4">
                          {product.description}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center justify-between gap-2 pt-3 mb-3 border-t border-[#23261E]/10">
                          <span className="text-base font-semibold text-[#1D2019]">
                            {formatPrice(product.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => agregarAlCarrito(product)}
                            className="whitespace-nowrap px-4 py-2.5 rounded-full bg-[#2F4538] text-[#F7F4EC] text-xs hover:bg-[#23261E] transition"
                          >
                            {statusInfo.cta}
                          </button>
                        </div>

                        {/* Reseñas */}
                        <div className="pt-2 border-t border-[#23261E]/10">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenReviewId(isOpen ? null : product.id)
                            }
                            className="text-xs text-[#555146] hover:text-[#1D2019] w-full text-left py-1"
                          >
                            Reseñas ({reviewCount}) {isOpen ? "−" : "+"}
                          </button>

                          {isOpen && (
                            <div className="mt-2.5 space-y-2.5">
                              {reviewCount === 0 ? (
                                <p className="text-xs text-[#6B6659] italic">
                                  Sé la primera persona en dejar una reseña.
                                </p>
                              ) : (
                                productReviews.map((r) => (
                                  <div
                                    key={r.id}
                                    className="bg-[#F2EFE6] p-2.5 rounded-xl text-xs"
                                  >
                                    <p className="font-medium text-[#1D2019]">
                                      {r.author} · {"★".repeat(r.rating)}
                                    </p>
                                    <p className="text-[#555146] mt-0.5">{r.text}</p>
                                  </div>
                                ))
                              )}

                              <form
                                onSubmit={(e) => handleAddReview(e, product.id)}
                                className="space-y-2 pt-1"
                              >
                                <input
                                  type="text"
                                  placeholder="Tu nombre"
                                  value={reviewForm.author}
                                  onChange={(e) =>
                                    setReviewForm({
                                      ...reviewForm,
                                      author: e.target.value,
                                    })
                                  }
                                  className="w-full text-xs p-2 rounded-lg border border-[#23261E]/15 bg-white"
                                  required
                                />
                                <select
                                  value={reviewForm.rating}
                                  onChange={(e) =>
                                    setReviewForm({
                                      ...reviewForm,
                                      rating: Number(e.target.value),
                                    })
                                  }
                                  className="w-full text-xs p-2 rounded-lg border border-[#23261E]/15 bg-white"
                                >
                                  {[5, 4, 3, 2, 1].map((n) => (
                                    <option key={n} value={n}>
                                      {n} {n === 1 ? "estrella" : "estrellas"}
                                    </option>
                                  ))}
                                </select>
                                <textarea
                                  placeholder="Escribe tu comentario sobre el cuadro..."
                                  value={reviewForm.text}
                                  onChange={(e) =>
                                    setReviewForm({
                                      ...reviewForm,
                                      text: e.target.value,
                                    })
                                  }
                                  className="w-full text-xs p-2 rounded-lg border border-[#23261E]/15 bg-white"
                                  required
                                />
                                <button
                                  type="submit"
                                  className="w-full py-2 rounded-lg bg-[#23261E] text-[#F7F4EC] text-xs"
                                >
                                  Publicar reseña
                                </button>
                              </form>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Visor en grande con soporte para varias fotos */}
      {modalProduct && (
        <div
          onClick={() => setSelectedArtwork(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F7F4EC] w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-[#23261E]/20 p-5 sm:p-7 flex flex-col gap-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#2F4538]">
                  {modalProduct.category} ·{" "}
                  {(
                    STATUS_CONFIG[modalProduct.status] ||
                    STATUS_CONFIG.disponible
                  ).label}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1D2019]">
                  {modalProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArtwork(null)}
                className="text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-[#23261E]/20 bg-[#EFEAE0] hover:bg-[#E4DDD0] transition shrink-0"
              >
                Cerrar
              </button>
            </div>

            <div className="relative w-full min-h-[50vh] sm:min-h-[62vh] rounded-2xl bg-[#EFEAE0] flex items-center justify-center p-3">
              <img
                src={modalImages[modalImgIndex] || ""}
                alt={`${modalProduct.name} - vista ${modalImgIndex + 1}`}
                className="max-h-[66vh] w-full object-contain rounded-xl"
              />

              {modalImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedArtwork((prev) => ({
                        ...prev,
                        imageIndex:
                          (modalImgIndex - 1 + modalImages.length) %
                          modalImages.length,
                      }))
                    }
                    aria-label="Imagen anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#F7F4EC]/95 text-[#23261E] border border-[#23261E]/20 shadow flex items-center justify-center text-base"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedArtwork((prev) => ({
                        ...prev,
                        imageIndex: (modalImgIndex + 1) % modalImages.length,
                      }))
                    }
                    aria-label="Imagen siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#F7F4EC]/95 text-[#23261E] border border-[#23261E]/20 shadow flex items-center justify-center text-base"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {modalImages.length > 1 && (
              <div className="flex items-center justify-center gap-2">
                {modalImages.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() =>
                      setSelectedArtwork((prev) => ({ ...prev, imageIndex: idx }))
                    }
                    className={`h-14 w-14 rounded-xl overflow-hidden border-2 transition ${
                      idx === modalImgIndex
                        ? "border-[#2F4538] scale-105"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Miniatura ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <p className="text-sm text-[#555146]">{modalProduct.description}</p>

            <div className="flex items-center justify-between pt-2 border-t border-[#23261E]/10">
              <span className="text-lg font-semibold text-[#1D2019]">
                {formatPrice(modalProduct.price)}
              </span>
              <button
                type="button"
                onClick={() => {
                  agregarAlCarrito(modalProduct);
                  setSelectedArtwork(null);
                }}
                className="px-6 py-2.5 rounded-full bg-[#2F4538] text-[#F7F4EC] text-xs uppercase tracking-[0.14em] hover:bg-[#23261E] transition"
              >
                {
                  (
                    STATUS_CONFIG[modalProduct.status] ||
                    STATUS_CONFIG.disponible
                  ).cta
                }
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Panel lateral de Favoritos */}
      {isFavOpen && (
        <div
          onClick={() => setIsFavOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#F7F4EC] h-full p-6 flex flex-col justify-between shadow-2xl"
          >
            <div className="overflow-y-auto pr-1">
              <div className="flex items-center justify-between pb-4 border-b border-[#23261E]/15">
                <h3 className="font-serif text-2xl text-[#1D2019]">
                  Guardados ({favoriteProducts.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setIsFavOpen(false)}
                  className="text-xs uppercase tracking-wider px-3 py-1 rounded-full border border-[#23261E]/20"
                >
                  Cerrar
                </button>
              </div>

              {favoriteProducts.length === 0 ? (
                <p className="text-sm text-[#555146] py-12 text-center">
                  Aún no has guardado ningún cuadro con el corazón.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {favoriteProducts.map((item) => {
                    const estadoInfo =
                      STATUS_CONFIG[item.status] || STATUS_CONFIG.disponible;
                    const firstImg = getProductImages(item)[0] || "";
                    return (
                      <div
                        key={item.id}
                        className="bg-[#FCFBF7] border border-[#23261E]/12 rounded-2xl p-3.5 flex gap-3 items-center"
                      >
                        <button
                          type="button"
                          onClick={() => irAProducto(item.id)}
                          className="shrink-0"
                        >
                          <img
                            src={firstImg}
                            alt={item.name}
                            className="w-16 h-16 rounded-xl object-cover"
                          />
                        </button>
                        <div className="flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={() => irAProducto(item.id)}
                            className="font-medium text-sm text-[#1D2019] truncate block text-left hover:underline"
                          >
                            {item.name}
                          </button>
                          <p className="text-[11px] text-[#6B6659]">
                            {estadoInfo.label}
                          </p>
                          <p className="text-xs font-semibold text-[#1D2019] mt-0.5">
                            {formatPrice(item.price)}
                          </p>
                          <div className="flex items-center gap-3 mt-2">
                            <button
                              type="button"
                              onClick={() => {
                                agregarAlCarrito(item);
                                setIsFavOpen(false);
                                setIsCartOpen(true);
                              }}
                              className="text-[11px] font-medium text-[#2F4538] underline"
                            >
                              {estadoInfo.cta}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleFavorite(item.id)}
                              className="text-[11px] text-[#6B6659] hover:text-[#1D2019]"
                            >
                              Quitar
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {favoriteProducts.length > 0 && (
              <div className="pt-4 border-t border-[#23261E]/15">
                <button
                  type="button"
                  onClick={() => {
                    setCarrito((prev) => {
                      let actualizado = [...prev];
                      favoriteProducts.forEach((fav) => {
                        const idx = actualizado.findIndex((c) => c.id === fav.id);
                        if (idx > -1) {
                          actualizado[idx] = {
                            ...actualizado[idx],
                            cantidad: actualizado[idx].cantidad + 1,
                          };
                        } else {
                          actualizado.push({ ...fav, cantidad: 1 });
                        }
                      });
                      return actualizado;
                    });
                    setIsFavOpen(false);
                    setIsCartOpen(true);
                  }}
                  className="w-full py-3.5 rounded-full bg-[#2F4538] text-[#F7F4EC] text-xs uppercase tracking-[0.14em] hover:bg-[#23261E] transition"
                >
                  Pasar todos los guardados al pedido
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Panel lateral del pedido */}
      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#F7F4EC] h-full p-6 flex flex-col justify-between shadow-2xl"
          >
            <div className="overflow-y-auto pr-1">
              <div className="flex items-center justify-between pb-4 border-b border-[#23261E]/15">
                <h3 className="font-serif text-2xl text-[#1D2019]">
                  Tu selección ({totalItemsCarrito})
                </h3>
                <div className="flex items-center gap-2">
                  {carrito.length > 0 && (
                    <button
                      type="button"
                      onClick={vaciarCarrito}
                      className="text-xs text-[#6B6659] underline hover:text-[#1D2019]"
                    >
                      Vaciar
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="text-xs uppercase tracking-wider px-3 py-1 rounded-full border border-[#23261E]/20"
                  >
                    Cerrar
                  </button>
                </div>
              </div>

              {carrito.length === 0 ? (
                <p className="text-sm text-[#555146] py-12 text-center">
                  Aún no has agregado cuadros para consultar o encargar.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {carrito.map((item) => {
                    const estadoInfo =
                      STATUS_CONFIG[item.status] || STATUS_CONFIG.disponible;
                    const firstImg = getProductImages(item)[0] || "";
                    return (
                      <div
                        key={item.id}
                        className="bg-[#FCFBF7] border border-[#23261E]/12 rounded-2xl p-3.5 flex gap-3 items-center"
                      >
                        <button
                          type="button"
                          onClick={() => irAProducto(item.id)}
                          className="shrink-0"
                          title="Ir al cuadro en el catálogo"
                        >
                          <img
                            src={firstImg}
                            alt={item.name}
                            className="w-16 h-16 rounded-xl object-cover hover:opacity-85 transition"
                          />
                        </button>
                        <div className="flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={() => irAProducto(item.id)}
                            className="font-medium text-sm text-[#1D2019] truncate block text-left hover:underline"
                          >
                            {item.name}
                          </button>
                          <p className="text-[11px] text-[#6B6659]">
                            {estadoInfo.label}
                          </p>
                          <p className="text-xs font-semibold text-[#1D2019] mt-0.5">
                            {formatPrice(item.price * item.cantidad)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(item.id, -1)}
                            className="w-8 h-8 rounded-full border border-[#23261E]/20 text-xs"
                          >
                            −
                          </button>
                          <span className="text-xs font-medium w-4 text-center">
                            {item.cantidad}
                          </span>
                          <button
                            type="button"
                            onClick={() => cambiarCantidad(item.id, 1)}
                            className="w-8 h-8 rounded-full border border-[#23261E]/20 text-xs"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {carrito.length > 0 && (
              <div className="pt-4 border-t border-[#23261E]/15 space-y-3">
                <div className="flex justify-between text-sm font-semibold text-[#1D2019]">
                  <span>Total estimado</span>
                  <span>{formatPrice(totalEstimado)}</span>
                </div>
                <button
                  type="button"
                  onClick={enviarPedidoWhatsApp}
                  className="w-full py-3.5 rounded-full bg-[#2F4538] text-[#F7F4EC] text-xs uppercase tracking-[0.14em] hover:bg-[#23261E] transition"
                >
                  Enviar consulta / pedido por WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Botón flotante para volver arriba */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Volver arriba"
          className="fixed bottom-6 left-4 sm:left-6 z-40 h-11 w-11 rounded-full bg-[#FCFBF7] text-[#23261E] border border-[#23261E]/20 shadow-lg hover:bg-[#EFEAE0] transition flex items-center justify-center text-sm font-semibold"
        >
          ↑
        </button>
      )}

      {/* Botón flotante de pedido */}
      {totalItemsCarrito > 0 && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-4 sm:right-6 z-40 bg-[#2F4538] text-[#F7F4EC] px-4 sm:px-5 py-3.5 rounded-full text-xs font-medium shadow-lg hover:bg-[#23261E] transition"
        >
          Pedido ({totalItemsCarrito}) · {formatPrice(totalEstimado)}
        </button>
      )}
    </div>
  );
}