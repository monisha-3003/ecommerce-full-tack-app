const db = require("../config/db");

const getProducts = async ({ search = "", category = "" }) => {
  let sql = "SELECT * FROM products WHERE 1=1";
  const params = [];

  if (search) {
    sql += " AND (title LIKE ? OR description LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }

  if (category) {
    sql += " AND category = ?";
    params.push(category);
  }

  sql += " ORDER BY created_at DESC";
  const [rows] = await db.execute(sql, params);
  return rows;
};

const getProductById = async (id) => {
  const [rows] = await db.execute("SELECT * FROM products WHERE id = ?", [id]);
  return rows[0];
};

const createProduct = async ({ title, description, category, image, price, stock }) => {
  const [result] = await db.execute(
    "INSERT INTO products (title, description, category, image, price, stock) VALUES (?, ?, ?, ?, ?, ?)",
    [title, description, category, image, price, stock]
  );
  return result.insertId;
};

const updateProduct = async (id, { title, description, category, image, price, stock }) => {
  await db.execute(
    "UPDATE products SET title = ?, description = ?, category = ?, image = ?, price = ?, stock = ? WHERE id = ?",
    [title, description, category, image, price, stock, id]
  );
};

const deleteProduct = async (id) => {
  await db.execute("DELETE FROM products WHERE id = ?", [id]);
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
