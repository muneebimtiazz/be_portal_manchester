import express from "express";
import {
  login,
  refresh,
  logout,
  me,
} from "../controllers/auth.controller.js";

import { verifyAccessToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/login", login);
router.post("/refresh", refresh);
router.post("/logout", logout);
router.get("/me", verifyAccessToken, me);

export default router;