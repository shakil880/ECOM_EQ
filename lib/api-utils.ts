/**
 * API Response Handler
 * Standardized response format for all API endpoints
 */

export function successResponse<T>(
  data: T,
  message: string = 'Success',
  statusCode: number = 200
) {
  return {
    success: true,
    data,
    message,
    statusCode,
  };
}

export function errorResponse(
  error: string,
  statusCode: number = 400,
  data: unknown = null
) {
  return {
    success: false,
    error,
    data,
    statusCode,
  };
}

/**
 * Error handling for API routes
 */
export function handleApiError(error: unknown): {
  success: boolean;
  error: string;
  statusCode: number;
} {
  if (error instanceof Error) {
    return {
      success: false,
      error: error.message,
      statusCode: 500,
    };
  }

  return {
    success: false,
    error: 'An unexpected error occurred',
    statusCode: 500,
  };
}
