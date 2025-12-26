import Joi from "joi";

export const createUserSchema = Joi.object({
  name: Joi.string().min(2).max(100).required().trim().messages({
    "string.empty": "Name is required",
    "string.min": "Name must be at least 2 characters",
    "any.required": "Name is required",
  }),

  email: Joi.string().email().required().lowercase().trim().messages({
    "string.empty": "Email is required",
    "string.email": "Please provide a valid email",
    "any.required": "Email is required",
  }),

  password: Joi.string().min(6).max(100).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 6 characters",
    "any.required": "Password is required",
  }),

  address: Joi.string().min(5).max(500).required().trim().messages({
    "string.empty": "Address is required",
    "any.required": "Address is required",
  }),

  latitude: Joi.number().min(-90).max(90).required().messages({
    "number.base": "Latitude must be a number",
    "number.min": "Latitude must be between -90 and 90",
    "number.max": "Latitude must be between -90 and 90",
    "any.required": "Latitude is required",
  }),

  longitude: Joi.number().min(-180).max(180).required().messages({
    "number.base": "Longitude must be a number",
    "number.min": "Longitude must be between -180 and 180",
    "number.max": "Longitude must be between -180 and 180",
    "any.required": "Longitude is required",
  }),
});

export const getDistanceSchema = Joi.object({
  destination_latitude: Joi.number().min(-90).max(90).required().messages({
    "any.required": "Destination latitude is required",
  }),

  destination_longitude: Joi.number().min(-180).max(180).required().messages({
    "any.required": "Destination longitude is required",
  }),
});

export const getUserListingSchema = Joi.object({
  week_number: Joi.string()
    .pattern(/^[0-6](,[0-6])*$/)
    .required()
    .messages({
      "string.pattern.base":
        'Week number must be comma-separated values from 0-6 (e.g., "0,1,2")',
      "any.required": "Week number is required",
    }),
});

export default {
  createUserSchema,
  getDistanceSchema,
  getUserListingSchema,
};
