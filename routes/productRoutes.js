const express = require("express");
const router = express.Router();

const { getProducts, addProduct, updateProduct } = require("../controllers/productController");

router.get("/products", getProducts);
router.post("/products", addProduct);
router.put("/products/:id", updateProduct);

module.exports = router;