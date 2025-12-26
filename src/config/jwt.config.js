import jwt from "jsonwebtoken";
import { config } from "./env.config.js";

export const generateToken = (payload) => {
  return jwt.sign(
    {
      id: payload.id,
      email: payload.email,
      latitude: payload.latitude,
      longitude: payload.longitude,
    },
    config.jwt.secret,
    { expiresIn: config.jwt.expire }
  );
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.secret);
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
};

export default {
  generateToken,
  verifyToken
};
