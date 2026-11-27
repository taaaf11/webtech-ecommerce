# This file is the Flask server: it serves the pages and sends product data.

import json
import sqlite3

from flask import Flask, jsonify, redirect, request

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


# Send all products as JSON, or only one category if it is given in the URL
@app.route("/api/products")
def get_products():
    # request.args.get is used to get value of something
    # in query string. If it is like: "category=Electronics"
    # then `category` variable will get "Electronics" string.
    category = request.args.get("category")

    connection = get_db_connection()
    if category:
        rows = connection.execute(
            "SELECT * FROM products WHERE category = ?", (category,)
        ).fetchall()
    else:
        rows = connection.execute("SELECT * FROM products").fetchall()
    connection.close()

    products = []
    for row in rows:
        products.append(dict(row))
    return jsonify(products)


# Send one product as JSON, or an error if there is no product with this id
@app.route("/api/products/<product_id>")
def get_product(product_id):
    connection = get_db_connection()
    row = connection.execute("SELECT * FROM products WHERE id = ?", (product_id,)).fetchone()
    connection.close()

    if row is None:
        return jsonify({"error": "Product not found"}), 404
    return jsonify(dict(row))


# Save the order sent by the checkout form
@app.route("/checkout", methods=["POST"])
def checkout():
    # 1. Read what the customer sent
    customer_name = request.form.get("customer_name", "")
    email = request.form.get("email", "")
    phone = request.form.get("phone", "")
    address = request.form.get("address", "")
    cart_data = request.form.get("cart_data", "")

    # 2. Stop if something is missing
    if not customer_name or not email or not phone or not address or not cart_data:
        return "Please fill in all the fields.", 400

    # 3. Turn the cart text into a Python list
    cart = json.loads(cart_data)
    if len(cart) == 0:
        return "Your cart is empty.", 400

    connection = get_db_connection()

    # 4. Add up the total using the real prices from the database
    total = 0
    order_items = []
    for item in cart:
        product = connection.execute(
            "SELECT price FROM products WHERE id = ?", (item["id"],)
        ).fetchone()
        if product is None or item["quantity"] < 1:
            connection.close()
            return "There is a problem with your cart.", 400
        total = total + product["price"] * item["quantity"]
        order_items.append((item["id"], item["quantity"], product["price"]))

    # 5. Save the order, and then each product in it
    cursor = connection.execute(
        "INSERT INTO orders (customer_name, email, phone, address, total) "
        "VALUES (?, ?, ?, ?, ?)",
        (customer_name, email, phone, address, total)
    )
    order_id = cursor.lastrowid

    for product_id, quantity, price in order_items:
        connection.execute(
            "INSERT INTO order_items (order_id, product_id, quantity, price) "
            "VALUES (?, ?, ?, ?)",
            (order_id, product_id, quantity, price)
        )

    # 6. Keep the changes and show the thank-you page
    connection.commit()
    connection.close()
    return redirect("/order-success.html?order=" + str(order_id))


# Start the server when we run: python app.py
if __name__ == "__main__":
    app.run()
