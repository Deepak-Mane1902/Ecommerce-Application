
import express from "express";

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

const authRouter = express.Router();

authRouter.post("/register", (req, res, next) => {
  console.log("REGISTER ROUTE MATCHED");
  console.log("Request body:", {
    ...req.body,
    password: "[HIDDEN]",
  });

  next();
}, registerController);
authRouter.post("/login", loginController);

authRouter.get(
  "/test",
  requireSign,
  isAdmin,
  testController
);

router.get("/profile", authMiddleware, getProfileController);
router.put("/profile", authMiddleware, updateProfileController);

export default authRouter;
