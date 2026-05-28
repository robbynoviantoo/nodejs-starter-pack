export function successResponse<T>(data: T, message = 'Success') {
  return {
    success: true,
    message,
    data
  };
}

export function paginatedResponse<T>(data: T, meta: unknown, message = 'Success') {
  return {
    success: true,
    message,
    data,
    meta
  };
}
