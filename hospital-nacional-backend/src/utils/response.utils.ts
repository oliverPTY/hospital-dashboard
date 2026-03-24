export function successResponse<T>(data: T, message = 'Success') {
  return {
    statusCode: 200,
    message,
    data,
  };
}
