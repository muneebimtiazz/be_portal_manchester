import express from "express";
import {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";

import {
  verifyAccessToken,
  verifyAuthorization,
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/",verifyAccessToken,verifyAuthorization("ADMIN"),getUsers);
router.post("/",verifyAccessToken,verifyAuthorization("ADMIN"),createUser);
router.put("/:id",verifyAccessToken,verifyAuthorization("ADMIN"),updateUser);
router.delete("/:id",verifyAccessToken,verifyAuthorization("ADMIN"),deleteUser);

export default router;