import express from "express";
import {
  createCompany,
  getCompanies,
  addEmployee,
} from "../controllers/company.controller.js";

import {
  verifyAccessToken,
  verifyAuthorization,
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/",verifyAccessToken,verifyAuthorization("ADMIN"),getCompanies);
router.post("/",verifyAccessToken,verifyAuthorization("ADMIN"),createCompany);
router.put("/:id/add-employee",verifyAccessToken,verifyAuthorization("ADMIN"),addEmployee);

export default router;