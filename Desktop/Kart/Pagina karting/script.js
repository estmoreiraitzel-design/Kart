document.addEventListener("DOMContentLoaded", () => {
  // --- NUESTRA "BASE DE DATOS" DE PRODUCTOS ---
  const allProducts = [
    {
      id: "cas-01",
      name: "Casco Profesional de Carbono",
      description:
        "Casco homologado FIA con alta resistencia a impactos y bajo peso.",
      price: 950000,
      image: "https://www.infinityracing.com.ar/cdn/shop/files/bel_131108-mar23_14.webp?v=1730587422",
      category: "seguridad",
    },
    {
      id: "gua-01",
      name: "Guantes de Competición Pro",
      description:
        "Guantes con agarre de silicona para un control superior del volante.",
      price: 125000,
      image: "https://img-1.kwcdn.com/product/fancy/1f128934-b92e-42d8-947f-28996b9b5ee7.jpg?imageView2/2/w/1300/q/80/format/avif",
      category: "indumentaria",
    },
    {
      id: "neu-01",
      name: "Juego de Neumáticos (Slick)",
      description: "Compuesto blando para máxima adherencia en pista seca.",
      price: 450000,
      image: "https://tkart.it/uploads/2020/01/gomme-big.jpg",
      category: "repuestos",
    },
    {
      id: "vol-01",
      name: "Volante Deportivo Alcántara",
      description:
        "Volante de 320mm con agarre ergonómico y centro de aluminio.",
      price: 280000,
      image: "https://http2.mlstatic.com/D_NQ_NP_886374-MLA54963721395_042023-O.webp",
      category: "accesorios",
    },
     {
      id: "vol-02",
      name: "Volante Aim",
      description:
        "Volante de 320mm con agarre ergonómico y centro de aluminio.",
      price: 280000,
      image: "https://dcdn-us.mitiendanube.com/stores/987/663/products/volante-rojo-m51-63028d34e942ad435f15580258662980-640-0.jpg",
      category: "accesorios",
    },
    {
      id: "buz-01",
      name: "Buzo Antiflama Nivel 2",
      description: "Buzo de competición con certificación CIK-FIA Nivel 2.",
      price: 780000,
      image: "https://http2.mlstatic.com/D_NQ_NP_2X_884636-MLA89901855897_082025-F.webp",
      category: "indumentaria",
    },
    {
      id: "fre-01",
      name: "Kit de Frenos Ventilados",
      description:
        "Discos y pastillas de alto rendimiento para una frenada potente y constante.",
      price: 650000,
      image: "https://www.inorizaracing.com.ar/cdn/shop/files/WhatsAppImage2023-08-16at11.00.21AM.jpg?v=1692194462",
      category: "repuestos",
    },
    {
      id: "bot-01",
      name: "Botas de Karting",
      description:
        "Botas livianas con suela de alta sensibilidad para un control preciso.",
      price: 210000,
      image: "https://www.inorizaracing.com.ar/cdn/shop/files/2712123-312-fr_tech-1-kx-v2-shoes-web_752x752_ce4ec136-7993-49ef-9a94-be1c24afc97c-Photoroom.png?v=1737144339",
      category: "indumentaria",
    },
    {
      id: "seg-01",
      name: "Protector de Costillas",
      description:
        "Protector ergonómico de fibra de vidrio para máxima seguridad.",
      price: 350000,
      image: "https://www.us.ompracing.com/wp-content/uploads/sites/6/2024/03/l_ks_body_yellow_1_1-600x600.jpg",
      category: "seguridad",
    },
  ];

  // --- SELECTORES DEL DOM ---
  const productGrid = document.querySelector(".product-grid");
  const filterButtonsContainer = document.querySelector(".filter-buttons");
  const cartIcon = document.querySelector(".cart-icon");
  const cartCountElement = document.getElementById("cart-count");
  const cartModal = document.getElementById("cart-modal");
  const closeButton = document.querySelector(".close-button");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotalElement = document.getElementById("cart-total");
  const checkoutButton = document.getElementById("checkout-button");

  // --- ESTADO DEL CARRITO ---
  let cart = JSON.parse(localStorage.getItem("kartArgentinoCart")) || [];

  // --- RENDERIZADO DE PRODUCTOS ---
  /**
   * Dibuja los productos en el DOM a partir de un array de productos.
   * @param {Array} products - El array de productos a mostrar.
   */
  const renderProducts = (products) => {
    productGrid.innerHTML = ""; // Limpia el grid antes de dibujar
    if (products.length === 0) {
      productGrid.innerHTML =
        '<p class="no-products">No se encontraron productos en esta categoría.</p>';
      return;
    }

    products.forEach((product) => {
      const productCard = document.createElement("div");
      productCard.className = "product-card";
      // Añadimos data-attributes para acceder fácilmente a la info del producto
      productCard.dataset.id = product.id;
      productCard.dataset.name = product.name;
      productCard.dataset.price = product.price;

    productCard.innerHTML = `
  <div class="product-image-container">
    <img src="${product.image}" alt="${product.name}">
     </div>
  <h3>${product.name}</h3>
  <p class="description">${product.description}</p>
  <p class="price">$${product.price.toLocaleString("es-AR")}</p>
  <button class="add-to-cart">Agregar al Carrito</button>
`;

      productGrid.appendChild(productCard);
    });
  };
  /* <button class="view-detail" title="Ver más">
      <i class="fas fa-eye"></i>
    </button>
    <button class="favorite-btn" data-id="${product.id}" title="Agregar a favoritos">
      <i class="far fa-heart"></i>
    </button>
*/ 
   
    const searchInput = document.querySelector("#search-input"); // Debes tener <input id="search-input">
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase();
      const filtered = allProducts.filter((p) =>
        p.name.toLowerCase().includes(term)
      );
      renderProducts(filtered);
    });
  }


  // --- LÓGICA DE FILTRADO ---
  filterButtonsContainer.addEventListener("click", (event) => {
    const target = event.target;
    if (target.tagName !== "BUTTON") return;

    // Marcar el botón activo
    document
      .querySelectorAll(".filter-btn")
      .forEach((btn) => btn.classList.remove("active"));
    target.classList.add("active");

    const category = target.dataset.category;

    if (category === "todos") {
      renderProducts(allProducts);
    } else {
      const filteredProducts = allProducts.filter(
        (product) => product.category === category
      );
      renderProducts(filteredProducts);
    }
  });

  // --- LÓGICA DEL CARRITO (Funciones existentes mejoradas y refactorizadas) ---
  // (El resto de las funciones del carrito que ya tenías van aquí)
  // He copiado y pegado las funciones de la respuesta anterior para que tengas todo en un solo lugar.

  const saveCartToLocalStorage = () => {
    localStorage.setItem("kartArgentinoCart", JSON.stringify(cart));
  };

  const showNotification = (message) => {
    const container = document.getElementById("notification-container");
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = message;
    container.appendChild(notification);
    setTimeout(() => notification.classList.add("show"), 10);
    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => container.removeChild(notification), 500);
    }, 3000);
  };

  const addToCart = (product) => {
    const existingProductIndex = cart.findIndex(
      (item) => item.id === product.id
    );
    if (existingProductIndex > -1) {
      cart[existingProductIndex].quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    showNotification(`${product.name} ha sido agregado al carrito.`);
    updateCart();
  };

  const updateQuantity = (productId, change) => {
    const productIndex = cart.findIndex((item) => item.id === productId);
    if (productIndex > -1) {
      cart[productIndex].quantity += change;
      if (cart[productIndex].quantity <= 0) cart.splice(productIndex, 1);
    }
    updateCart();
  };

  const removeFromCart = (productId) => {
    cart = cart.filter((item) => item.id !== productId);
    updateCart();
  };

  const updateCart = () => {
    renderCartItems();
    renderCartTotal();
    updateCartIconCount();
    saveCartToLocalStorage();
  };

  const updateCartIconCount = () => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
  };

  const renderCartItems = () => {
    cartItemsContainer.innerHTML = "";
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Tu carrito está vacío.</p>";
      return;
    }
    cart.forEach((item) => {
      const itemElement = document.createElement("div");
      itemElement.classList.add("cart-item");
      itemElement.innerHTML = `
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toLocaleString(
                      "es-AR"
                    )}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-change" data-id="${
                      item.id
                    }" data-change="-1">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-change" data-id="${
                      item.id
                    }" data-change="1">+</button>
                </div>
                <button class="remove-item" data-id="${
                  item.id
                }"><i class="fas fa-trash-alt"></i></button>
            `;
      cartItemsContainer.appendChild(itemElement);
    });
  };

  const renderCartTotal = () => {
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    cartTotalElement.textContent = `$${total.toLocaleString("es-AR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // --- 🏁 DETALLE DE PRODUCTO ---
const detailModal = document.getElementById("detail-modal");
const detailImage = document.getElementById("detail-image");
const detailTitle = document.getElementById("detail-title");
const detailDesc = document.getElementById("detail-desc");
const detailPrice = document.getElementById("detail-price");
const detailAdd = document.getElementById("detail-add");
const detailClose = document.querySelector(".detail-close");

let selectedProduct = null;

// Abrir detalle al hacer clic en "ver más"
productGrid.addEventListener("click", (e) => {
  if (e.target.closest(".view-detail")) {
    const card = e.target.closest(".product-card");
    const id = card.dataset.id;
    const product = allProducts.find(p => p.id === id);
    if (product) {
      selectedProduct = product;
      detailImage.src = product.image;
      detailTitle.textContent = product.name;
      detailDesc.textContent = product.description;
      detailPrice.textContent = `$${product.price.toLocaleString("es-AR")}`;
      detailModal.style.display = "flex";
    }
  }
});

detailAdd.addEventListener("click", () => {
  if (selectedProduct) addToCart(selectedProduct);
  detailModal.style.display = "none";
});

detailClose.addEventListener("click", () => {
  detailModal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === detailModal) detailModal.style.display = "none";
});


  // --- EVENT LISTENERS (Delegación de eventos para productos dinámicos) ---

  // Escucha clics en el contenedor de productos para los botones "Agregar al carrito"
  productGrid.addEventListener("click", (event) => {
    if (event.target.classList.contains("add-to-cart")) {
      const card = event.target.closest(".product-card");
      const product = {
        id: card.dataset.id,
        name: card.dataset.name,
        price: parseFloat(card.dataset.price),
      };
      addToCart(product);
    }
  });

  cartIcon.addEventListener("click", () => (cartModal.style.display = "block"));
  closeButton.addEventListener(
    "click",
    () => (cartModal.style.display = "none")
  );
  window.addEventListener("click", (event) => {
    if (event.target == cartModal) cartModal.style.display = "none";
  });

  cartItemsContainer.addEventListener("click", (event) => {
    const target = event.target;
    if (target.classList.contains("quantity-change")) {
      updateQuantity(target.dataset.id, parseInt(target.dataset.change, 10));
    }
    if (target.closest(".remove-item")) {
      removeFromCart(target.closest(".remove-item").dataset.id);
    }
  });

  checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
      showNotification("Tu carrito está vacío.");
      return;
    }
    alert("¡Gracias por tu compra! ");
    cart = [];
    updateCart();
    cartModal.style.display = "none";
  });

  // --- INICIALIZACIÓN ---
  renderProducts(allProducts); // Dibuja todos los productos al cargar la página
  updateCart(); // Actualiza el icono del carrito con datos de localStorage
});



