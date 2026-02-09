const express = require("express");
const Item = require("../models/Item");

const router = express.Router();

/**
 * GET /items
 * List all items
 */
router.get("/", async (req, res) => {
  try {
    const items = await Item.find();
    res.send(items);
  } catch {
    res.status(500).send("Failed to fetch items");
  }
});

/**
 * POST /items
 * Create item (for testing/admin)
 */
router.post("/", async (req, res) => {
  try {
    const item = new Item(req.body);
    await item.save();
    res.send(item);
  } catch {
    res.status(500).send("Failed to create item");
  }
});

module.exports = router;
