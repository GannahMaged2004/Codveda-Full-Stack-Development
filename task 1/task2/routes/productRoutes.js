import express from "express";
import { products, setProducts } from "../data/products.js";

const router = express.Router();

const getNextProductId = () => {
  if (products.length === 0) return 1;

  const highestId = Math.max(...products.map((product) => product.id));
  return highestId + 1;
};

const validateProductInput = ({ name, description, price, category, inStock }) => {
  if (!name || typeof name !== "string") {
    return "Product name is required and must be a string.";
  }

  if (!description || typeof description !== "string") {
    return "Product description is required and must be a string.";
  }

  if (price === undefined || typeof price !== "number" || price <= 0) {
    return "Product price is required and must be a positive number.";
  }

  if (!category || typeof category !== "string") {
    return "Product category is required and must be a string.";
  }

  if (inStock !== undefined && typeof inStock !== "boolean") {
    return "Product inStock value must be true or false.";
  }

  return null;
};

// GET all products
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    count: products.length,
    data: products
  });
});

// GET single product by ID
router.get("/:id", (req, res) => {
  const productId = Number(req.params.id);

  if (Number.isNaN(productId)) {
    return res.status(400).json({
      success: false,
      message: "Product ID must be a valid number."
    });
  }

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found."
    });
  }

  res.status(200).json({
    success: true,
    data: product
  });
});

// CREATE product
router.post("/", (req, res) => {
  const validationError = validateProductInput(req.body);

  if (validationError) {
    return res.status(400).json({
      success: false,
      message: validationError
    });
  }

  const { name, description, price, category, inStock } = req.body;

  const newProduct = {
    id: getNextProductId(),
    name: name.trim(),
    description: description.trim(),
    price,
    category: category.trim(),
    inStock: inStock ?? true
  };

  products.push(newProduct);

  res.status(201).json({
    success: true,
    message: "Product created successfully.",
    data: newProduct
  });
});

// UPDATE product
router.put("/:id", (req, res) => {
  const productId = Number(req.params.id);

  if (Number.isNaN(productId)) {
    return res.status(400).json({
      success: false,
      message: "Product ID must be a valid number."
    });
  }

  const productIndex = products.findIndex((item) => item.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Product not found."
    });
  }

  const validationError = validateProductInput(req.body);

  if (validationError) {
    return res.status(400).json({
      success: false,
      message: validationError
    });
  }

  const { name, description, price, category, inStock } = req.body;

  const updatedProduct = {
    id: productId,
    name: name.trim(),
    description: description.trim(),
    price,
    category: category.trim(),
    inStock: inStock ?? products[productIndex].inStock
  };

  products[productIndex] = updatedProduct;

  res.status(200).json({
    success: true,
    message: "Product updated successfully.",
    data: updatedProduct
  });
});

// DELETE product
router.delete("/:id", (req, res) => {
  const productId = Number(req.params.id);

  if (Number.isNaN(productId)) {
    return res.status(400).json({
      success: false,
      message: "Product ID must be a valid number."
    });
  }

  const productExists = products.some((item) => item.id === productId);

  if (!productExists) {
    return res.status(404).json({
      success: false,
      message: "Product not found."
    });
  }

  const remainingProducts = products.filter((item) => item.id !== productId);
  setProducts(remainingProducts);

  res.status(200).json({
    success: true,
    message: "Product deleted successfully."
  });
});

export default router;