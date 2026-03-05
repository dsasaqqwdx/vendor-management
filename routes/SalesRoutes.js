// 
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Add Sale
router.post("/", async (req, res) => {
  try {
    const { product_id, quantity, sale_price } = req.body;

    const [product] = await db.query(
      "SELECT current_stock FROM products WHERE id = ?",
      [product_id]
    );

    if (product.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product[0].current_stock < quantity) {
      return res.status(400).json({ message: "Not enough stock available" });
    }

    await db.query(
      "INSERT INTO sales (product_id, quantity, sale_price) VALUES (?, ?, ?)",
      [product_id, quantity, sale_price]
    );

    await db.query(
      "UPDATE products SET current_stock = current_stock - ? WHERE id = ?",
      [quantity, product_id]
    );

    res.json({ message: "Sale completed & stock updated" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Sales History
router.get("/", async (req, res) => {
  const [sales] = await db.query(`
    SELECT s.id, p.product_name, s.quantity, s.sale_price
    FROM sales s
    JOIN products p ON s.product_id = p.id
    ORDER BY s.id DESC
  `);

  res.json(sales);
});

module.exports = router;