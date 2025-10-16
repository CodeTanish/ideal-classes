import express from "express";
import authRoutes from "../src/auth/router/auth.routes.js";
import userRoutes from "../src/user/router/user.routes.js";
import blogRoutes from "../src/blog/router/blog.route.js"
import requestRoutes from "../src/request/router/request.routes.js"


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/requests", requestRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    msg: "Something went wrong!",
  });
});

export default app