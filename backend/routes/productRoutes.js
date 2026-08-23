const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.get("/products", getProducts);

router.get("/products/:id", getProductById);

router.post("/products", upload.single("image"), createProduct);

router.put("/products/:id", upload.single("image"), updateProduct);

router.delete("/products/:id", deleteProduct);

module.exports = router;
