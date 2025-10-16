import express from "express";
import {
  createBlogController,
  getAllBlogsController,
  getBlogByIdController,
  updateBlogController,
  deleteBlogController,
} from "../controller/blog.js";
import { requireAuth } from "../../middleware/auth.middleware.js";
import {
  requirePermission,
  canModifyResource,
  PERMISSIONS,
} from "../../middleware/permission.middleware.js";

const router = express.Router();

router.get("/", getAllBlogsController);
router.get("/:id", getBlogByIdController);

router.use(requireAuth);

router.post("/", requirePermission(PERMISSIONS.BLOG_CREATE), createBlogController);

router.patch(
  "/:id",
  canModifyResource(PERMISSIONS.BLOG_UPDATE_OWN, PERMISSIONS.BLOG_UPDATE_ALL),
  updateBlogController
);

router.delete(
  "/:id",
  canModifyResource(PERMISSIONS.BLOG_DELETE_OWN, PERMISSIONS.BLOG_DELETE_ALL),
  deleteBlogController
);

export default router;