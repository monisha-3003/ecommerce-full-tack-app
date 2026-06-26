const express = require("express");
const { getCart, addToCart, updateCart, removeFromCart } = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

router.use(protect);
router.get("/", asyncHandler(getCart));
router.post("/", asyncHandler(addToCart));
router.put("/:id", asyncHandler(updateCart));
router.delete("/:id", asyncHandler(removeFromCart));

module.exports = router;
