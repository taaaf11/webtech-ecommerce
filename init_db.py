# This file creates a fresh database with tables, sample products and one admin.

import os
import sqlite3

from werkzeug.security import generate_password_hash

# Where the database file is. On Vercel we set DATABASE_PATH to /tmp/bookstore.db
DATABASE_PATH = os.environ.get("DATABASE_PATH", "bookstore.db")

# The folder this file is in, used to find schema.sql
PROJECT_FOLDER = os.path.dirname(os.path.abspath(__file__))


# Delete the old database file, if there is one
def delete_old_database():
    if os.path.exists(DATABASE_PATH):
        os.remove(DATABASE_PATH)


# Create the tables by running the SQL written in schema.sql
def create_tables(connection):
    with open(os.path.join(PROJECT_FOLDER, "schema.sql")) as file:
        connection.executescript(file.read())


# Insert 12 sample products, 3 in each category
def add_sample_products(connection):
    # Order of values: name, description, price, discount, category, image
    # discount is the percent taken off the price, 0 means no deal
    products = [
        ("The Alchemist",
         "A novel by Paulo Coelho about a boy who follows his dream.",
         12, 0, "Books", "product1.jpg"),
        ("Wireless Headphones",
         "Comfortable headphones that connect without a cable.",
         49, 40, "Electronics", "product2.jpg"),
        ("Cotton T-Shirt",
         "A soft everyday T-shirt made of cotton.",
         15, 0, "Clothing", "product3.jpg"),
        ("Coffee Mug",
         "A sturdy ceramic mug for hot drinks.",
         9, 0, "Household", "product4.jpg"),
        ("Atomic Habits",
         "A book by James Clear about building small daily habits.",
         15, 20, "Books", "product5.jpg"),
        ("Smart Watch",
         "A watch that shows the time, your steps and notifications.",
         79, 0, "Electronics", "product6.jpg"),
        ("Denim Jacket",
         "A classic denim jacket for cool weather.",
         45, 50, "Clothing", "product7.jpg"),
        ("Table Lamp",
         "A warm light for your desk or bedside table.",
         24, 25, "Household", "product8.jpg"),
        ("Python Crash Course",
         "A book by Eric Matthes for learning Python.",
         25, 0, "Books", "product9.jpg"),
        ("Bluetooth Speaker",
         "A small speaker you can carry anywhere.",
         35, 0, "Electronics", "product10.jpg"),
        ("Canvas Sneakers",
         "Light canvas shoes for daily wear.",
         38, 30, "Clothing", "product11.jpg"),
        ("Cooking Pot",
         "A pot with a lid for everyday cooking.",
         29, 0, "Household", "product12.jpg"),
    ]

    for product in products:
        connection.execute(
            "INSERT INTO products (name, description, price, discount, category, image) "
            "VALUES (?, ?, ?, ?, ?, ?)",
            product
        )


# Insert the default admin, saving only the hashed password
def add_default_admin(connection):
    password_hash = generate_password_hash("admin123")
    connection.execute(
        "INSERT INTO admins (username, password_hash) VALUES (?, ?)",
        ("admin", password_hash)
    )


# Run all the steps one by one
def create_database():
    delete_old_database()
    connection = sqlite3.connect(DATABASE_PATH)
    create_tables(connection)
    add_sample_products(connection)
    add_default_admin(connection)
    connection.commit()
    connection.close()
    print("Database created: " + DATABASE_PATH)
    print("Admin username: admin, password: admin123")
    print("Reminder: please change this default password.")


# Run only when we type: python init_db.py (not when app.py imports this file)
if __name__ == "__main__":
    create_database()
