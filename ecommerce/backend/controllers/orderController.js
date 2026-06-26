const Order = require("../models/Order");

const createOrder = async (req, res) => {
  const orderId = await Order.createOrderFromCart(req.user.id);
  res.status(201).json({ message: "Order placed successfully.", orderId });
};

const getOrders = async (req, res) => {
  res.json(await Order.getOrders(req.user));
};

const updateOrderStatus = async (req, res) => {
  const allowedStatuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
  const { status } = req.body;

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ message: "Invalid order status." });
  }

  await Order.updateOrderStatus(req.params.id, status);
  res.json({ message: "Order status updated successfully." });
};

module.exports = { createOrder, getOrders, updateOrderStatus };
