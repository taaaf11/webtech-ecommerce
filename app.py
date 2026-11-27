# This file is the Flask server: it serves the pages and sends product data.

import json
import os
import sqlite3

from flask import Flask, jsonify, redirect, request

from init_db import DATABASE_PATH, create_database

app = Flask(__name__, static_folder="public", static_url_path="")
# Use the SECRET_KEY setting if there is one (on Vercel), otherwise the text after it
app.secret_key = os.environ.get("SECRET_KEY", "change-this-secret-key")

# Make the database if it does not exist yet. On Vercel it is missing when the site starts.
if not os.path.exists(DATABASE_PATH):
    create_database()


# The SQL used to read products. It also works out two extra values:
#   sale_price: the price after the discount, rounded down to whole dollars
#   sold: how many of this product have been ordered so far
PRODUCT_QUERY = """
    SELECT products.*,
        price * (100 - discount) / 100 AS sale_price,
        (SELECT COALESCE(SUM(quantity), 0) FROM order_items
         WHERE order_items.product_id = products.id) AS sold
    FROM products
"""


# Open the database so that each row can be read by its column names
def get_db_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


# Show the home page
@app.route("/")
def home():
    return redirect("/index.html")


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
            PRODUCT_QUERY + " WHERE category = ?", (category,)
        ).fetchall()
    else:
        rows = connection.execute(PRODUCT_QUERY).fetchall()
    connection.close()

    products = []
    for row in rows:
        products.append(dict(row))
    return jsonify(products)


# Send one product as JSON, or an error if there is no product with this id
@app.route("/api/products/<product_id>")
def get_product(product_id):
    connection = get_db_connection()
    row = connection.execute(PRODUCT_QUERY + " WHERE id = ?", (product_id,)).fetchone()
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

    # 4. Add up the total using the real sale prices from the database
    total = 0
    order_items = []
    for item in cart:
        product = connection.execute(
            PRODUCT_QUERY + " WHERE id = ?", (item["id"],)
        ).fetchone()
        if product is None or item["quantity"] < 1:
            connection.close()
            return "There is a problem with your cart.", 400
        total = total + product["sale_price"] * item["quantity"]
        order_items.append((item["id"], item["quantity"], product["sale_price"]))

    # 5. Save the order, and then each product in it
    cursor = connection.execute(
        "INSERT INTO orders (customer_name, email, phone, address, total) "
        "VALUES (?, ?, ?, ?, ?)",
        (customer_name, email, phone, address, total),
    )
    order_id = cursor.lastrowid

    for product_id, quantity, price in order_items:
        connection.execute(
            "INSERT INTO order_items (order_id, product_id, quantity, price) "
            "VALUES (?, ?, ?, ?)",
            (order_id, product_id, quantity, price),
        )

    # 6. Keep the changes and show the thank-you page
    connection.commit()
    connection.close()
    return redirect("/order-success.html?order=" + str(order_id))


# Start the server when we run: python app.py
if __name__ == "__main__":
    app.run()
