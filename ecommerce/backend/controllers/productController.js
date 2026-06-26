const Product = require("../models/Product");

const imageUrl = (req) => (req.file ? `/uploads/${req.file.filename}` : req.body.image || "");

const getProducts = async (req, res) => {
  const products = await Product.getProducts({
    search: req.query.search,
    category: req.query.category,
  });
  res.json(products);
};

const getProduct = async (req, res) => {
  const product = await Product.getProductById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found." });
  res.json(product);
};

const createProduct = async (req, res) => {
  const { title, description, category, price, stock } = req.body;

  if (!title || !description || !category || price === undefined || stock === undefined) {
    return res.status(400).json({ message: "All product fields are required." });
  }

  const productId = await Product.createProduct({
    title,
    description,
    category,
    price,
    stock,
    image: imageUrl(req),
  });
  const product = await Product.getProductById(productId);
  res.status(201).json(product);
};

const updateProduct = async (req, res) => {
  const product = await Product.getProductById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found." });

  await Product.updateProduct(req.params.id, {
    title: req.body.title,
    description: req.body.description,
    category: req.body.category,
    price: req.body.price,
    stock: req.body.stock,
    image: req.file ? `/uploads/${req.file.filename}` : req.body.image || product.image,
  });

  res.json(await Product.getProductById(req.params.id));
};

const deleteProduct = async (req, res) => {
  const product = await Product.getProductById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found." });
  await Product.deleteProduct(req.params.id);
  res.json({ message: "Product deleted successfully." });
};

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };
