// This file shows the moving banner, the deal boxes and the featured products on the home page.

// The deals shown in the banner (one for each category) and the number of the one showing
let bannerDeals = [];
let bannerNumber = 0;

// Ask the server for all products, then fill the three parts of the page
function loadHomePage() {
    fetch("/api/products")
        .then(function (response) {
            return response.json();
        })
        .then(function (products) {
            const deals = getDeals(products);
            startBanner(deals);
            showDealBoxes(deals);
            showFeaturedProducts(products);
        });
}

// Used for sorting: the product with the bigger discount comes first
function compareDiscount(first, second) {
    return second.discount - first.discount;
}

// Keep only the products that have a discount, biggest discount first
function getDeals(products) {
    const deals = [];
    for (let i = 0; i < products.length; i++) {
        if (products[i].discount > 0) {
            deals.push(products[i]);
        }
    }
    deals.sort(compareDiscount);
    return deals;
}

// Keep only the biggest deal of each category
function getCategoryDeals(deals) {
    const categoryDeals = [];
    const categories = [];
    for (let i = 0; i < deals.length; i++) {
        if (categories.includes(deals[i].category) === false) {
            categories.push(deals[i].category);
            categoryDeals.push(deals[i]);
        }
    }
    return categoryDeals;
}

// Show the first slide, then change the slide every 4 seconds
function startBanner(deals) {
    bannerDeals = getCategoryDeals(deals);
    // With no deals, the welcome text written in index.html stays
    if (bannerDeals.length === 0) {
        return;
    }
    showBannerSlide();
    // setInterval runs a function again and again. 4000 means 4000 milliseconds.
    setInterval(showNextSlide, 4000);
}

// Put the current deal inside the banner
function showBannerSlide() {
    const deal = bannerDeals[bannerNumber];
    document.getElementById("banner-slide").innerHTML = `
        <div>
            <p class="banner-small">Up to</p>
            <p class="banner-big">${deal.discount}% off</p>
            <p class="banner-small">${deal.category}</p>
            <a href="products.html?category=${deal.category}" class="btn">Shop ${deal.category}</a>
        </div>
        <img src="images/${deal.image}" alt="${deal.name}" width="400" height="400">
    `;
}

// Move to the next deal, and go back to the first one after the last
function showNextSlide() {
    bannerNumber = bannerNumber + 1;
    if (bannerNumber === bannerDeals.length) {
        bannerNumber = 0;
    }
    showBannerSlide();
}

// Show the 3 biggest deals as boxes
function showDealBoxes(deals) {
    let html = "";
    for (let i = 0; i < 3 && i < deals.length; i++) {
        html = html + `
            <a href="product.html?id=${deals[i].id}" class="deal-box">
                <div>
                    <p class="deal-big">${deals[i].discount}% off</p>
                    <p>${deals[i].name}</p>
                    <p>USD ${deals[i].sale_price} <del>USD ${deals[i].price}</del></p>
                </div>
                <img src="images/${deals[i].image}" alt="${deals[i].name}" width="400" height="400">
            </a>
        `;
    }
    if (html === "") {
        html = "<p>No deals right now.</p>";
    }
    document.getElementById("deal-boxes").innerHTML = html;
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

// Show only the first 4 products as cards
function showFeaturedProducts(products) {
    let html = "";
    for (let i = 0; i < 4 && i < products.length; i++) {
        html = html + makeProductCard(products[i]);
    }
    document.getElementById("featured-products").innerHTML = html;
}

loadHomePage();
