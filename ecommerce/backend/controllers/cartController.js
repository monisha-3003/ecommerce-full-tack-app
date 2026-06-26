const Cart = require("../models/Cart");
const { getProductById } = require("../models/Product");

const getCart = async (req, res) => {
  res.json(await Cart.getCartByUser(req.user.id));
};

const addToCart = async (req, res) => {
  const { product_id, quantity = 1 } = req.body;

  if (!product_id || Number(quantity) < 1) {
    return res.status(400).json({ message: "Product and quantity are required." });
  }

  const product = await getProductById(product_id);
  if (!product) return res.status(404).json({ message: "Product not found." });
  if (Number(quantity) > product.stock) return res.status(400).json({ message: "Requested quantity is not in stock." });

  const existing = await Cart.findCartItem(req.user.id, product_id);
  if (existing) {
    const nextQuantity = existing.quantity + Number(quantity);
    if (nextQuantity > product.stock) {
      return res.status(400).json({ message: "Requested quantity is not in stock." });
    }
    await Cart.updateCartItem(existing.id, req.user.id, nextQuantity);
  } else {
    await Cart.addCartItem(req.user.id, product_id, Number(quantity));
  }

  res.status(201).json(await Cart.getCartByUser(req.user.id));
};

const updateCart = async (req, res) => {
  const { quantity } = req.body;
  if (Number(quantity) < 1) return res.status(400).json({ message: "Quantity must be at least 1." });

  const item = await Cart.findCartItemById(req.params.id, req.user.id);
  if (!item) return res.status(404).json({ message: "Cart item not found." });
  if (Number(quantity) > item.stock) return res.status(400).json({ message: "Requested quantity is not in stock." });

  await Cart.updateCartItem(req.params.id, req.user.id, Number(quantity));
  res.json(await Cart.getCartByUser(req.user.id));
};

const removeFromCart = async (req, res) => {
  await Cart.deleteCartItem(req.params.id, req.user.id);
  res.json(await Cart.getCartByUser(req.user.id));
};

module.exports = { getCart, addToCart, updateCart, removeFromCart };
