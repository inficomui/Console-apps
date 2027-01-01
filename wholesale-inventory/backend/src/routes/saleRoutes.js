const express = require("express");
const router = express.Router();

const {
  addSale,
  getSales,
  getSaleById,
} = require("../controllers/saleController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", addSale);
router.get("/", getSales);
router.get("/:id", getSaleById);

module.exports = router;