const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Low Stock Alert
router.get("/low", async (req, res) => {
  try {
    const [products] = await db.query(
      "SELECT * FROM products WHERE current_stock <= min_stock"
    );

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;