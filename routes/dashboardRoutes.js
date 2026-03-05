// 
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Dashboard Summary
router.get("/", async (req, res) => {
  try {

    // Total Active Products
    const [products] = await db.query(
      "SELECT COUNT(*) as totalProducts FROM products WHERE is_active = TRUE"
    );

    // Total Active Vendors
    const [vendors] = await db.query(
      "SELECT COUNT(*) as totalVendors FROM vendors WHERE is_active = TRUE"
    );

    // Total Sales Quantity
    const [sales] = await db.query(
      "SELECT SUM(quantity) as totalSales FROM sales"
    );

    // Total Stock Value (Only Active Products)
    const [stockValue] = await db.query(
      "SELECT SUM(current_stock * price) as totalStockValue FROM products WHERE is_active = TRUE"
    );

    // Total Profit
    const [profit] = await db.query(`
      SELECT 
        SUM((s.sale_price - p.purchase_price) * s.quantity) AS totalProfit
      FROM sales s
      JOIN purchases p ON s.product_id = p.product_id
    `);

    res.json({
      totalProducts: products[0].totalProducts || 0,
      totalVendors: vendors[0].totalVendors || 0,
      totalSales: sales[0].totalSales || 0,
      totalStockValue: stockValue[0].totalStockValue || 0,
      totalProfit: profit[0].totalProfit || 0
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;