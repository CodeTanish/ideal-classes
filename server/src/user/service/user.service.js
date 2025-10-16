import User from "../model/user.model.js";
import { hashPassword } from "../../utils/password.util.js";
import { generateToken } from "../../utils/jwt.util.js";

export async function registerUser(userData) {
  const existing = await User.findOne({ email: userData.email });
  if (existing) {
    throw new Error("EMAIL_EXISTS");
  }

  const hashedPassword = await hashPassword(userData.password);

  const user = await User.create({
    fullName: {
      firstName: userData.firstName,
      lastName: userData.lastName || "",
    },
    email: userData.email,
    password: hashedPassword,
    role: "USER",
  });

  const token = generateToken(user);
  return { user, token };
}

export async function authenticateUser(email, password) {
  const user = await User.findOne({ email }).select("+password");

  if (!user || !user.isActive) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const isValid = await user.comparePassword(password);

  if (!isValid) {
    throw new Error("INVALID_CREDENTIALS");
  }

  user.password = undefined;
  const token = generateToken(user);

  return { user, token };
}

export async function getAllUsers() {
  return await User.find().select("-password");
}

export async function updateUserRole(userId, role, adminId) {
  if (userId === adminId) {
    throw new Error("CANNOT_CHANGE_OWN_ROLE");
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: { role } },
    { new: true, runValidators: true }
  );

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  return user;
}

export async function deleteUser(userId, adminId) {
  if (userId === adminId) {
    throw new Error("CANNOT_DELETE_SELF");
  }

  const user = await User.findByIdAndDelete(userId);

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  return user;
}