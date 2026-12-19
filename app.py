from flask import Flask, jsonify, render_template
import sqlite3
from pathlib import Path

app = Flask(__name__)
DATABASE = Path(__file__).with_name("coffee.db")

COFFEES = [
    ("Caramel Latte", 0),
    ("Cold Brew", 0),
    ("Cappuccino", 0),
    ("Mocha", 0),
    ("Vanilla Flat White", 0),
    ("Hazelnut Americano", 0),
]

def get_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection

def initialize_database():
    with get_db() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL UNIQUE,
                votes INTEGER NOT NULL DEFAULT 0
            )
        """)
        count = db.execute("SELECT COUNT(*) FROM items").fetchone()[0]
        if count == 0:
            db.executemany(
                "INSERT INTO items (name, votes) VALUES (?, ?)",
                COFFEES
            )

@app.get("/")
def home():
    return render_template("index.html")

@app.get("/items")
def list_items():
    with get_db() as db:
        items = db.execute(
            "SELECT id, name, votes FROM items ORDER BY votes DESC, name ASC"
        ).fetchall()
    return jsonify([dict(item) for item in items])

@app.post("/items/<int:item_id>/vote")
def vote(item_id):
    with get_db() as db:
        cursor = db.execute(
            "UPDATE items SET votes = votes + 1 WHERE id = ?",
            (item_id,)
        )
        if cursor.rowcount == 0:
            return jsonify({"error": "Coffee not found"}), 404

        item = db.execute(
            "SELECT id, name, votes FROM items WHERE id = ?",
            (item_id,)
        ).fetchone()

    return jsonify(dict(item))

if __name__ == "__main__":
    initialize_database()
    app.run(debug=True)
