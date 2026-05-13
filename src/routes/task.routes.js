import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  updateTaskStatus,
} from "../controllers/task.controller.js";

import {
  verifyAccessToken,
  verifyAuthorization,
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/",verifyAccessToken,verifyAuthorization("ADMIN"),getTasks);
router.post("/",verifyAccessToken,verifyAuthorization("ADMIN"),createTask);
router.put("/:id",verifyAccessToken,verifyAuthorization("ADMIN"),updateTask);
// router.get("/my",verifyAccessToken,getMyTasks);
router.patch("/:id/status",verifyAccessToken,updateTaskStatus);

export default router;