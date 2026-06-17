// Response Helper - Chuẩn hóa format JSON response

/**
 * Gửi response thành công
 * @param {Object} res - Express response object
 * @param {*} data - Dữ liệu trả về
 * @param {string} message - Thông báo
 * @param {number} statusCode - HTTP status code (mặc định 200)
 */
export function sendSuccess(res, data, message = "Success", statusCode = 200) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

/**
 * Gửi response thành công với phân trang
 * @param {Object} res - Express response object
 * @param {Array} data - Danh sách dữ liệu
 * @param {Object} pagination - Thông tin phân trang { page, limit, total, totalPages }
 */
export function sendPaginated(res, data, pagination) {
  return res.status(200).json({
    success: true,
    data,
    pagination,
  });
}

/**
 * Gửi response lỗi
 * @param {Object} res - Express response object
 * @param {string} code - Mã lỗi (e.g. VALIDATION_ERROR, NOT_FOUND)
 * @param {string} message - Thông báo lỗi
 * @param {number} statusCode - HTTP status code (mặc định 500)
 */
export function sendError(res, code, message, statusCode = 500) {
  return res.status(statusCode).json({
    success: false,
    error: {
      code,
      message,
    },
  });
}
