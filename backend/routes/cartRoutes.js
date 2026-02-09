const express = require("express");
const Cart = require("../models/Cart");
const auth = require("../middleware/auth");

const router = express.Router();

/**
 * POST /carts
 * Add item to cart (Protected)
 */
router.post("/", auth, async (req, res) => {
  try {
    const cartItem = new Cart({
      userId: req.user._id,
      itemId: req.body.itemId
    });

    await cartItem.save();
    res.status(201).send(cartItem);
  } catch (err) {
    res.status(500).send("Failed to add item to cart");
  }
});

module.exports = router;
