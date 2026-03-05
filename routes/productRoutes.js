const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Add Product
router.post("/", async (req, res) => {
  try {
    const { product_name, category, price, min_stock, vendor_id } = req.body;

    // Check vendor is active
    const [vendor] = await db.query(
      "SELECT * FROM vendors WHERE id = ? AND is_active = TRUE",
      [vendor_id]
    );

    if (vendor.length === 0) {
      return res.status(400).json({
        message: "Cannot assign inactive or invalid vendor"
      });
    }

    await db.query(
      "INSERT INTO products (product_name, category, price, min_stock, vendor_id) VALUES (?, ?, ?, ?, ?)",
      [product_name, category, price, min_stock, vendor_id]
    );

    res.json({ message: "Product added successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Products
router.get("/", async (req, res) => {
  const [products] = await db.query(
  "SELECT * FROM products WHERE is_active = TRUE"
);
  res.json(products);
});
// Update Product
router.put("/:id", async (req, res) => {
  const { product_name, category, price, min_stock, vendor_id } = req.body;

  await db.query(
    "UPDATE products SET product_name=?, category=?, price=?, min_stock=?, vendor_id=? WHERE id=?",
    [product_name, category, price, min_stock, vendor_id, req.params.id]
  );

  res.json({ message: "Product updated" });
});

// Delete Product
router.delete("/:id", async (req, res) => {
  try {
    await db.query(
      "UPDATE products SET is_active = FALSE WHERE id = ?",
      [req.params.id]
    );

    res.json({ message: "Product deactivated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;