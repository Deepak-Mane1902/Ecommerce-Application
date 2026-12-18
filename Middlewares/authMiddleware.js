
import jwt from "jsonwebtoken";
import userModel from "../Models/userModel.js";

// Verify user authentication
export const requireSign = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Authorization token is required",
      });
    }

    // Supports both "Bearer token" and plain token
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded._id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    req.user = user;
    next();

  } catch (error) {
    console.error("Authentication Error:", error);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token",
    });
  }
};

// Admin authorization
export const isAdmin = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (Number(req.user.role) !== 1) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized Access: Admin only",
      });
    }

    next();

  } catch (error) {
    console.error("Admin Authorization Error:", error);

    return res.status(500).json({
      success: false,
      message: "Authorization failed",
    });
  }
};
