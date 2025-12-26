import { verifyToken } from '../config/jwt.config.js';
import { errorResponse } from '../utils/api-response.js';
import { HTTP_STATUS, ERROR_MESSAGES } from '../utils/constants.js';

export const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return errorResponse(res, ERROR_MESSAGES.TOKEN_REQUIRED, HTTP_STATUS.UNAUTHORIZED);
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    next();

  } catch (error) {
    return errorResponse(res, ERROR_MESSAGES.INVALID_TOKEN, HTTP_STATUS.UNAUTHORIZED);
  }
};

export default authenticate;
