
"use strict";

/* =====================================
   MAHLET WOMEN'S FASHION
   COMPLETE SCRIPT.JS
   TELEGRAM ORDER + CHECKOUT + CONFIRMATION
===================================== */

const telegramUsername = "mahitayer";

/* =====================================
   PRODUCT DATA
===================================== */

const products = [
    {
        id: 1,
        name: "Elegant Floral Dress",
        category: "Dresses",
        price: 3500,
        image: "./images/dress1.webp"
    },
    {
        id: 2,
        name: "Classic Women T-Shirt",
        category: "Tops & Shirts",
        price: 850,
        image: "./images/tshirt.webp"
    },
    {
        id: 3,
        name: "Modern Casual Skirt",
        category: "Skirts",
        price: 2300,
        image: "./images/dressss.webp"
    },
    {
        id: 4,
        name: "Summer Fashion Dress",
        category: "Dresses",
        price: 3500,
        image: "./images/dresss.webp"
    },
    {
        id: 5,
        name: "Classic Black Trousers",
        category: "Trousers",
        price: 2500,
        image: "./images/trousers.webp"
    },
    {
        id: 6,
        name: "Elegant Women Shoes",
        category: "Shoes",
        price: 3700,
        image: "./images/shoess.webp"
    },
    {
        id: 7,
        name: "Stylish Casual Top",
        category: "Tops & Shirts",
        price: 950,
        image: "./images/tshirts.webp"
    },
    {
        id: 8,
        name: "Fashion Flat Shoes",
        category: "Shoes",
        price: 2000,
        image: "./images/shoesss.webp"
    },
    {
        id: 9,
        name: "Elegant Pink Dress",
        category: "Dresses",
        price: 3500,
        image: "./images/pink-dress.webp"
    },
    {
        id: 10,
        name: "Beautiful Party Dress",
        category: "Dresses",
        price: 3000,
        image: "./images/blue dress.webp"
    },
    {
        id: 11,
        name: "Stylish Women Dress",
        category: "Shoes",
        price: 2900,
        image: "./images/blue black dress.webp"
    }
];


/* =====================================
   LOCAL STORAGE
===================================== */

function loadStorage(key, fallback) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : fallback;
    } catch (error) {
        return fallback;
    }
}

let cart = loadStorage("mahletCart", []);
let wishlist = loadStorage("mahletWishlist", []);

let selectedCartItems = new Set();


/* =====================================
   CLEAN CART DATA
===================================== */

cart = cart
    .filter(item =>
        products.some(product => product.id === Number(item.id)) &&
        Number.isFinite(Number(item.quantity)) &&
        Number(item.quantity) >= 1
    )
    .map(item => ({
        id: Number(item.id),
        quantity: Math.min(20, Math.floor(Number(item.quantity))),
        size: item.size || "M",
        color: item.color || "Black"
    }));


/* =====================================
   CLEAN WISHLIST DATA
===================================== */

wishlist = [...new Set(wishlist.map(Number))]
    .filter(id =>
        products.some(product => product.id === id)
    );


/* =====================================
   SAVE DATA
===================================== */

function saveData() {
    localStorage.setItem("mahletCart", JSON.stringify(cart));

    localStorage.setItem(
        "mahletWishlist",
        JSON.stringify(wishlist)
    );
}


/* =====================================
   CART ITEM UNIQUE KEY
===================================== */

function getCartItemKey(item) {
    return `${item.id}_${item.size}_${item.color}`;
}


/* =====================================
   DISPLAY PRODUCTS
===================================== */

function displayProducts(items = products) {
    const grid = document.getElementById("productGrid");

    if (!grid) return;

    if (items.length === 0) {
        grid.innerHTML = `
            <p class="no-products">
                No products found. Try another search.
            </p>
        `;
        return;
    }

    grid.innerHTML = items.map(product => `
        <article class="product-card">

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/500x600/f5dce9/50136b?text=Image+Not+Found';"
                >

                <button
                    class="wishlist-btn ${
                        wishlist.includes(product.id) ? "selected" : ""
                    }"
                    onclick="toggleWishlist(${product.id})"
                    aria-label="Toggle wishlist"
                >
                    ${wishlist.includes(product.id) ? "♥" : "♡"}
                </button>

            </div>

            <div class="product-info">

                <small>${product.category}</small>

                <h3>${product.name}</h3>

                <div class="price">
                    ETB ${product.price.toLocaleString()}
                </div>

                <button
                    class="add-cart"
                    onclick="openProductDetails(${product.id})"
                >
                    View Details
                </button>

            </div>

        </article>
    `).join("");
}


/* =====================================
   PRODUCT DETAILS MODAL
===================================== */

function openProductDetails(id) {
    const product = products.find(
        p => p.id === Number(id)
    );

    if (!product) return;

    let modal = document.getElementById("productDetailsModal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "productDetailsModal";
        modal.className = "product-modal";

        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="product-modal-content">

            <button
                class="modal-close"
                onclick="closeProductDetails()"
                aria-label="Close"
            >
                &times;
            </button>

            <div class="modal-product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.onerror=null;this.src='https://placehold.co/500x600/f5dce9/50136b?text=Image+Not+Found';"
                >
            </div>

            <div class="modal-product-info">

                <small>${product.category}</small>

                <h2>${product.name}</h2>

                <p class="modal-price">
                    ETB ${product.price.toLocaleString()}
                </p>

                <p class="modal-description">
                    Discover this beautiful ${product.name}.
                    A stylish choice from Mahlet Women's Fashion.
                </p>

                <label for="productSize">Choose Size</label>

                <select id="productSize">
                    <option value="S">Small (S)</option>
                    <option value="M" selected>Medium (M)</option>
                    <option value="L">Large (L)</option>
                    <option value="XL">Extra Large (XL)</option>
                </select>

                <label for="productColor">Choose Color</label>

                <select id="productColor">
                    <option value="Black">Black</option>
                    <option value="White">White</option>
                    <option value="Pink">Pink</option>
                    <option value="Blue">Blue</option>
                    <option value="Red">Red</option>
                </select>

                <label for="productQuantity">Quantity</label>

                <input
                    id="productQuantity"
                    type="number"
                    min="1"
                    max="20"
                    value="1"
                >

                <button
                    class="add-cart"
                    onclick="addSelectedProduct(${product.id})"
                >
                    🛒 Add to Cart
                </button>

            </div>

        </div>
    `;

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
}


function closeProductDetails() {
    const modal = document.getElementById("productDetailsModal");

    if (modal) {
        modal.style.display = "none";
    }

    document.body.style.overflow = "";
}


/* =====================================
   ADD SELECTED PRODUCT
===================================== */

function addSelectedProduct(id) {
    const size =
        document.getElementById("productSize")?.value || "M";

    const color =
        document.getElementById("productColor")?.value || "Black";

    const quantityInput =
        document.getElementById("productQuantity");

    const quantity = Math.max(
        1,
        Math.min(20, parseInt(quantityInput?.value, 10) || 1)
    );

    addToCart(id, size, color, quantity);

    closeProductDetails();
}


/* =====================================
   ADD TO CART
===================================== */

function addToCart(id, size = "M", color = "Black", quantity = 1) {
    const product = products.find(
        p => p.id === Number(id)
    );

    if (!product) return;

    const existing = cart.find(item =>
        item.id === product.id &&
        item.size === size &&
        item.color === color
    );

    if (existing) {
        if (existing.quantity + quantity > 20) {
            alert("Maximum quantity for this size and color is 20.");
            return;
        }

        existing.quantity += quantity;

    } else {
        cart.push({
            id: product.id,
            quantity,
            size,
            color
        });
    }

    saveData();

    updateCartCount();

    displayCart();

    alert(product.name + " added to your cart!");
}


/* =====================================
   CART COUNT
===================================== */

function updateCartCount() {
    const element = document.getElementById("cartCount");

    if (!element) return;

    element.textContent = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
}


/* =====================================
   WISHLIST COUNT
===================================== */

function updateWishlistCount() {
    const element = document.getElementById("wishlistCount");

    if (!element) return;

    element.textContent = wishlist.length;
}


/* =====================================
   SELECT INDIVIDUAL CART ITEM
===================================== */

function toggleCartSelection(key, checked) {
    if (checked) {
        selectedCartItems.add(key);
    } else {
        selectedCartItems.delete(key);
    }

    displayCart();
}


/* =====================================
   SELECT ALL CART ITEMS
===================================== */

function selectAllCartItems(checked) {
    if (checked) {
        cart.forEach(item => {
            selectedCartItems.add(getCartItemKey(item));
        });
    } else {
        selectedCartItems.clear();
    }

    displayCart();
}


/* =====================================
   DISPLAY SHOPPING CART
===================================== */

function displayCart() {
    const container = document.getElementById("cartContent");

    if (!container) return;

    if (cart.length === 0) {
        selectedCartItems.clear();

        container.innerHTML = `
            <div class="cart-empty">
                <h3>Your shopping cart is empty 🛒</h3>
                <p>
                    Explore our collection and find your favorite style.
                </p>
            </div>
        `;

        return;
    }

    let total = 0;
    let selectedTotal = 0;

    const allSelected = cart.every(item =>
        selectedCartItems.has(getCartItemKey(item))
    );

    const rows = cart.map((item, index) => {
        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        const key = getCartItemKey(item);
        const subtotal = product.price * item.quantity;

        total += subtotal;

        if (selectedCartItems.has(key)) {
            selectedTotal += subtotal;
        }

        return `
            <tr>
                <td>
                    <input
                        type="checkbox"
                        class="cart-select"
                        ${selectedCartItems.has(key) ? "checked" : ""}
                        onchange="toggleCartSelection('${key}', this.checked)"
                    >
                </td>

                <td>${product.name}</td>
                <td>${item.size}</td>
                <td>${item.color}</td>
                <td>ETB ${product.price.toLocaleString()}</td>

                <td>
                    <input
                        class="quantity-input"
                        type="number"
                        min="1"
                        max="20"
                        value="${item.quantity}"
                        onchange="changeQuantity(${index}, this.value)"
                    >
                </td>

                <td>ETB ${subtotal.toLocaleString()}</td>

                <td>
                    <button
                        class="remove-btn"
                        onclick="removeFromCart(${index})"
                    >
                        Remove
                    </button>
                </td>
            </tr>
        `;
    }).join("");

    container.innerHTML = `
        <div class="cart-table-wrapper">
            <table class="cart-table">
                <thead>
                    <tr>
                        <th>
                            <input
                                type="checkbox"
                                id="selectAllCart"
                                ${allSelected ? "checked" : ""}
                                onchange="selectAllCartItems(this.checked)"
                            >
                            Select
                        </th>
                        <th>Product</th>
                        <th>Size</th>
                        <th>Color</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>${rows}</tbody>
            </table>
        </div>

        <div class="cart-total">
            Cart Total: ETB ${total.toLocaleString()}
        </div>

        <div class="cart-total">
            Selected Total: ETB ${selectedTotal.toLocaleString()}
        </div>

        <form
            class="checkout-form"
            id="checkoutForm"
            onsubmit="submitCheckout(event)"
        >
            <h3>Customer Information</h3>

            <div class="form-group">
                <label for="customerName">Full Name</label>
                <input
                    type="text"
                    id="customerName"
                    placeholder="Enter your full name"
                    maxlength="100"
                    required
                >
            </div>

            <div class="form-group">
                <label for="customerPhone">Phone Number</label>
                <input
                    type="tel"
                    id="customerPhone"
                    placeholder="+251 9XX XXX XXX"
                    maxlength="20"
                    required
                >
            </div>

            <div class="form-group">
                <label for="customerAddress">Delivery Address</label>
                <textarea
                    id="customerAddress"
                    placeholder="Enter your delivery address"
                    maxlength="500"
                    required
                ></textarea>
            </div>

            <button type="submit">
                Continue to Telegram Order
            </button>
        </form>
    `;
}


/* =====================================
   CHANGE CART QUANTITY
===================================== */

function changeQuantity(index, quantity) {
    const item = cart[index];

    if (!item) return;

    const value = parseInt(quantity, 10);

    item.quantity = Number.isNaN(value)
        ? 1
        : Math.max(1, Math.min(value, 20));

    saveData();

    displayCart();

    updateCartCount();
}


/* =====================================
   REMOVE CART ITEM
===================================== */

function removeFromCart(index) {
    if (index < 0 || index >= cart.length) return;

    const item = cart[index];

    selectedCartItems.delete(getCartItemKey(item));

    cart.splice(index, 1);

    saveData();

    displayCart();

    updateCartCount();
}


/* =====================================
   WISHLIST
===================================== */

function toggleWishlist(id) {
    id = Number(id);

    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    saveData();

    displayProducts();

    displayWishlist();

    updateWishlistCount();
}


/* =====================================
   DISPLAY WISHLIST
===================================== */

function displayWishlist() {
    const container = document.getElementById("wishlistContent");

    if (!container) return;

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <h3>Your Wishlist is Empty ♡</h3>
                <p>
                    Add your favorite products to your wishlist!
                </p>
            </div>
        `;

        return;
    }

    container.innerHTML = wishlist.map(id => {
        const product = products.find(p => p.id === id);

        if (!product) return "";

        return `
            <div class="wishlist-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/500x600/f5dce9/50136b?text=Image+Not+Found';"
                >

                <div class="wishlist-info">

                    <small>${product.category}</small>

                    <h3>${product.name}</h3>

                    <p class="price">
                        ETB ${product.price.toLocaleString()}
                    </p>

                    <button
                        class="add-cart"
                        onclick="addWishlistToCart(${product.id})"
                    >
                        🛒 Add to Cart
                    </button>

                    <button
                        class="remove-btn"
                        onclick="toggleWishlist(${product.id})"
                    >
                        ♥ Remove from Wishlist
                    </button>

                </div>
            </div>
        `;
    }).join("");
}


/* =====================================
   ADD WISHLIST PRODUCT TO CART
===================================== */

function addWishlistToCart(id) {
    const product = products.find(
        p => p.id === Number(id)
    );

    if (!product) return;

    addToCart(product.id, "M", "Black", 1);
}


/* =====================================
   CHECKOUT FORM SUBMISSION
===================================== */

function submitCheckout(event) {
    event.preventDefault();

    const selectedItems = cart.filter(item =>
        selectedCartItems.has(getCartItemKey(item))
    );

    if (selectedItems.length === 0) {
        alert("Please select at least one product to order!");
        return;
    }

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const customerAddress =
        document.getElementById("customerAddress").value.trim();

    if (!customerName || !customerPhone || !customerAddress) {
        alert("Please complete all customer information.");
        return;
    }

    orderOnTelegram(
        customerName,
        customerPhone,
        customerAddress
    );
}


/* =====================================
   TELEGRAM ORDER WITH CUSTOMER DETAILS
===================================== */

function orderOnTelegram(customerName, customerPhone, customerAddress) {

    const selectedItems = cart.filter(item =>
        selectedCartItems.has(getCartItemKey(item))
    );

    if (selectedItems.length === 0) {
        alert("Please select at least one product!");
        return;
    }

    let total = 0;

    let message = "Hello Mahlet Women's Fashion! ❤️\n\n";

    message += "NEW CUSTOMER ORDER\n\n";

    message += "CUSTOMER INFORMATION\n";
    message += `Name: ${customerName}\n`;
    message += `Phone: ${customerPhone}\n`;
    message += `Delivery Address: ${customerAddress}\n\n`;

    message += "ORDER DETAILS\n\n";

    selectedItems.forEach((item, index) => {
        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;

        message += `${index + 1}. ${product.name}\n`;
        message += `Size: ${item.size}\n`;
        message += `Color: ${item.color}\n`;
        message += `Quantity: ${item.quantity}\n`;
        message += `Unit Price: ETB ${product.price.toLocaleString()}\n`;
        message += `Subtotal: ETB ${subtotal.toLocaleString()}\n\n`;
    });

    message += "--------------------------\n";
    message += `TOTAL: ETB ${total.toLocaleString()}\n\n`;
    message += "Please confirm my order. Thank you! ❤️";

    const telegramURL =
        "https://t.me/share/url?url=" +
        encodeURIComponent("https://t.me/" + telegramUsername) +
        "&text=" +
        encodeURIComponent(message);

    const telegramWindow = window.open(
        telegramURL,
        "_blank"
    );

    if (!telegramWindow) {
        alert("Please allow pop-ups to open Telegram.");
        return;
    }

    showOrderConfirmation();
}


/* =====================================
   ORDER CONFIRMATION
===================================== */

function showOrderConfirmation() {

    let confirmation = document.getElementById(
        "orderConfirmation"
    );

    if (!confirmation) {
        confirmation = document.createElement("div");
        confirmation.id = "orderConfirmation";
        confirmation.className = "order-confirmation";

        document.body.appendChild(confirmation);
    }

    confirmation.innerHTML = `
        <div class="confirmation-content">

            <div class="confirmation-icon">✓</div>

            <h2>Thank You for Your Order!</h2>

            <p>
                Your order message has been prepared in Telegram.
            </p>

            <p>
                Please send your message in Telegram.
                Your order is not confirmed until our shop
                receives and confirms it.
            </p>

            <button onclick="confirmOrderSent()">
                I Have Sent My Order
            </button>

            <button
                class="confirmation-close"
                onclick="closeOrderConfirmation()"
            >
                Close
            </button>

        </div>
    `;

    confirmation.style.display = "flex";
}


/* =====================================
   CUSTOMER CONFIRMATION ACTION
===================================== */

function confirmOrderSent() {

    alert(
        "Thank you! Please wait for Mahlet Women's Fashion to confirm your order."
    );

    closeOrderConfirmation();
}


/* =====================================
   CLOSE ORDER CONFIRMATION
===================================== */

function closeOrderConfirmation() {
    const confirmation = document.getElementById(
        "orderConfirmation"
    );

    if (confirmation) {
        confirmation.style.display = "none";
    }
}


/* =====================================
   FILTER PRODUCTS
===================================== */

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.filter;

        displayProducts(
            category === "All"
                ? products
                : products.filter(p => p.category === category)
        );
    });

});


/* =====================================
   CATEGORY CLICK
===================================== */

document.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.toggle(
                "active",
                btn.dataset.filter === category
            );
        });

        displayProducts(
            products.filter(p => p.category === category)
        );

    });

});


/* =====================================
   SEARCH PRODUCTS
===================================== */

function searchProducts() {
    const input = document.getElementById("searchInput");

    if (!input) return;

    const query = input.value.toLowerCase().trim();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );

    document.querySelectorAll(".filter-btn").forEach(btn =>
        btn.classList.remove("active")
    );

    document.querySelector('[data-filter="All"]')
        ?.classList.add("active");

    displayProducts(filtered);

    document.getElementById("products")
        ?.scrollIntoView({ behavior: "smooth" });
}


document.getElementById("searchBtn")
    ?.addEventListener("click", searchProducts);


document.getElementById("searchInput")
    ?.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchProducts();
        }
    });


/* =====================================
   MOBILE NAVIGATION
===================================== */

document.getElementById("menuToggle")
    ?.addEventListener("click", () => {
        document.getElementById("navigation")
            ?.classList.toggle("show");
    });


document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navigation")
            ?.classList.remove("show");
    });
});


/* =====================================
   INITIALIZE WEBSITE
===================================== */

saveData();

displayProducts();

displayCart();

displayWishlist();

updateCartCount();

updateWishlistCount();
