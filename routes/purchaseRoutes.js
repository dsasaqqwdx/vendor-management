// 
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Add Purchase
router.post("/", async (req, res) => {
  try {
    const { product_id, vendor_id, quantity, purchase_price } = req.body;

    await db.query(
      "INSERT INTO purchases (product_id, vendor_id, quantity, purchase_price) VALUES (?, ?, ?, ?)",
      [product_id, vendor_id, quantity, purchase_price]
    );

    await db.query(
      "UPDATE products SET current_stock = current_stock + ? WHERE id = ?",
      [quantity, product_id]
    );

    res.json({ message: "Purchase added & stock updated" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Purchase History
router.get("/", async (req, res) => {
  const [purchases] = await db.query(`
    SELECT pu.id, pr.product_name, v.vendor_name, pu.quantity, pu.purchase_price
    FROM purchases pu
    JOIN products pr ON pu.product_id = pr.id
    JOIN vendors v ON pu.vendor_id = v.id
    ORDER BY pu.id DESC
  `);

  res.json(purchases);
});

module.exports = router;