// This file shows the products on the Products page, all of them or one category.

// Ask the server for the products
function loadProducts() {
    // window.location.search is the part of the page address starting at "?"
    // For products.html?category=Clothing it is "?category=Clothing", otherwise it is empty
    fetch("/api/products" + window.location.search)
        .then(function (response) {
            return response.json();
        })
        .then(function (products) {
            showProducts(products);
        });
}

// Make the HTML of one product card
function makeProductCard(product) {
    return `
        <div class="card">
            <img src="images/${product.image}" alt="${product.name}" width="400" height="400">
            <h3>${product.name}</h3>
            <p class="category">${product.category}</p>
            ${makePriceLine(product)}
            <p class="sold">${product.sold} sold</p>
            <a href="product.html?id=${product.id}" class="btn">View details</a>
        </div>
    `;
}

// Show every product in the list as a card
function showProducts(products) {
    let html = "";
    for (let i = 0; i < products.length; i++) {
        html = html + makeProductCard(products[i]);
    }
    document.getElementById("product-list").innerHTML = html;
}

loadProducts();
