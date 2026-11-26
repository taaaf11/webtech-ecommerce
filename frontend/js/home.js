// This file shows the featured books on the home page.

// Ask the server for all books
function loadFeaturedBooks() {
    fetch("/api/books")
        .then(function (response) {
            return response.json();
        })
        .then(function (books) {
            showFeaturedBooks(books);
        });
}

// Make the HTML of one book card
function makeBookCard(book) {
    return `
        <div class="card">
            <img src="images/${book.image}" alt="Cover of ${book.title}" width="200" height="280">
            <div class="card-body">
                <h3>${book.title}</h3>
                <p class="author">${book.author}</p>
                <p class="price">Rs. ${book.price}</p>
                <a href="book.html?id=${book.id}" class="btn">View details</a>
            </div>
        </div>
    `;
}

// Show only the first 4 books as cards
function showFeaturedBooks(books) {
    let html = "";
    for (let i = 0; i < 4 && i < books.length; i++) {
        html = html + makeBookCard(books[i]);
    }
    document.getElementById("featured-books").innerHTML = html;
}

loadFeaturedBooks();
