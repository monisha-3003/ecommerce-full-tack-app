const express = require("express");
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

router.get("/", asyncHandler(getProducts));
router.get("/:id", asyncHandler(getProduct));
router.post("/", protect, adminOnly, upload.single("image"), asyncHandler(createProduct));
router.put("/:id", protect, adminOnly, upload.single("image"), asyncHandler(updateProduct));
router.delete("/:id", protect, adminOnly, asyncHandler(deleteProduct));

module.exports = router;
