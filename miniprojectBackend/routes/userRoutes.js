import express from "express";
import { registerUser, loginUser, getUserProfile, deleteUser } from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile); // protected route
router.delete("/profile", protect, deleteUser);

export default router;
