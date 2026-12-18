
/* =====================================
   STYLESYNC - COMPLETE SHOPPING CART
   ===================================== */

const CART_STORAGE_KEY = "stylesyncCart";
const CART_API_URL = "/api";

let cart = [];

// =====================================
// 1. LOAD CART FROM LOCAL STORAGE
// =====================================

try {
    cart = JSON.parse(
        localStorage.getItem(CART_STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(cart)) {
        cart = [];
    }

} catch (error) {
    console.error("Cart loading error:", error);
    cart = [];
}

// =====================================
// 2. SAVE CART
// =====================================

function saveCart() {

    localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart)
    );

    renderCart();
}

// =====================================
// 3. OPEN CHECKOUT FORM
// =====================================

function openCheckoutForm() {

    const section = document.getElementById("checkout-section");

    if (!section) {
        console.error(
            "ERROR: checkout-section not found in HTML!"
        );
        return;
    }

    section.style.display = "block";

    document.getElementById("shopping-cart").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// =====================================
// 4. ADD PRODUCT TO CART
// =====================================

function putInCart(product) {
    if (!product || !product.productId || !product.name ||
        !["Outfit", "Accessory"].includes(product.productType) ||
        !(Number(product.price) > 0)) {
        return false;
    }

    const existing = cart.find(item => item.id === String(product.productId));

    if (existing) {
        existing.quantity = Math.min(existing.quantity + 1, 20);
    } else {
        cart.push({ ...product, id: String(product.productId), price: Number(product.price), quantity: 1 });
    }
    return true;
}

function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// Ek ya bohat saari items cart mein daalein
function addManyToCart(products) {
    const added = products.filter(putInCart).length;

    if (!added) {
        alert("Unable to add to cart.");
        return;
    }

    document.getElementById("shopping-cart").style.display = "";
    document.getElementById("order-confirmation").style.display = "none";
    saveCart();
    openCheckoutForm();
    showToast(added === 1 ? "Added to your cart" : `${added} items added to your cart`);
}

function addToCart(product) {
    addManyToCart([product]);
}

// =====================================
// 5. REMOVE PRODUCT
// =====================================

function removeFromCart(id) {

    cart = cart.filter(
        item => item.id !== id
    );

    saveCart();
}

// =====================================
// 6. CHANGE QUANTITY
// =====================================

function changeQuantity(id, amount) {

    const item = cart.find(
        item => item.id === id
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeFromCart(id);

    } else {

        saveCart();
    }
}

// =====================================
// 7. DISPLAY CART
// =====================================

function renderCart() {

    const container = document.getElementById("cart-items");
    const subtotalElement = document.getElementById("cart-subtotal");
    const deliveryElement = document.getElementById("delivery-fee");
    const totalElement = document.getElementById("cart-total");
    const checkoutButton = document.getElementById("checkout-btn");

    if (
        !container ||
        !subtotalElement ||
        !deliveryElement ||
        !totalElement
    ) {
        return;
    }

    container.innerHTML = "";

    if (cart.length === 0) {

        container.textContent = "Your cart is empty.";

        subtotalElement.textContent = "0";
        deliveryElement.textContent = "0";
        totalElement.textContent = "0";

        if (checkoutButton) {
            checkoutButton.disabled = true;
        }

        return;
    }

    if (checkoutButton) {
        checkoutButton.disabled = false;
    }

    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

        const card = document.createElement("div");
        card.className = "cart-item";

        const make = (tag, className, text) => {
            const el = document.createElement(tag);
            el.className = className;
            if (text !== undefined) el.textContent = text;
            return el;
        };
        const button = (text, label, onClick, className = "") => {
            const el = make("button", className, text);
            el.type = "button";
            el.setAttribute("aria-label", label);
            el.addEventListener("click", onClick);
            return el;
        };

        const image = make("img", "cart-img");
        image.src = item.image;
        image.alt = item.name;

        const info = make("div", "cart-info");
        info.append(
            make("h4", "", item.name),
            make("p", "", [item.category, item.color].filter(Boolean).join(", ")),
            make("p", "", `Rs. ${item.price} each`)
        );

        const qty = make("div", "cart-qty");
        qty.append(
            button("-", `Decrease ${item.name}`, () => changeQuantity(item.id, -1)),
            make("span", "", item.quantity),
            button("+", `Increase ${item.name}`, () => changeQuantity(item.id, 1))
        );

        const end = make("div", "cart-end");
        end.append(
            make("strong", "", `Rs. ${item.price * item.quantity}`),
            button("Remove", `Remove ${item.name}`, () => removeFromCart(item.id), "cart-remove")
        );

        card.append(image, info, qty, end);
        container.appendChild(card);
    });

    const deliveryFee = 200;

    subtotalElement.textContent = subtotal;
    deliveryElement.textContent = deliveryFee;
    totalElement.textContent = subtotal + deliveryFee;
}

// =====================================
// 8. ADD TO CART BUTTON EVENT
// =====================================

document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-add-cart]");

    if (!button) return;

    try {

        const product = JSON.parse(
            decodeURIComponent(button.dataset.cartItem)
        );

        addToCart(product);

    } catch (error) {

        console.error("Add to Cart Error:", error);

        alert("Unable to add this product.");
    }
});

// =====================================
// 9. PROCEED TO CHECKOUT BUTTON
// =====================================

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {

    checkoutButton.addEventListener("click", function() {

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        openCheckoutForm();

    });
}

// =====================================
// 10. SUBMIT CUSTOMER INFORMATION
// =====================================

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        const submitButton = this.querySelector(
            'button[type="submit"]'
        );

        if (!submitButton) return;

        submitButton.disabled = true;
        submitButton.textContent = "Placing Order...";

        const orderData = {

            customer: {

                name: document.getElementById("customer-name").value.trim(),

                phone: document.getElementById("customer-phone").value.trim(),

                email: document.getElementById("customer-email").value.trim(),

                city: document.getElementById("customer-city").value.trim(),

                address: document.getElementById("customer-address").value.trim()
            },

            items: cart.map(item => ({

                productId: item.productId,
                productType: item.productType,
                name: item.name,
                category: item.category,
                color: item.color,
                image: item.image,
                price: item.price,
                quantity: item.quantity

            })),

            paymentMethod: "COD"
        };

        try {

            const response = await fetch(
                `${CART_API_URL}/orders`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(orderData)
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {

                throw new Error(
                    result.message || "Order could not be placed."
                );
            }

            // Clear cart after successful order

            cart = [];

            localStorage.removeItem(CART_STORAGE_KEY);

            renderCart();

            // Hide cart and checkout section

            const shoppingCart = document.getElementById("shopping-cart");
            const checkoutSection = document.getElementById("checkout-section");

            if (shoppingCart) {
                shoppingCart.style.display = "none";
            }

            if (checkoutSection) {
                checkoutSection.style.display = "none";
            }

            // Show order confirmation

            const confirmation = document.getElementById("order-confirmation");

            if (confirmation) {

                confirmation.style.display = "block";

                const orderIdElement = document.getElementById("order-id");

                if (orderIdElement) {
                    orderIdElement.textContent =
                        result.orderId || result.data?._id || "Confirmed";
                }

                confirmation.scrollIntoView({
                    behavior: "smooth"
                });
            }

            this.reset();

            document.getElementById("email-status").textContent = result.emailSent
                ? `A confirmation email has been sent to ${orderData.customer.email}. Check Spam too.`
                : "Your order is saved, but the confirmation email could not be sent.";

        } catch (error) {

            console.error("Order Error:", error);

            alert(error.message || "Unable to place your order.");

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Place Order";
        }

    });
}

// =====================================
// 11. INITIAL CART DISPLAY
// =====================================

renderCart();
