// This file shows the books on the Books page, all of them or one category.

// Ask the server for the books
function loadBooks() {
    // window.location.search is the part of the page address starting at "?"
    // For books.html?category=Kids it is "?category=Kids", otherwise it is empty
    fetch("/api/books" + window.location.search)
        .then(function (response) {
            return response.json();
        })
        .then(function (books) {
            showBooks(books);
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

// Show every book in the list as a card
function showBooks(books) {
    let html = "";
    for (let i = 0; i < books.length; i++) {
        html = html + makeBookCard(books[i]);
    }
    document.getElementById("book-list").innerHTML = html;
}

loadBooks();
