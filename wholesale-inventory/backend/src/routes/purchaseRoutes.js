const express = require("express");
const router = express.Router();

const {
  addPurchase,
  getPurchases,
  getPurchaseById,
} = require("../controllers/purchaseController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", addPurchase);
router.get("/", getPurchases);
router.get("/:id", getPurchaseById);

module.exports = router;