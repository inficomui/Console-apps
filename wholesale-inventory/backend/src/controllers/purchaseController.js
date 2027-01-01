
const mongoose = require("mongoose");
const Purchase = require("../models/Purchase");
const Product = require("../models/Product");
const Supplier = require("../models/Supplier");
const StockMovement = require("../models/StockMovement");

const addPurchase = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { supplier, items, notes, purchaseDate } = req.body;

    if (!supplier || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Supplier and purchase items are required",
      });
    }

    let purchase;

    await session.withTransaction(async () => {
      const supplierExists = await Supplier.findById(supplier).session(session);

      if (!supplierExists) {
        throw new Error("Invalid supplier ID");
      }

      const purchaseItems = [];
      let totalAmount = 0;

      for (const item of items) {
        const { product: productId, quantity, purchasePrice } = item;

        if (
          !mongoose.isValidObjectId(productId) ||
          !Number.isInteger(quantity) ||
          quantity <= 0 ||
          !Number.isFinite(purchasePrice) ||
          purchasePrice < 0
        ) {
          throw new Error("Invalid product, quantity or purchase price");
        }

        const product = await Product.findById(productId).session(session);

        if (!product) throw new Error("Product not found");

        const previousQuantity = product.quantity;
        product.quantity += quantity;
        await product.save({ session });

        const subtotal = quantity * purchasePrice;
        totalAmount += subtotal;

        purchaseItems.push({
          product: product._id,
          quantity,
          purchasePrice,
          subtotal,
        });

        await StockMovement.create([{
          product: product._id,
          type: "purchase",
          quantity,
          previousQuantity,
          newQuantity: product.quantity,
          note: "Stock added through purchase",
        }], { session });
      }

      const created = await Purchase.create([{
        supplier,
        items: purchaseItems,
        totalAmount,
        notes,
        purchaseDate,
      }], { session });

      purchase = created[0];
    });

    const result = await Purchase.findById(purchase._id)
      .populate("supplier", "name phone company")
      .populate("items.product", "name sku unit");

    res.status(201).json({
      success: true,
      message: "Purchase recorded and stock updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  } finally {
    await session.endSession();
  }
};

const getPurchases = async (req, res) => {
  try {
    const purchases = await Purchase.find()
      .populate("supplier", "name phone company")
      .populate("items.product", "name sku unit")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: purchases.length,
      data: purchases,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getPurchaseById = async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id)
      .populate("supplier", "name phone company")
      .populate("items.product", "name sku unit");

    if (!purchase) {
      return res.status(404).json({
        success: false,
        message: "Purchase not found",
      });
    }

    res.json({ success: true, data: purchase });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  addPurchase,
  getPurchases,
  getPurchaseById,
};
