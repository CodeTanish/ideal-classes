import express from "express";
import {
  createRequestController,
  getAllRequestsController,
  reviewRequestController,
} from "../controller/request.js";
import { requireAuth } from "../../middleware/auth.middleware.js";
import { requirePermission, PERMISSIONS } from "../../middleware/permission.middleware.js";

const router = express.Router();

router.use(requireAuth);

router.post("/", requirePermission(PERMISSIONS.REQUEST_CREATE), createRequestController);

router.get("/", requirePermission(PERMISSIONS.REQUEST_REVIEW), getAllRequestsController);

router.patch("/:id/review", requirePermission(PERMISSIONS.REQUEST_REVIEW), reviewRequestController);

export default router;