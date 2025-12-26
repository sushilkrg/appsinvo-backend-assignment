import { HTTP_STATUS } from './constants.js';

export const successResponse = (res, message = '', data = null, statusCode = HTTP_STATUS.OK) => {
  const response = {
    status_code: statusCode.toString(),
    message
  };

  if (data !== null) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
};

export const errorResponse = (res, message = 'An error occurred', statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR) => {
  return res.status(statusCode).json({
    status_code: statusCode.toString(),
    message
  });
};

export const validationErrorResponse = (res, errors) => {
  return res.status(HTTP_STATUS.BAD_REQUEST).json({
    status_code: HTTP_STATUS.BAD_REQUEST.toString(),
    message: 'Validation failed',
    errors
  });
};

export default {
  successResponse,
  errorResponse,
  validationErrorResponse
};
