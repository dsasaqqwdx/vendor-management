const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Add Vendor
router.post("/", async (req, res) => {
  try {
    const { vendor_name, phone, email, address } = req.body;

    await db.query(
      "INSERT INTO vendors (vendor_name, phone, email, address) VALUES (?, ?, ?, ?)",
      [vendor_name, phone, email, address]
    );

    res.json({ message: "Vendor added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Vendors
router.get("/", async (req, res) => {
  const [vendors] = await db.query("SELECT * FROM vendors WHERE is_active = TRUE");
  res.json(vendors);
});
router.put("/:id", async (req, res) => {
  const { vendor_name, phone, email, address } = req.body;

  await db.query(
    "UPDATE vendors SET vendor_name=?, phone=?, email=?, address=? WHERE id=?",
    [vendor_name, phone, email, address, req.params.id]
  );

  res.json({ message: "Vendor updated" });
});

router.delete("/:id", async (req, res) => {
  try {
    await db.query(
      "UPDATE vendors SET is_active = FALSE WHERE id = ?",
      [req.params.id]
    );

    res.json({ message: "Vendor deactivated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;