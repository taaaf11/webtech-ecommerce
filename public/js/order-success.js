// This file shows the order number and empties the cart.

// Read the order number from the page address, for example ?order=12
function showOrderNumber() {
    const params = new URLSearchParams(window.location.search);
    const orderNumber = params.get("order");

    if (orderNumber !== null) {
        // textContent shows the value as plain text, never as HTML
        document.getElementById("order-number").textContent = "#" + orderNumber;
        clearCart();
    }
}

showOrderNumber();
