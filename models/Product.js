const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: String,
  productCode: String,
  supplierName: String,
  quantity: Number,
  unitPrice: Number,
  category: String
});

module.exports = mongoose.model("Product", productSchema);