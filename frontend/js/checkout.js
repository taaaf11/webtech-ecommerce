// This file shows the order summary and prepares the cart before it is sent.

// Show the products in the cart and the total
function showSummary() {
    const cart = getCart();
    let rows = "";

    for (let i = 0; i < cart.length; i++) {
        rows = rows + `
            <tr>
                <td>${cart[i].name}</td>
                <td>${cart[i].quantity}</td>
                <td>USD ${cart[i].price * cart[i].quantity}</td>
            </tr>
        `;
    }

    document.getElementById("summary-items").innerHTML = rows;
    document.getElementById("summary-total").innerHTML = getCartTotal();
}

// Runs when the form is submitted: put the cart into the hidden input
function prepareOrder(event) {
    const cart = getCart();

    // Do not send the form if there is nothing to buy
    if (cart.length === 0) {
        event.preventDefault();
        document.getElementById("checkout-message").innerHTML = "Your cart is empty. Please add a product first.";
        return;
    }

    // The server only needs the id and quantity of each product
    const items = [];
    for (let i = 0; i < cart.length; i++) {
        items.push({ id: cart[i].id, quantity: cart[i].quantity });
    }
    document.getElementById("cart-data").value = JSON.stringify(items);
}

document.getElementById("checkout-form").addEventListener("submit", prepareOrder);
showSummary();
