
/* =====================================
   PIXELPOND - ONLINE FISH SHOP
   CORRECTED JAVASCRIPT
===================================== */


/* =====================================
   PRODUCT DATA
===================================== */

/**
 * @typedef {Object} Product
 * @property {string} name
 * @property {number} price
 * @property {string} description
 * @property {string} image
 */

/**
 * @typedef {Object} CartItem
 * @property {string} name
 * @property {number} price
 * @property {number} quantity
 */

/** @type {Product[]} */
const fishProducts = [
    {
        name: "Goldfish",
        price: 100,
        description: "Beautiful orange freshwater aquarium fish.",
        image: "Goldfish.jpg"
    },
    {
        name: "Betta Fish",
        price: 250,
        description: "Colorful freshwater fish with beautiful fins.",
        image: "Betta.jpg"
    },
    {
        name: "Guppy Fish",
        price: 50,
        description: "Small, colorful, and active freshwater fish.",
        image: "Guppy.jpg"
    },
    {
        name: "Clownfish",
        price: 450,
        description: "Bright orange fish with distinctive white stripes.",
        image: "clownfish.jpg"
    },
    {
        name: "Koi Fish",
        price: 300,
        description: "Beautiful ornamental fish with unique patterns.",
        image: "koi.jpg"
    },
    {
        name: "Angelfish",
        price: 150,
        description: "Elegant freshwater fish with graceful fins.",
        image: "Angel.jpg"
    },
    {
        name: "Zebra Danio",
        price: 25,
        description: "Active freshwater fish with striped patterns.",
        image: "Zebradanio.jpg"
    },
    {
        name: "Corydoras",
        price: 100,
        description: "Peaceful bottom-dwelling aquarium fish.",
        image: "Corydoras.jpg"
    },
    {
        name: "Discus Fish",
        price: 800,
        description: "Colorful freshwater fish with a round body.",
        image: "Discus.jpg"
    },
    {
        name: "Flowerhorn",
        price: 600,
        description: "Distinctive ornamental fish with vivid colors.",
        image: "Flowerhorn.jpg"
    },
    {
        name: "Oscar Fish",
        price: 350,
        description: "Large freshwater fish with attractive markings.",
        image: "Oscar.jpg"
    },
    {
        name: "German Blue Ram",
        price: 250,
        description: "Small colorful freshwater aquarium fish.",
        image: "GermanBlueRam.jpg"
    }
];


/** @type {Product[]} */
const materialProducts = [
    {
        name: "Aquarium Filter",
        price: 350,
        description: "Helps keep aquarium water clean.",
        image: "aquariumfilter.jpg"
    },
    {
        name: "Fish Food",
        price: 100,
        description: "Nutritious food for aquarium fish.",
        image: "fishfood.jpg"
    },
    {
        name: "Air Pump",
        price: 300,
        description: "Provides air circulation for your aquarium.",
        image: "airPump.jpg"
    },
    {
        name: "Aquarium Heater",
        price: 450,
        description: "Helps maintain a suitable aquarium temperature.",
        image: "Heater.jpg"
    },
    {
        name: "Aquarium Gravel",
        price: 100,
        description: "Decorative gravel for aquarium floors.",
        image: "aquariumgrave.jpg"
    },
    {
        name: "Fish Tank",
        price: 750,
        description: "A home for your beautiful aquarium fish.",
        image: "aquariumtank.png"
    }
];


/* =====================================
   LOCAL STORAGE HELPERS
===================================== */

function loadStorage(key, fallback) {
    try {
        const stored = localStorage.getItem(key);

        return stored ? JSON.parse(stored) : fallback;

    } catch (error) {
        console.error("Storage loading error:", error);
        return fallback;
    }
}


/** @type {CartItem[]} */
let cart = loadStorage("pixelPondCart", []);

if (!Array.isArray(cart)) {
    cart = [];
}

let customerOrders = loadStorage("pixelPondOrders", []);

if (!Array.isArray(customerOrders)) {
    customerOrders = [];
}


function saveCart() {
    localStorage.setItem("pixelPondCart", JSON.stringify(cart));
}


function saveOrders() {
    localStorage.setItem(
        "pixelPondOrders",
        JSON.stringify(customerOrders)
    );
}


/* =====================================
   PRICE FORMAT
===================================== */

/**
 * @param {number} price
 * @returns {string}
 */
function formatPrice(price) {
    return "₱" + Number(price).toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}


/* =====================================
   DISPLAY PRODUCTS
===================================== */

/**
 * @param {Product[]} products
 * @param {string} gridId
 */
function displayProducts(products, gridId) {

    const grid = document.getElementById(gridId);

    if (!grid) return;

    grid.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        image.addEventListener("error", function () {
            this.src = "https://placehold.co/300x220?text=Image+Not+Found";
        });

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("h4");
        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "add-cart-btn";
        button.textContent = "Add to Cart";

        button.addEventListener("click", function () {
            addToCart(product.name, product.price);
        });

        card.append(image, name, description, price, button);
        grid.appendChild(card);
    });
}


/* =====================================
   SEARCH PRODUCTS
===================================== */

/**
 * @param {string} inputId
 * @param {string} gridId
 */
function searchProducts(inputId, gridId) {

    const input = document.getElementById(inputId);

    if (!input) return;

    const searchValue = input.value.toLowerCase().trim();

    /** @type {Product[]} */
    let products = [];

    let emptyId = "";

    if (gridId === "fish-grid") {
        products = fishProducts;
        emptyId = "fish-empty";

    } else if (gridId === "materials-grid") {
        products = materialProducts;
        emptyId = "material-empty";

    } else {
        return;
    }

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue) ||
        product.description.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts, gridId);

    const emptyMessage = document.getElementById(emptyId);

    if (emptyMessage) {
        emptyMessage.hidden = filteredProducts.length !== 0;
    }
}


/* =====================================
   PAGE NAVIGATION
===================================== */

/**
 * @param {string} pageId
 * @param {HTMLElement|null} clickedButton
 */
function showPage(pageId, clickedButton = null) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) {
        console.warn("Page not found:", pageId);
        return;
    }

    selectedPage.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.remove("active");
    });

    if (clickedButton) {
        clickedButton.classList.add("active");

    } else {
        const matchingButton = Array.from(
            document.querySelectorAll(".nav-btn")
        ).find(button =>
            button.getAttribute("onclick")?.includes(`'${pageId}'`)
        );

        if (matchingButton) {
            matchingButton.classList.add("active");
        }
    }

    if (pageId === "profile") {
        loadProfile();
    }

    if (pageId === "orders") {
        showCustomerOrders();
    }

    if (pageId === "admin-orders") {
        showAdminOrders();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================
   SHOPPING CART
===================================== */

/**
 * @param {string} name
 * @param {number} price
 */
function addToCart(name, price) {

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;

    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    alert(name + " has been added to your cart!");
}


/* =====================================
   UPDATE CART
===================================== */

function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const cartCount = document.getElementById("cart-count");

    let total = 0;
    let quantityTotal = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        quantityTotal += item.quantity;
    });

    if (cartCount) {
        cartCount.textContent = String(quantityTotal);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "Your cart is empty.";
        cartItems.appendChild(emptyMessage);

        return;
    }

    cart.forEach((item, index) => {

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(item.price) +
            " × " + item.quantity;

        details.append(name, price);

        const controls = document.createElement("div");
        controls.className = "cart-controls";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = String(item.quantity);

        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => {
            removeItem(index);
        });

        controls.append(decrease, quantity, increase, remove);
        row.append(details, controls);

        cartItems.appendChild(row);
    });
}


/* =====================================
   CHANGE ITEM QUANTITY
===================================== */

/**
 * @param {number} index
 * @param {number} amount
 */
function changeQuantity(index, amount) {

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCart();
}


/* =====================================
   REMOVE CART ITEM
===================================== */

/**
 * @param {number} index
 */
function removeItem(index) {

    if (index < 0 || index >= cart.length) return;

    cart.splice(index, 1);

    saveCart();
    updateCart();
}


/* =====================================
   CLEAR CART
===================================== */

function clearCart() {

    if (cart.length === 0) {
        alert("Your cart is already empty.");
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to clear your cart?"
    );

    if (!confirmed) return;

    cart = [];

    saveCart();
    updateCart();
}


/* =====================================
   SHOW AND CLOSE CART
===================================== */

function showCart() {

    const modal = document.getElementById("cart-modal");

    if (modal) {
        modal.classList.add("active");
        modal.style.display = "flex";
    }

    updateCart();
}


function closeCart() {

    const modal = document.getElementById("cart-modal");

    if (modal) {
        modal.classList.remove("active");
        modal.style.display = "none";
    }
}


/* =====================================
   PROFILE
===================================== */

function saveProfile() {

    const name = document.getElementById("profile-name");
    const email = document.getElementById("profile-email");
    const phone = document.getElementById("profile-phone");
    const address = document.getElementById("profile-address");

    if (!name || !email || !phone || !address) return;

    const profile = {
        name: name.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        address: address.value.trim()
    };

    localStorage.setItem(
        "pixelPondProfile",
        JSON.stringify(profile)
    );

    alert("Your profile has been saved successfully!");
}


function loadProfile() {

    const savedProfile = loadStorage("pixelPondProfile", {});

    const name = document.getElementById("profile-name");
    const email = document.getElementById("profile-email");
    const phone = document.getElementById("profile-phone");
    const address = document.getElementById("profile-address");

    if (name) name.value = savedProfile.name || "";
    if (email) email.value = savedProfile.email || "";
    if (phone) phone.value = savedProfile.phone || "";
    if (address) address.value = savedProfile.address || "";

    const savedPhoto = localStorage.getItem("pixelPondProfilePhoto");
    const preview = document.getElementById("profilePreview");

    if (savedPhoto && preview) {
        preview.src = savedPhoto;
    }
}


/* =====================================
   PROFILE PHOTO PREVIEW
===================================== */

/**
 * @param {Event} event
 */
function previewProfilePhoto(event) {

    const input = /** @type {HTMLInputElement} */ (
        event.currentTarget
    );

    const file = input.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        input.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {

        if (typeof reader.result !== "string") return;

        const preview = document.getElementById("profilePreview");

        if (preview) {
            preview.src = reader.result;
        }

        try {
            localStorage.setItem(
                "pixelPondProfilePhoto",
                reader.result
            );

        } catch (error) {
            alert(
                "This image is too large to save. Please choose a smaller image."
            );
        }
    };

    reader.readAsDataURL(file);
}

const profilePhotoInput = document.getElementById("profilePhoto");
const fileName = document.getElementById("fileName");

profilePhotoInput.addEventListener("change", function () {
    if (this.files.length > 0) {
        fileName.textContent = this.files[0].name;
    } else {
        fileName.textContent = "No photo selected";
    }
});
/* =====================================
   REMOVE PROFILE PHOTO
===================================== */

function removeProfilePhoto() {

    localStorage.removeItem("pixelPondProfilePhoto");

    const preview = document.getElementById("profilePreview");
    const photoInput = document.getElementById("profilePhoto");

    if (preview) {
        preview.src = "https://placehold.co/150x150?text=Profile";
    }

    if (photoInput) {
        photoInput.value = "";
    }
}


/* =====================================
   CONTACT FORM
===================================== */

/**
 * @param {Event} event
 */
function sendContactMessage(event) {

    event.preventDefault();

    const nameInput = document.getElementById("contact-name");

    const name = nameInput
        ? nameInput.value.trim()
        : "";

    alert(
        "Thank you, " + name + "!\n\n" +
        "Your message has been recorded in this demo form."
    );

    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.reset();
    }
}


/* =====================================
   CHECKOUT
===================================== */

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }

    const modal = document.getElementById("checkout-modal");

    if (!modal) {
        alert("Checkout form could not be found.");
        return;
    }

    const profile = loadStorage("pixelPondProfile", {});

    const deliveryName = document.getElementById("delivery-name");
    const deliveryEmail = document.getElementById("delivery-email");
    const deliveryPhone = document.getElementById("delivery-phone");
    const deliveryAddress = document.getElementById("delivery-address");
    const checkoutTotal = document.getElementById("checkout-total");

    if (deliveryName) deliveryName.value = profile.name || "";
    if (deliveryEmail) deliveryEmail.value = profile.email || "";
    if (deliveryPhone) deliveryPhone.value = profile.phone || "";
    if (deliveryAddress) deliveryAddress.value = profile.address || "";

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (checkoutTotal) {
        checkoutTotal.textContent = formatPrice(total);
    }

    closeCart();

    modal.classList.add("active");
    modal.style.display = "flex";
}


function closeCheckout() {

    const modal = document.getElementById("checkout-modal");

    if (modal) {
        modal.classList.remove("active");
        modal.style.display = "none";
    }
}


/* =====================================
   PLACE ORDER
===================================== */

/**
 * @param {Event} event
 */
function placeOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    const name = document.getElementById("delivery-name");
    const phone = document.getElementById("delivery-phone");
    const email = document.getElementById("delivery-email");
    const address = document.getElementById("delivery-address");
    const payment = document.getElementById("payment-method");

    if (!name || !phone || !email || !address || !payment) return;

    const customerName = name.value.trim();
    const customerPhone = phone.value.trim();
    const customerEmail = email.value.trim();
    const customerAddress = address.value.trim();
    const paymentMethod = payment.value;

    if (
        !customerName ||
        !customerPhone ||
        !customerEmail ||
        !customerAddress ||
        !paymentMethod
    ) {
        alert("Please complete all delivery and payment details.");
        return;
    }

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const order = {
        id: "PP-" + Date.now(),
        date: new Date().toLocaleString(),
        customerName: customerName,
        customerPhone: customerPhone,
        customerEmail: customerEmail,
        customerAddress: customerAddress,
        paymentMethod: paymentMethod,
        items: cart.map(item => ({ ...item })),
        subtotal: subtotal,
        status: "Pending",
        paymentStatus: "Pending"
    };

    customerOrders.push(order);

    saveOrders();

    cart = [];
    saveCart();
    updateCart();

    const checkoutForm = document.getElementById("checkout-form");

    if (checkoutForm) {
        checkoutForm.reset();
    }

    closeCheckout();

    alert(
        "Your order has been placed successfully!\n\n" +
        "Order ID: " + order.id
    );

    showCustomerOrders();
    showPage("orders");
}


/* =====================================
   CUSTOMER ORDERS
===================================== */

function showCustomerOrders() {

    const container = document.getElementById("customer-orders");

    if (!container) return;

    container.innerHTML = "";

    if (customerOrders.length === 0) {

        const message = document.createElement("p");
        message.textContent = "You have no orders yet.";

        container.appendChild(message);
        return;
    }

    customerOrders.forEach(order => {

        const card = document.createElement("div");
        card.className = "order-card";

        const heading = document.createElement("h3");
        heading.textContent = "Order " + order.id;

        const date = document.createElement("p");
        date.textContent = "Date: " + order.date;

        const status = document.createElement("p");
        status.textContent = "Status: " + order.status;

        const payment = document.createElement("p");
        payment.textContent = "Payment: " + order.paymentMethod;

        const total = document.createElement("p");
        total.textContent = "Total: " + formatPrice(order.subtotal);

        const itemsHeading = document.createElement("strong");
        itemsHeading.textContent = "Items:";

        const itemsList = document.createElement("ul");

        order.items.forEach(item => {
            const listItem = document.createElement("li");

            listItem.textContent =
                item.name + " × " + item.quantity;

            itemsList.appendChild(listItem);
        });

        card.append(
            heading,
            date,
            status,
            payment,
            total,
            itemsHeading,
            itemsList
        );

        container.appendChild(card);
    });
}


/* =====================================
   ADMIN ORDERS
===================================== */

function showAdminOrders() {

    const container = document.getElementById("admin-order-list");

    if (!container) return;

    container.innerHTML = "";

    if (customerOrders.length === 0) {

        const message = document.createElement("p");
        message.textContent = "No orders have been placed yet.";

        container.appendChild(message);
        return;
    }

    customerOrders.forEach(order => {

        const card = document.createElement("div");
        card.className = "order-card";

        const heading = document.createElement("h3");
        heading.textContent = "Order " + order.id;

        const customer = document.createElement("p");
        customer.textContent = "Customer: " + order.customerName;

        const phone = document.createElement("p");
        phone.textContent = "Phone: " + order.customerPhone;

        const address = document.createElement("p");
        address.textContent = "Delivery Address: " + order.customerAddress;

        const total = document.createElement("p");
        total.textContent = "Total: " + formatPrice(order.subtotal);

        const status = document.createElement("p");
        status.textContent = "Current Status: " + order.status;

        const select = document.createElement("select");

        [
            "Pending",
            "Confirmed",
            "Out for Delivery",
            "Delivered",
            "Cancelled"
        ].forEach(statusOption => {

            const option = document.createElement("option");
            option.value = statusOption;
            option.textContent = statusOption;

            if (order.status === statusOption) {
                option.selected = true;
            }

            select.appendChild(option);
        });

        select.addEventListener("change", function () {
            updateOrderStatus(order.id, select.value);
        });

        card.append(
            heading,
            customer,
            phone,
            address,
            total,
            status,
            select
        );

        container.appendChild(card);
    });
}


/* =====================================
   UPDATE ORDER STATUS
===================================== */
/**
 * @param {string} orderId
 * @param {string} newStatus
 */
function updateOrderStatus(orderId, newStatus) {

    const order = customerOrders.find(item => item.id === orderId);

    if (!order) return;

    order.status = newStatus;

    saveOrders();

    showAdminOrders();
    showCustomerOrders();

    alert("Order status updated to " + newStatus + ".");
}



/* =====================================
   INITIALIZE PIXELPOND
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // DISPLAY PRODUCTS
    displayProducts(fishProducts, "fish-grid");
    displayProducts(materialProducts, "materials-grid");

    // UPDATE CART
    updateCart();

    // LOAD PROFILE
    loadProfile();

    // PROFILE FORM
    const profileForm = document.getElementById("profile-form");

    if (profileForm) {
        profileForm.addEventListener("submit", function (event) {
            event.preventDefault();
            saveProfile();
        });
    }

    // CONTACT FORM
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", sendContactMessage);
    }

    // PROFILE PHOTO
    const photoInput = document.getElementById("profilePhoto");

    if (photoInput) {
        photoInput.addEventListener("change", previewProfilePhoto);
    }

    // CHECKOUT FORM
    const checkoutForm = document.getElementById("checkout-form");

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", placeOrder);
    }

    // DISPLAY ORDERS
    showCustomerOrders();
    showAdminOrders();
});


/* =====================================
   MAKE FUNCTIONS AVAILABLE TO HTML
===================================== */

Object.assign(window, {
    showPage,
    searchProducts,
    addToCart,
    updateCart,
    changeQuantity,
    removeItem,
    clearCart,
    showCart,
    closeCart,
    checkout,
    closeCheckout,
    placeOrder,
    saveProfile,
    loadProfile,
    previewProfilePhoto,
    removeProfilePhoto,
    sendContactMessage,
    showCustomerOrders,
    showAdminOrders,
    updateOrderStatus
});
