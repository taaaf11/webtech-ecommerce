// This file shows the details of one product, for example product.html?id=3

// The product that is on the page, remembered for the "Add to cart" button
let currentProduct = null;

// Read the product id from the page address and ask the server for that product
function loadProduct() {
    const params = new URLSearchParams(window.location.search);
    // Number() turns the text into a number, so a wrong id is simply "not found"
    const productId = Number(params.get("id"));

    fetch("/api/products/" + productId)
        .then(function (response) {
            return response.json();
        })
        .then(function (product) {
            // The server sends "error" when there is no such product
            if (product.error) {
                showError(product.error);
            } else {
                showProduct(product);
            }
        });
}

// Show the picture and details of the product
function showProduct(product) {
    currentProduct = product;
    document.getElementById("product-details").innerHTML = `
        <div class="product-image">
            <img src="images/${product.image}" alt="${product.name}" width="400" height="400">
        </div>
        <div class="product-info">
            <h2>${product.name}</h2>
            <p class="category">${product.category}</p>
            ${makePriceLine(product)}
            <p class="sold">${product.sold} sold</p>
            <p>${product.description}</p>
            <label for="quantity">Quantity</label>
            <input type="number" id="quantity" name="quantity" value="1" min="1">
            <button type="button" class="btn" onclick="addCurrentProduct()">Add to cart</button>
        </div>
    `;
}

// Runs when "Add to cart" is clicked
function addCurrentProduct() {
    const quantity = readQuantity(document.getElementById("quantity").value);
    addToCart(currentProduct, quantity);
}

// Show a message when the product does not exist
function showError(message) {
    document.getElementById("product-details").innerHTML = `<p class="message">${message}</p>`;
}

loadProduct();
