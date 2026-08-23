const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

router.get("/categories", getCategories);

router.get("/categories/:id", getCategoryById);

router.post("/categories", upload.single("image"), createCategory);

router.put("/categories/:id", upload.single("image"), updateCategory);

router.delete("/categories/:id", deleteCategory);

module.exports = router;
