import express from "express";
import {
  getAllUsersController,
  updateRoleController,
  deleteUserController,
} from "../controller/user.js";
import { requireAuth } from "../../middleware/auth.middleware.js";
import { requirePermission, PERMISSIONS } from "../../middleware/permission.middleware.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", requirePermission(PERMISSIONS.USER_READ_ALL), getAllUsersController);

router.patch("/:id/role", requirePermission(PERMISSIONS.USER_UPDATE_ROLE), updateRoleController);

router.delete("/:id", requirePermission(PERMISSIONS.USER_DELETE), deleteUserController);

export default router;