export const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive'
};

export const DAY_NAMES = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday'
];

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
};

export const ERROR_MESSAGES = {
  USER_EXISTS: 'User with this email already exists',
  INVALID_CREDENTIALS: 'Invalid email or password',
  TOKEN_REQUIRED: 'Authentication token is required',
  INVALID_TOKEN: 'Invalid or expired token',
  USER_NOT_FOUND: 'User not found',
  VALIDATION_FAILED: 'Validation failed',
  SERVER_ERROR: 'Internal server error'
};

export const SUCCESS_MESSAGES = {
  USER_CREATED: 'User created successfully',
  STATUS_CHANGED: 'All users status changed successfully',
  DISTANCE_CALCULATED: 'Distance calculated successfully',
  USERS_RETRIEVED: 'Users retrieved successfully'
};