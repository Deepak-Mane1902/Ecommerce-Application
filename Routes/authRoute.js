
import express from "express";

const authRouter = express.Router();

import {
  testController,
  loginController,
  registerController,
  getProfileController,
  updateProfileController,
} from "../Controllers/authController.js";

import {
  isAdmin,
  requireSign,
} from "../Middlewares/authMiddleware.js";

// Register
authRouter.post(
  "/register",
  (req, res, next) => {
    console.log("REGISTER ROUTE MATCHED");
    console.log("Request body:", {
      ...req.body,
      password: "[HIDDEN]",
    });
    next();
  },
  registerController
);

// Login
authRouter.post("/login", loginController);

// Test route
authRouter.get(
  "/test",
  requireSign,
  isAdmin,
  testController
);

// Get user profile
authRouter.get(
  "/profile",
  requireSign,
  getProfileController
);

// Update user profile
authRouter.put(
  "/profile",
  requireSign,
  updateProfileController
);

export default authRouter;
