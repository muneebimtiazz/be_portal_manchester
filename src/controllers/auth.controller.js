import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import {
  createAccessToken,
  createRefreshToken,
} from "../utils/tokens.js";

import {
  setAccessTokenCookie,
  setRefreshTokenCookie,
  clearAuthCookies,
} from "../utils/cookies.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const user = await User.findOne({ email });

    if (!user || !user.password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const payload = { id: user._id, role: user.role };

    const accessToken = createAccessToken(payload);
    const refreshToken = createRefreshToken(payload);

    setAccessTokenCookie(res, accessToken);
    setRefreshTokenCookie(res, refreshToken);

    return res.status(200).json({
      message: "Login Success",
      user: {
        id: user._id,
        fname: user.fname,
        email: user.email,
        role: user.role,
      },
    });
  } catch {
    return res.status(500).json({ message: "Login Failed" });
  }
};

export const logout = async (req, res) => {
  clearAuthCookies(res);
  return res.status(200).json({ message: "Logout Success" });
};

export const refresh = async (req, res) => {
  const token = req.cookies.RefreshToken;

  if (!token) {
    return res.status(401).json({ message: "No RefreshToken" });
  }

  try {
    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

    const newAccessToken = createAccessToken({
      id: decoded.id,
      role: decoded.role,
    });

    setAccessTokenCookie(res, newAccessToken);

    return res.status(200).json({ message: "Token Refreshed" });
  } catch {
    clearAuthCookies(res);
    return res.status(401).json({ message: "Refresh expired or invalid" });
  }
};

export const me = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.status(200).json({ user });
  
};
