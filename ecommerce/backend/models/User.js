const db = require("../config/db");

const createUser = async ({ name, email, password, role = "user" }) => {
  const [result] = await db.execute(
    "INSERT INTO users (name, email, password, role, phone, address, city, postal_code) VALUES (?, ?, ?, ?, '', '', '', '')",
    [name, email, password, role]
  );
  return result.insertId;
};

const findUserByEmail = async (email) => {
  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

const findUserById = async (id) => {
  const [rows] = await db.execute(
    "SELECT id, name, email, role, phone, address, city, postal_code, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
};

const getAllUsers = async () => {
  const [rows] = await db.execute(
    "SELECT id, name, email, role, phone, address, city, postal_code, created_at FROM users ORDER BY created_at DESC"
  );
  return rows;
};

const updateUserProfile = async (id, { name, email, phone, address, city, postal_code }) => {
  await db.execute(
    "UPDATE users SET name = ?, email = ?, phone = ?, address = ?, city = ?, postal_code = ? WHERE id = ?",
    [name, email, phone, address, city, postal_code, id]
  );
};

module.exports = { createUser, findUserByEmail, findUserById, getAllUsers, updateUserProfile };
