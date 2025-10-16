import {
  registerUser,
  authenticateUser,
  getAllUsers,
  updateUserRole,
  deleteUser,
} from "../service/user.service.js";
import {
  validateSignupData,
  validateLoginData,
  validateRoleUpdate,
} from "../../utils/validators.util.js";

export async function signupController(req, res) {
  try {
    // Manual validation
    const validation = validateSignupData(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        msg: "Validation failed",
        errors: validation.errors,
      });
    }

    const { user, token } = await registerUser(req.body);

    res.status(201).json({
      success: true,
      msg: "User registered successfully",
      data: { user, token },
    });
  } catch (error) {
    if (error.message === "EMAIL_EXISTS") {
      return res.status(409).json({
        success: false,
        msg: "Email already exists",
      });
    }

    console.error("Signup error:", error);
    res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
}

export async function loginController(req, res) {
  try {
    // Manual validation
    const validation = validateLoginData(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        msg: "Validation failed",
        errors: validation.errors,
      });
    }

    const { user, token } = await authenticateUser(req.body.email, req.body.password);

    res.status(200).json({
      success: true,
      msg: "Login successful",
      data: { user, token },
    });
  } catch (error) {
    if (error.message === "INVALID_CREDENTIALS") {
      return res.status(401).json({
        success: false,
        msg: "Invalid credentials",
      });
    }

    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

export async function getAllUsersController(req, res) {
  try {
    const users = await getAllUsers();

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    console.error("Get users error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

export async function updateRoleController(req, res) {
  try {
    // Manual validation
    const validation = validateRoleUpdate(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        msg: "Validation failed",
        errors: validation.errors,
      });
    }

    const user = await updateUserRole(req.params.id, req.body.role, req.user.userId);

    res.json({
      success: true,
      msg: "Role updated successfully",
      data: user,
    });
  } catch (error) {
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        msg: "User not found",
      });
    }

    if (error.message === "CANNOT_CHANGE_OWN_ROLE") {
      return res.status(403).json({
        success: false,
        msg: "You cannot change your own role",
      });
    }

    console.error("Update role error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}

export async function deleteUserController(req, res) {
  try {
    await deleteUser(req.params.id, req.user.userId);

    res.json({
      success: true,
      msg: "User deleted successfully",
    });
  } catch (error) {
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        msg: "User not found",
      });
    }

    if (error.message === "CANNOT_DELETE_SELF") {
      return res.status(403).json({
        success: false,
        msg: "You cannot delete yourself",
      });
    }

    console.error("Delete user error:", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
}