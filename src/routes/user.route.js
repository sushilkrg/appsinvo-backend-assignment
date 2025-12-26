import express from 'express';
import * as userController from '../controllers/user.controller.js';
import { validate, validateQuery } from '../middlewares/validation.middleware.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import {
  createUserSchema,
  getDistanceSchema,
  getUserListingSchema
} from '../utils/validators.js';

const router = express.Router();

router.post('/create', validate(createUserSchema), userController.createUser);
router.put('/change-status', authenticate, userController.changeUsersStatus);
router.post('/get-distance', authenticate, validate(getDistanceSchema), userController.getDistance);
router.get('/listing', authenticate, validateQuery(getUserListingSchema), userController.getUserListing);

export default router;
