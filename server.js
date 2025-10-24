import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Create table if not exists
db.query(`
  CREATE TABLE IF NOT EXISTS items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL
  )
`);

// Get all items
app.get("/api/items", (req, res) => {
  db.query("SELECT * FROM items", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Add a new item
app.post("/api/items", (req, res) => {
  const { name, quantity, price } = req.body;
  db.query(
    "INSERT INTO items (name, quantity, price) VALUES (?, ?, ?)",
    [name, quantity, price],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Item added successfully" });
    }
  );
});

// Update an item
app.put("/api/items/:id", (req, res) => {
  const { id } = req.params;
  const { name, quantity, price } = req.body;
  db.query(
    "UPDATE items SET name=?, quantity=?, price=? WHERE id=?",
    [name, quantity, price, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Item updated successfully" });
    }
  );
});

// Delete an item
app.delete("/api/items/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM items WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Item deleted successfully" });
  });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
