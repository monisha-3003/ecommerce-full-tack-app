const express = require("express");
const { getUsers } = require("../controllers/userController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

router.get("/", protect, adminOnly, asyncHandler(getUsers));

module.exports = router;
