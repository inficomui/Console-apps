
const mongoose = require("mongoose");
const Sale = require("../models/Sale");
const Product = require("../models/Product");
const StockMovement = require("../models/StockMovement");

const addSale = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const {
      customerName,
      customerPhone,
      items,
      notes,
      saleDate,
    } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one sale item is required",
      });
    }

    let sale;

    await session.withTransaction(async () => {
      const saleItems = [];
      let totalAmount = 0;

      for (const item of items) {
        const { product: productId, quantity, sellingPrice } = item;

        if (
          !mongoose.isValidObjectId(productId) ||
          !Number.isInteger(quantity) ||
          quantity <= 0 ||
          !Number.isFinite(sellingPrice) ||
          sellingPrice < 0
        ) {
          throw new Error("Invalid product, quantity or selling price");
        }

        const product = await Product.findById(productId).session(session);

        if (!product) throw new Error("Product not found");

        if (product.quantity < quantity) {
          throw new Error(
            `Insufficient stock for ${product.name}. Available: ${product.quantity}`
          );
        }

        const previousQuantity = product.quantity;
        product.quantity -= quantity;
        await product.save({ session });

        const subtotal = quantity * sellingPrice;
        totalAmount += subtotal;

        saleItems.push({
          product: product._id,
          quantity,
          sellingPrice,
          subtotal,
        });

        await StockMovement.create([{
          product: product._id,
          type: "sale",
          quantity,
          previousQuantity,
          newQuantity: product.quantity,
          note: "Stock reduced through sale",
        }], { session });
      }

      const created = await Sale.create([{
        customerName: customerName || "Walk-in Customer",
        customerPhone,
        items: saleItems,
        totalAmount,
        notes,
        saleDate,
      }], { session });

      sale = created[0];
    });

    const result = await Sale.findById(sale._id)
      .populate("items.product", "name sku unit");

    res.status(201).json({
      success: true,
      message: "Sale recorded and stock updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  } finally {
    await session.endSession();
  }
};

const getSales = async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate("items.product", "name sku unit")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: sales.length,
      data: sales,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getSaleById = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate("items.product", "name sku unit");

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: "Sale not found",
      });
    }

    res.json({ success: true, data: sale });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  addSale,
  getSales,
  getSaleById,
};
