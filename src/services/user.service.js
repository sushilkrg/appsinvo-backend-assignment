import User from "../models/user.model.js";
import { USER_STATUS, DAY_NAMES } from "../utils/constants.js";

export const createUser = async (userData) => {
  const user = await User.create({
    ...userData,
    status: USER_STATUS.ACTIVE,
  });
  return user;
};

export const findUserByEmail = async (email) => {
  return await User.findOne({ email });
};

export const toggleAllUsersStatus = async () => {
  await User.updateMany(
    {},
    [
      {
        $set: {
          status: {
            $cond: {
              if: { $eq: ["$status", USER_STATUS.ACTIVE] },
              then: USER_STATUS.INACTIVE,
              else: USER_STATUS.ACTIVE,
            },
          },
        },
      },
    ],
    { updatePipeline: true }
  );
};

export const getUsersByDays = async (weekDays) => {
  // Optimized aggregation pipeline for large datasets
  const users = await User.aggregate([
    {
      $match: {
        registrationDay: { $in: weekDays },
      },
    },
    {
      $project: {
        name: 1,
        email: 1,
        registrationDay: 1,
        _id: 0,
      },
    },
    {
      $group: {
        _id: "$registrationDay",
        users: {
          $push: {
            name: "$name",
            email: "$email",
          },
        },
      },
    },
    {
      $sort: { _id: 1 },
    },
  ]);

  return formatUsersByDays(users, weekDays);
};

const formatUsersByDays = (users, weekDays) => {
  const responseData = {};

  weekDays.forEach((day) => {
    const dayName = DAY_NAMES[day];
    const dayData = users.find((u) => u._id === day);
    responseData[dayName] = dayData ? dayData.users : [];
  });

  return responseData;
};

export default {
  createUser,
  findUserByEmail,
  toggleAllUsersStatus,
  getUsersByDays,
};
