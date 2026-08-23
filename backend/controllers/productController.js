const Product = require("../models/Product");

// CREATE PRODUCT
const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      gender,
      price,
      discount,
      stock,
      is_popular,
      is_new_arrival,
    } = req.body || {};

    if (!name || !description || !category || price === undefined) {
      return res.status(400).json({
        message: "Name, description, category and price are required",
      });
    }

    const product = await Product.create({
      name,
      description,
      category,
      gender: gender || "unisex",
      price,
      discount: discount || 0,
      stock: stock || 0,

      is_popular: is_popular === true || is_popular === "true",

      is_new_arrival: is_new_arrival === true || is_new_arrival === "true",

      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    const populatedProduct = await product.populate("category");

    res.status(201).json({
      message: "Product created successfully",
      product: populatedProduct,
    });
  } catch (error) {
    console.error("Create product error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category")
      .sort({ createdAt: -1 });

    res.status(200).json({
      products,
    });
  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET SINGLE PRODUCT
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("Get product error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

//UPDATE PRODUCT

const updateProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      gender,
      price,
      discount,
      stock,
      is_popular,
      is_new_arrival,
    } = req.body || {};

    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category;
    if (gender !== undefined) updateData.gender = gender;
    if (price !== undefined) updateData.price = price;
    if (stock !== undefined) updateData.stock = stock;
    if (discount !== undefined) updateData.discount = discount;

    if (is_popular !== undefined) {
      updateData.is_popular = is_popular === true || is_popular === "true";
    }

    if (is_new_arrival !== undefined) {
      updateData.is_new_arrival =
        is_new_arrival === true || is_new_arrival === "true";
    }

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).populate("category");

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("Update product error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Delete product error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
