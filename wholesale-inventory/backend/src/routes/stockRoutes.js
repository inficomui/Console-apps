const express = require("express");
const router = express.Router();

const {
  adjustStock,
  getStockMovements,
  getLowStockProducts,
} = require("../controllers/stockController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/adjustment", adminOnly, adjustStock);
router.get("/movements", getStockMovements);
router.get("/low-stock", getLowStockProducts);

module.exports = router;