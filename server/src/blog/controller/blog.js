import {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../service/blog.service.js";
import { validateBlogData } from "../../utils/validators.util.js";

export async function createBlogController(req, res) {
  try {
    const validation = validateBlogData(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        msg: "Validation failed",
        errors: validation.errors,
      });
    }

    const blog = await createBlog(req.body, req.user.userId);

    res.status(201).json({
      success: true,
      msg: "Blog created successfully",
      data: blog,
    });
  } catch (error) {
    console.error("Create blog error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

export async function getAllBlogsController(req, res) {
  try {
    const blogs = await getAllBlogs();

    res.json({
      success: true,
      data: blogs,
    });
  } catch (error) {
    console.error("Get blogs error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

export async function getBlogByIdController(req, res) {
  try {
    const blog = await getBlogById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }

    res.json({
      success: true,
      data: blog,
    });
  } catch (error) {
    console.error("Get blog error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

export async function updateBlogController(req, res) {
  try {
    // Manual validation
    const validation = validateBlogData(req.body, true); // isUpdate = true
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        msg: "Validation failed",
        errors: validation.errors,
      });
    }

    const blog = await updateBlog(
      req.params.id,
      req.body,
      req.user.userId,
      req.ownershipRequired
    );

    res.json({
      success: true,
      msg: "Blog updated successfully",
      data: blog,
    });
  } catch (error) {
    if (error.message === "BLOG_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }

    if (error.message === "NOT_OWNER") {
      return res.status(403).json({
        success: false,
        msg: "You can only update your own blogs",
      });
    }

    console.error("Update blog error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

export async function deleteBlogController(req, res) {
  try {
    await deleteBlog(req.params.id, req.user.userId, req.ownershipRequired);

    res.json({
      success: true,
      msg: "Blog deleted successfully",
    });
  } catch (error) {
    if (error.message === "BLOG_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        msg: "Blog not found",
      });
    }

    if (error.message === "NOT_OWNER") {
      return res.status(403).json({
        success: false,
        msg: "You can only delete your own blogs",
      });
    }

    console.error("Delete blog error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}