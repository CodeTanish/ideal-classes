import Blog from "../model/blog.model.js";

export async function createBlog(blogData, authorId) {
  return await Blog.create({
    ...blogData,
    author: authorId,
  });
}

export async function getAllBlogs(filter = {}) {
  return await Blog.find(filter).populate("author", "fullName email role").sort({ createdAt: -1 });
}

export async function getBlogById(id) {
  return await Blog.findById(id).populate("author", "fullName email role");
}

export async function updateBlog(id, updateData, userId, isOwnershipRequired) {
  const blog = await Blog.findById(id);

  if (!blog) {
    throw new Error("BLOG_NOT_FOUND");
  }

  if (isOwnershipRequired && blog.author.toString() !== userId) {
    throw new Error("NOT_OWNER");
  }

  Object.assign(blog, updateData);
  await blog.save();

  return blog;
}

export async function deleteBlog(id, userId, isOwnershipRequired) {
  const blog = await Blog.findById(id);

  if (!blog) {
    throw new Error("BLOG_NOT_FOUND");
  }

  if (isOwnershipRequired && blog.author.toString() !== userId) {
    throw new Error("NOT_OWNER");
  }

  await blog.deleteOne();
  return blog;
}