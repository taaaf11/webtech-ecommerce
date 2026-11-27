// This file holds the shared shopping cart functions and the price line. Every page uses it.

// Make the price line of a product. With a deal, the old price is shown crossed out.
function makePriceLine(product) {
    if (product.discount > 0) {
        return `<p class="price">USD ${product.sale_price} <del>USD ${product.price}</del>
            <span class="deal-tag">${product.discount}% off</span></p>`;
    }
    return `<p class="price">USD ${product.price}</p>`;
}

// Read the cart saved in the browser, or return an empty list
function getCart() {
    const savedCart = localStorage.getItem("storeCart");
    if (savedCart === null) {
        return [];
    }
    return JSON.parse(savedCart);
}

// Save the cart in the browser, then update the number in the menu
function saveCart(cart) {
    localStorage.setItem("storeCart", JSON.stringify(cart));
    updateCartCount();
}

// Add a product to the cart, or increase its quantity if it is already there
function addToCart(product, quantity) {
    const cart = getCart();
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id) {
            cart[i].quantity = cart[i].quantity + quantity;
            cart[i].price = product.sale_price;
            found = true;
        }
    }
    if (found === false) {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.sale_price,
            image: product.image,
            quantity: quantity
        });
    }
    saveCart(cart);
}

// Remove one product from the cart
function removeFromCart(productId) {
    const cart = getCart();
    const newCart = [];
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id !== productId) {
            newCart.push(cart[i]);
        }
    }
    saveCart(newCart);
}

// Change how many copies of one product are in the cart
function changeQuantity(productId, quantity) {
    const cart = getCart();
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            cart[i].quantity = quantity;
        }
    }
    saveCart(cart);
}

// Add up the price of everything in the cart
function getCartTotal() {
    const cart = getCart();
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price * cart[i].quantity;
    }
    return total;
}

// Empty the cart
function clearCart() {
    saveCart([]);
}

// Turn the text of a quantity box into a whole number that is at least 1
function readQuantity(text) {
    const quantity = parseInt(text);
    if (isNaN(quantity) || quantity < 1) {
        return 1;
    }
    return quantity;
}

// Show the number of products in the cart next to "Cart" in the menu
function updateCartCount() {
    const cart = getCart();
    let count = 0;
    for (let i = 0; i < cart.length; i++) {
        count = count + cart[i].quantity;
    }
    document.getElementById("cart-count").innerHTML = count;
}

updateCartCount();
