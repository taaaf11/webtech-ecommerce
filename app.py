# This file is the Flask server: it serves the pages and sends book data.

import sqlite3

from flask import Flask, jsonify, request

app = Flask(__name__, static_folder="frontend", static_url_path="")
app.secret_key = "change-this-secret-key"


# Open the database so that each row can be read by its column names
def get_db_connection():
    connection = sqlite3.connect("bookstore.db")
    connection.row_factory = sqlite3.Row
    return connection


# Show the home page
@app.route("/")
def home():
    return app.send_static_file("index.html")


# Send all books as JSON, or only one category if it is given in the URL
@app.route("/api/books")
def get_books():
    # request.args.get is used to get value of something
    # in query string. If it is like: "category=fiction"
    # then `category` variable will get "fiction" string.
    category = request.args.get("category")

    connection = get_db_connection()
    if category:
        rows = connection.execute(
            "SELECT * FROM books WHERE category = ?", (category,)
        ).fetchall()
    else:
        rows = connection.execute("SELECT * FROM books").fetchall()
    connection.close()

    books = []
    for row in rows:
        books.append(dict(row))
    return jsonify(books)


# Send one book as JSON, or an error if there is no book with this id
@app.route("/api/books/<book_id>")
def get_book(book_id):
    connection = get_db_connection()
    row = connection.execute("SELECT * FROM books WHERE id = ?", (book_id,)).fetchone()
    connection.close()

    if row is None:
        return jsonify({"error": "Book not found"}), 404
    return jsonify(dict(row))


# Start the server when we run: python app.py
if __name__ == "__main__":
    app.run()
