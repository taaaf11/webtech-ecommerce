// This file shows the details of one book, for example book.html?id=3

// The book that is on the page, remembered for the "Add to cart" button
let currentBook = null;

// Read the book id from the page address and ask the server for that book
function loadBook() {
    const params = new URLSearchParams(window.location.search);
    // Number() turns the text into a number, so a wrong id is simply "not found"
    const bookId = Number(params.get("id"));

    fetch("/api/books/" + bookId)
        .then(function (response) {
            return response.json();
        })
        .then(function (book) {
            // The server sends "error" when there is no such book
            if (book.error) {
                showError(book.error);
            } else {
                showBook(book);
            }
        });
}

// Show the cover and details of the book
function showBook(book) {
    currentBook = book;
    document.getElementById("book-details").innerHTML = `
        <div class="book-cover">
            <img src="images/${book.image}" alt="Cover of ${book.title}" width="200" height="280">
        </div>
        <div class="book-info">
            <h2>${book.title}</h2>
            <p class="author">${book.author} - ${book.category}</p>
            <p class="price">Rs. ${book.price}</p>
            <p>${book.description}</p>
            <label for="quantity">Quantity</label>
            <input type="number" id="quantity" name="quantity" value="1" min="1">
            <button type="button" class="btn" onclick="addCurrentBook()">Add to cart</button>
        </div>
    `;
}

// Runs when "Add to cart" is clicked
function addCurrentBook() {
    const quantity = readQuantity(document.getElementById("quantity").value);
    addToCart(currentBook, quantity);
}

// Show a message when the book does not exist
function showError(message) {
    document.getElementById("book-details").innerHTML = `<p class="message">${message}</p>`;
}

loadBook();
