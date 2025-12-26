import * as userService from "../services/user.service.js";
import * as authService from "../services/auth.service.js";
import * as distanceService from "../services/distance.service.js";
import { successResponse, errorResponse } from "../utils/api-response.js";
import {
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
} from "../utils/constants.js";

export const createUser = async (req, res) => {
  try {
    const userData = req.validatedBody;

    // Check if user exists
    const existingUser = await userService.findUserByEmail(userData.email);
    if (existingUser) {
      return errorResponse(
        res,
        ERROR_MESSAGES.USER_EXISTS,
        HTTP_STATUS.CONFLICT
      );
    }

    // Create user
    const user = await userService.createUser(userData);

    // Generate token
    const token = authService.createAuthToken(user);

    const responseData = authService.formatUserResponse(user, token);

    return successResponse(
      res,
      SUCCESS_MESSAGES.USER_CREATED,
      responseData,
      HTTP_STATUS.OK
    );
  } catch (error) {
    console.error("Create user error:", error);
    return errorResponse(
      res,
      ERROR_MESSAGES.SERVER_ERROR,
      HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
};

export const changeUsersStatus = async (req, res) => {
  try {
    await userService.toggleAllUsersStatus();
    return successResponse(
      res,
      SUCCESS_MESSAGES.STATUS_CHANGED,
      null,
      HTTP_STATUS.OK
    );
  } catch (error) {
    console.error("Change users status error:", error);
    return errorResponse(
      res,
      ERROR_MESSAGES.SERVER_ERROR,
      HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
};

export const getDistance = async (req, res) => {
  try {
    const { destination_latitude, destination_longitude } = req.validatedBody;

    // Get user coordinates from token
    const { latitude: userLat, longitude: userLon } = req.user;

    // Calculate distance
    const distanceKm = distanceService.calculateDistance(
      userLat,
      userLon,
      destination_latitude,
      destination_longitude
    );

    const formattedDistance = distanceService.formatDistance(distanceKm);

    return successResponse(
      res,
      SUCCESS_MESSAGES.DISTANCE_CALCULATED,
      {
        distance: formattedDistance,
      },
      HTTP_STATUS.OK
    );
  } catch (error) {
    console.error("Get distance error:", error);
    return errorResponse(
      res,
      ERROR_MESSAGES.SERVER_ERROR,
      HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
};

export const getUserListing = async (req, res) => {
  try {
    const { week_number } = req.validatedQuery;

    // Parse week numbers
    const weekDays = week_number.split(",").map((num) => parseInt(num.trim()));

    const responseData = await userService.getUsersByDays(weekDays);

    return successResponse(
      res,
      SUCCESS_MESSAGES.USERS_RETRIEVED,
      responseData,
      HTTP_STATUS.OK
    );
  } catch (error) {
    console.error("Get user listing error:", error);
    return errorResponse(
      res,
      ERROR_MESSAGES.SERVER_ERROR,
      HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
};

export default {
  createUser,
  changeUsersStatus,
  getDistance,
  getUserListing
};
