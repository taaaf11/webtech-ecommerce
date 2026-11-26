// This file holds the shared shopping cart functions. Every page uses it.

// Read the cart saved in the browser, or return an empty list
function getCart() {
    const savedCart = localStorage.getItem("cart");
    if (savedCart === null) {
        return [];
    }
    return JSON.parse(savedCart);
}

// Save the cart in the browser, then update the number in the menu
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// Add a book to the cart, or increase its quantity if it is already there
function addToCart(book, quantity) {
    const cart = getCart();
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === book.id) {
            cart[i].quantity = cart[i].quantity + quantity;
            found = true;
        }
    }
    if (found === false) {
        cart.push({
            id: book.id,
            title: book.title,
            price: book.price,
            image: book.image,
            quantity: quantity
        });
    }
    saveCart(cart);
}

// Remove one book from the cart
function removeFromCart(bookId) {
    const cart = getCart();
    const newCart = [];
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id !== bookId) {
            newCart.push(cart[i]);
        }
    }
    saveCart(newCart);
}

// Change how many copies of one book are in the cart
function changeQuantity(bookId, quantity) {
    const cart = getCart();
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === bookId) {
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

// Show the number of books in the cart next to "Cart" in the menu
function updateCartCount() {
    const cart = getCart();
    let count = 0;
    for (let i = 0; i < cart.length; i++) {
        count = count + cart[i].quantity;
    }
    document.getElementById("cart-count").innerHTML = count;
}

updateCartCount();
