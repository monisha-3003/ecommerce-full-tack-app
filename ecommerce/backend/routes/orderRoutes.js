const express = require("express");
const { createOrder, getOrders, updateOrderStatus } = require("../controllers/orderController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

router.post("/", protect, asyncHandler(createOrder));
router.get("/", protect, asyncHandler(getOrders));
router.put("/:id", protect, adminOnly, asyncHandler(updateOrderStatus));

module.exports = router;
