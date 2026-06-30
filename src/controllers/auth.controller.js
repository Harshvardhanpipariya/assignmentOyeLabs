const authService = require("../services/auth.service");
const {
  successResponse,
  errorResponse,
} = require("../utils/response");

// Register
exports.register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);

    return successResponse(
      res,
      201,
      "User registered successfully",
      user
    );
  } catch (error) {
    return errorResponse(
      res,
      400,
      error.message
    );
  }
};

// Login
exports.login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body);

    return successResponse(
      res,
      200,
      "Login successful",
      result
    );
  } catch (error) {
    return errorResponse(
      res,
      401,
      error.message
    );
  }
};