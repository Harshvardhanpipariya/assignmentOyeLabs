const userService = require("../services/user.service");
const {
  successResponse,
  errorResponse,
} = require("../utils/response");

// GET /users
exports.getAllUsers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const users = await userService.getAllUsers(page, limit);

    return successResponse(
      res,
      200,
      "Users fetched successfully",
      users
    );
  } catch (error) {
    next(error);
  }
};

// GET /users/:id
exports.getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);

    if (!user) {
      return errorResponse(res, 404, "User not found");
    }

    return successResponse(
      res,
      200,
      "User fetched successfully",
      user
    );
  } catch (error) {
    next(error);
  }
};

// POST /users
exports.createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);

    return successResponse(
      res,
      201,
      "User created successfully",
      user
    );
  } catch (error) {
    next(error);
  }
};

// PUT /users/:id
exports.updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(
      req.params.id,
      req.body
    );

    if (!user) {
      return errorResponse(res, 404, "User not found");
    }

    return successResponse(
      res,
      200,
      "User updated successfully",
      user
    );
  } catch (error) {
    next(error);
  }
};

// DELETE /users/:id
exports.deleteUser = async (req, res, next) => {
  try {
    const deleted = await userService.deleteUser(req.params.id);

    if (!deleted) {
      return errorResponse(res, 404, "User not found");
    }

    return successResponse(
      res,
      200,
      "User deleted successfully"
    );
  } catch (error) {
    next(error);
  }
};