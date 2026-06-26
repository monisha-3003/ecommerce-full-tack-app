const db = require("../config/db");

const getCartByUser = async (userId) => {
  const [rows] = await db.execute(
    `SELECT c.id, c.user_id, c.product_id, c.quantity, p.title, p.price, p.stock, p.image
     FROM cart c
     JOIN products p ON p.id = c.product_id
     WHERE c.user_id = ?
     ORDER BY c.id DESC`,
    [userId]
  );
  return rows;
};

const findCartItem = async (userId, productId) => {
  const [rows] = await db.execute("SELECT * FROM cart WHERE user_id = ? AND product_id = ?", [userId, productId]);
  return rows[0];
};

const findCartItemById = async (cartId, userId) => {
  const [rows] = await db.execute(
    `SELECT c.*, p.stock
     FROM cart c
     JOIN products p ON p.id = c.product_id
     WHERE c.id = ? AND c.user_id = ?`,
    [cartId, userId]
  );
  return rows[0];
};

const addCartItem = async (userId, productId, quantity) => {
  const [result] = await db.execute(
    "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)",
    [userId, productId, quantity]
  );
  return result.insertId;
};

const updateCartItem = async (cartId, userId, quantity) => {
  await db.execute("UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?", [quantity, cartId, userId]);
};

const deleteCartItem = async (cartId, userId) => {
  await db.execute("DELETE FROM cart WHERE id = ? AND user_id = ?", [cartId, userId]);
};

const clearUserCart = async (userId) => {
  await db.execute("DELETE FROM cart WHERE user_id = ?", [userId]);
};

module.exports = { getCartByUser, findCartItem, findCartItemById, addCartItem, updateCartItem, deleteCartItem, clearUserCart };
