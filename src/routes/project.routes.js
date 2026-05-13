import express from "express";
import {
  createProject,
  getProjects,
  addMember,
} from "../controllers/project.controller.js";

import {
  verifyAccessToken,
  verifyAuthorization,
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/",verifyAccessToken,verifyAuthorization("ADMIN"),getProjects);
router.post("/",verifyAccessToken,verifyAuthorization("ADMIN"),createProject);
router.put("/:id/add-member",verifyAccessToken,verifyAuthorization("ADMIN"),addMember);

export default router;