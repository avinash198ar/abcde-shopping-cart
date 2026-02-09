const express = require("express");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const auth = require("../middleware/auth");

const router = express.Router();

/**
 * POST /orders
 * Convert cart into order (Protected)
 */
router.post("/", auth, async (req, res) => {
  try {
    const cartItems = await Cart.find({ userId: req.user._id });

    if (cartItems.length === 0) {
      return res.status(400).send("Cart is empty");
    }

    const itemIds = cartItems.map((c) => c.itemId);

    const order = new Order({
      userId: req.user._id,
      items: itemIds
    });

    await order.save();
    await Cart.deleteMany({ userId: req.user._id });

    res.send({
      message: "Order placed successfully",
      order
    });
  } catch (err) {
    res.status(500).send("Failed to place order");
  }
});

module.exports = router;
