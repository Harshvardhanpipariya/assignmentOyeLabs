const User = require("../models/user.model");

// Get all users with pagination
exports.getAllUsers = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;

  const { count, rows } = await User.findAndCountAll({
    limit,
    offset,
    order: [["id", "ASC"]],
  });

  return {
    totalUsers: count,
    totalPages: Math.ceil(count / limit),
    currentPage: page,
    users: rows,
  };
};

// Get user by ID
exports.getUserById = async (id) => {
  return await User.findByPk(id);
};

// Create a new user
exports.createUser = async (userData) => {
  return await User.create(userData);
};

// Update a user
exports.updateUser = async (id, userData) => {
  const user = await User.findByPk(id);

  if (!user) {
    return null;
  }

  await user.update(userData);

  return user;
};

// Delete a user
exports.deleteUser = async (id) => {
  const user = await User.findByPk(id);

  if (!user) {
    return null;
  }

  await user.destroy();

  return true;
};