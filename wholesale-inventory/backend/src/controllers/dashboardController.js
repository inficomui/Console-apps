
const Product = require("../models/Product");
const Category = require("../models/Category");
const Supplier = require("../models/Supplier");
const Purchase = require("../models/Purchase");
const Sale = require("../models/Sale");

const getDashboard = async (req, res) => {
  try {
    const lowStockThreshold = Number(req.query.threshold ?? 10);

    if (!Number.isFinite(lowStockThreshold) || lowStockThreshold < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid stock threshold",
      });
    }

    const [
      totalProducts,
      totalCategories,
      totalSuppliers,
      stockSummary,
      lowStockProducts,
      purchaseSummary,
      salesSummary,
      recentSales,
      recentPurchases,
    ] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      Supplier.countDocuments(),

      Product.aggregate([
        {
          $group: {
            _id: null,
            totalQuantity: { $sum: "$quantity" },
            stockPurchaseValue: {
              $sum: { $multiply: ["$quantity", "$purchasePrice"] },
            },
            stockSellingValue: {
              $sum: { $multiply: ["$quantity", "$sellingPrice"] },
            },
          },
        },
      ]),

      Product.countDocuments({
        quantity: { $lte: lowStockThreshold },
      }),

      Purchase.aggregate([
        {
          $group: {
            _id: null,
            totalPurchases: { $sum: "$totalAmount" },
            purchaseCount: { $sum: 1 },
          },
        },
      ]),

      Sale.aggregate([
        {
          $group: {
            _id: null,
            totalSales: { $sum: "$totalAmount" },
            salesCount: { $sum: 1 },
          },
        },
      ]),

      Sale.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("items.product", "name sku"),

      Purchase.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("supplier", "name"),
    ]);

    const stock = stockSummary[0] || {};
    const purchases = purchaseSummary[0] || {};
    const sales = salesSummary[0] || {};

    res.json({
      success: true,
      data: {
        counts: {
          totalProducts,
          totalCategories,
          totalSuppliers,
          lowStockProducts,
        },
        stock: {
          totalQuantity: stock.totalQuantity || 0,
          stockPurchaseValue: stock.stockPurchaseValue || 0,
          stockSellingValue: stock.stockSellingValue || 0,
        },
        purchases: {
          totalPurchases: purchases.totalPurchases || 0,
          purchaseCount: purchases.purchaseCount || 0,
        },
        sales: {
          totalSales: sales.totalSales || 0,
          salesCount: sales.salesCount || 0,
        },
        recentSales,
        recentPurchases,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getDashboard };
