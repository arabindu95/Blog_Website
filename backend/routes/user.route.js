import express from "express";
import {
  login,
  logout,
  register,
  uploadProfileImage,
} from "../controllers/user.controller.js";
import { upload } from "../middleware/multer.js";
const router = express.Router();

router.post("/signup", register);
router.post("/login", login);
router.post("/logout", logout);
router.post(
  "/upload_profile",
  upload.single("profileImage"),
  uploadProfileImage,
);

export default router;
