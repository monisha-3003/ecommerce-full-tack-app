const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createUser, findUserByEmail, findUserById, updateUserProfile } = require("../models/User");

const createToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters." });
  }

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    return res.status(409).json({ message: "Email is already registered." });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const userId = await createUser({ name, email, password: hashedPassword, role: "user" });
  const user = await findUserById(userId);

  res.status(201).json({ user, token: createToken(user) });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = await findUserByEmail(email);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  const safeUser = await findUserById(user.id);
  res.json({ user: safeUser, token: createToken(user) });
};

const profile = async (req, res) => {
  const user = await findUserById(req.user.id);
  res.json(user);
};

const updateProfile = async (req, res) => {
  const { name, email, phone = "", address = "", city = "", postal_code = "" } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required." });
  }

  if (phone && !/^[0-9]{10}$/.test(phone)) {
    return res.status(400).json({ message: "Phone number must be exactly 10 digits." });
  }

  const existingUser = await findUserByEmail(email);
  if (existingUser && existingUser.id !== req.user.id) {
    return res.status(409).json({ message: "Email is already used by another account." });
  }

  await updateUserProfile(req.user.id, { name, email, phone, address, city, postal_code });
  const user = await findUserById(req.user.id);
  res.json(user);
};

module.exports = { register, login, profile, updateProfile };
