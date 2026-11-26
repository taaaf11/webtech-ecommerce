# This file creates a fresh database with tables, sample books and one admin.

import os
import sqlite3

from werkzeug.security import generate_password_hash


# Delete the old database file, if there is one
def delete_old_database():
    if os.path.exists("bookstore.db"):
        os.remove("bookstore.db")


# Create the tables by running the SQL written in schema.sql
def create_tables(connection):
    with open("schema.sql") as file:
        connection.executescript(file.read())


# Insert 8 sample books, 2 in each category
def add_sample_books(connection):
    # Order of values: title, author, description, price, category, image
    books = [
        ("The Alchemist", "Paulo Coelho",
         "A shepherd boy travels far from home to follow his dream.",
         1200, "Fiction", "book1.jpg"),
        ("To Kill a Mockingbird", "Harper Lee",
         "A young girl learns about justice and kindness in her small town.",
         1100, "Fiction", "book2.jpg"),
        ("Python Crash Course", "Eric Matthes",
         "A beginner friendly introduction to programming with Python.",
         2500, "Programming", "book3.jpg"),
        ("Clean Code", "Robert C. Martin",
         "Lessons on writing code that is easy to read and maintain.",
         2800, "Programming", "book4.jpg"),
        ("Atomic Habits", "James Clear",
         "How small daily habits can lead to big changes.",
         1500, "Self Help", "book5.jpg"),
        ("Deep Work", "Cal Newport",
         "Advice on focusing without distraction to do better work.",
         1300, "Self Help", "book6.jpg"),
        ("Charlotte's Web", "E. B. White",
         "The story of a friendship between a pig and a clever spider.",
         900, "Kids", "book7.jpg"),
        ("Matilda", "Roald Dahl",
         "A brilliant little girl who loves books stands up to unkind adults.",
         950, "Kids", "book8.jpg"),
    ]

    for book in books:
        connection.execute(
            "INSERT INTO books (title, author, description, price, category, image) "
            "VALUES (?, ?, ?, ?, ?, ?)",
            book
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
    connection = sqlite3.connect("bookstore.db")
    create_tables(connection)
    add_sample_books(connection)
    add_default_admin(connection)
    connection.commit()
    connection.close()
    print("Database created: bookstore.db")
    print("Admin username: admin, password: admin123")
    print("Reminder: please change this default password.")


create_database()
