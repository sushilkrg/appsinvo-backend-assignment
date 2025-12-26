import { generateToken } from '../config/jwt.config.js';

export const createAuthToken = (user) => {
  return generateToken({
    id: user._id,
    email: user.email,
    latitude: user.latitude,
    longitude: user.longitude
  });
};

export const formatUserResponse = (user, token) => {
  return {
    name: user.name,
    email: user.email,
    address: user.address,
    latitude: user.latitude,
    longitude: user.longitude,
    status: user.status,
    registered_at: user.registeredAt,
    token
  };
};

export default {
  createAuthToken,
  formatUserResponse
};
