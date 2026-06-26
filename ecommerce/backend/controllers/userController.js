const { getAllUsers } = require("../models/User");

const getUsers = async (req, res) => {
  res.json(await getAllUsers());
};

module.exports = { getUsers };
