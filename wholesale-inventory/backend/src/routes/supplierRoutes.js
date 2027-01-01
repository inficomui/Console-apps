const express = require("express");
const router = express.Router();

const {
  addSupplier,
  getSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier,
} = require("../controllers/supplierController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/", getSuppliers);
router.get("/:id", getSupplierById);

router.post("/", adminOnly, addSupplier);
router.put("/:id", adminOnly, updateSupplier);
router.delete("/:id", adminOnly, deleteSupplier);

module.exports = router;