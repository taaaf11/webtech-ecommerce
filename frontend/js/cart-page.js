// This file shows the cart table on the Cart page.

// Show every book in the cart as a table row, and show the total
function showCart() {
    const cart = getCart();
    let rows = "";

    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        rows = rows + `
            <tr>
                <td><img src="images/${item.image}" alt="Cover of ${item.title}" width="50" height="70"></td>
                <td>${item.title}</td>
                <td>Rs. ${item.price}</td>
                <td>
                    <input type="number" class="quantity-input" name="quantity" min="1"
                           value="${item.quantity}" onchange="updateQuantity(${item.id}, this.value)">
                </td>
                <td>Rs. ${item.price * item.quantity}</td>
                <td><button type="button" class="btn" onclick="removeBook(${item.id})">Remove</button></td>
            </tr>
        `;
    }

    document.getElementById("cart-items").innerHTML = rows;
    document.getElementById("cart-total").innerHTML = getCartTotal();

    if (cart.length === 0) {
        document.getElementById("cart-message").innerHTML = "Your cart is empty.";
    } else {
        document.getElementById("cart-message").innerHTML = "";
    }
}

// Runs when a quantity box is changed
function updateQuantity(bookId, text) {
    changeQuantity(bookId, readQuantity(text));
    showCart();
}

// Runs when a "Remove" button is clicked
function removeBook(bookId) {
    removeFromCart(bookId);
    showCart();
}

showCart();
