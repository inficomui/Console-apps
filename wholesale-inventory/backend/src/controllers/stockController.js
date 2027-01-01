
const mongoose = require("mongoose");
const Product = require("../models/Product");
const StockMovement = require("../models/StockMovement");

const adjustStock = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { productId, type, quantity, note } = req.body;

    if (
      !mongoose.isValidObjectId(productId) ||
      !["adjustment_in", "adjustment_out"].includes(type) ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide a valid product, adjustment type and quantity",
      });
    }

    let updatedProduct;

    await session.withTransaction(async () => {
      const product = await Product.findById(productId).session(session);

      if (!product) throw new Error("Product not found");

      const previousQuantity = product.quantity;

      if (type === "adjustment_out" && previousQuantity < quantity) {
        throw new Error("Insufficient stock for this adjustment");
      }

      product.quantity += type === "adjustment_in" ? quantity : -quantity;
      await product.save({ session });

      await StockMovement.create([{
        product: product._id,
        type,
        quantity,
        previousQuantity,
        newQuantity: product.quantity,
        note: note || "Manual stock adjustment",
        referenceModel: "Manual",
      }], { session });

      updatedProduct = product;
    });

    res.json({
      success: true,
      message: "Stock adjusted successfully",
      data: updatedProduct,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  } finally {
    await session.endSession();
  }
};

const getStockMovements = async (req, res) => {
  try {
    const movements = await StockMovement.find()
      .populate("product", "name sku unit")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: movements.length,
      data: movements,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getLowStockProducts = async (req, res) => {
  try {
    const threshold = Number(req.query.threshold ?? 10);

    if (!Number.isFinite(threshold) || threshold < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid stock threshold",
      });
    }

    const products = await Product.find({
      quantity: { $lte: threshold },
    })
      .populate("category", "name")
      .sort({ quantity: 1 });

    res.json({
      success: true,
      count: products.length,
      threshold,
      data: products,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  adjustStock,
  getStockMovements,
  getLowStockProducts,
};
