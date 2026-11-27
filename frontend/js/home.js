// This file shows the featured products on the home page.

// Ask the server for all products
function loadFeaturedProducts() {
    fetch("/api/products")
        .then(function (response) {
            return response.json();
        })
        .then(function (products) {
            showFeaturedProducts(products);
        });
}

// Make the HTML of one product card
function makeProductCard(product) {
    return `
        <div class="card">
            <img src="images/${product.image}" alt="${product.name}" width="400" height="400">
            <h3>${product.name}</h3>
            <p class="category">${product.category}</p>
            <p class="price">USD ${product.price}</p>
            <a href="product.html?id=${product.id}" class="btn">View details</a>
        </div>
    `;
}

// Show only the first 4 products as cards
function showFeaturedProducts(products) {
    let html = "";
    for (let i = 0; i < 4 && i < products.length; i++) {
        html = html + makeProductCard(products[i]);
    }
    document.getElementById("featured-products").innerHTML = html;
}

loadFeaturedProducts();
