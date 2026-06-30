const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const validateUser = require("../middleware/validate.middleware");
const authenticateUser = require("../middleware/auth.middleware");

// Get all users (Pagination)
router.get("/", authenticateUser, userController.getAllUsers);

// Get user by ID
router.get("/:id", authenticateUser, userController.getUserById);

// Create user
router.post("/", authenticateUser, validateUser, userController.createUser);

// Update user
router.put("/:id", authenticateUser, validateUser, userController.updateUser);

// Delete user
router.delete("/:id", authenticateUser, userController.deleteUser);

module.exports = router;