// Newsletter Model - Truy vấn CSDL cho bảng newsletter_subscribers

import pool from "../config/database.js";

/**
 * Tìm subscriber theo email
 * @param {string} email - Địa chỉ email
 * @returns {Promise<Object|null>}
 */
export async function findByEmail(email) {
  const [rows] = await pool.query(
    "SELECT id, email, is_active, subscribed_at, unsubscribed_at FROM newsletter_subscribers WHERE email = ?",
    [email.trim().toLowerCase()]
  );
  return rows.length > 0 ? rows[0] : null;
}

/**
 * Đăng ký newsletter (subscribe)
 * Nếu email đã tồn tại nhưng đã hủy đăng ký → kích hoạt lại
 * @param {string} email - Địa chỉ email
 * @returns {Promise<{ subscriber: Object, reactivated: boolean }>}
 */
export async function subscribe(email) {
  const normalizedEmail = email.trim().toLowerCase();

  // Kiểm tra email đã tồn tại chưa
  const existing = await findByEmail(normalizedEmail);

  if (existing) {
    if (existing.is_active) {
      // Email đã đăng ký và đang active
      return { subscriber: existing, reactivated: false, alreadyActive: true };
    }
    // Email đã hủy trước đó → kích hoạt lại
    await pool.query(
      "UPDATE newsletter_subscribers SET is_active = 1, unsubscribed_at = NULL, subscribed_at = CURRENT_TIMESTAMP WHERE id = ?",
      [existing.id]
    );
    const updated = await findByEmail(normalizedEmail);
    return { subscriber: updated, reactivated: true, alreadyActive: false };
  }

  // Tạo mới
  const [result] = await pool.query(
    "INSERT INTO newsletter_subscribers (email) VALUES (?)",
    [normalizedEmail]
  );

  const [rows] = await pool.query(
    "SELECT id, email, is_active, subscribed_at, unsubscribed_at FROM newsletter_subscribers WHERE id = ?",
    [result.insertId]
  );

  return { subscriber: rows[0], reactivated: false, alreadyActive: false };
}

/**
 * Hủy đăng ký newsletter (unsubscribe)
 * @param {string} email - Địa chỉ email
 * @returns {Promise<boolean>} - true nếu hủy thành công
 */
export async function unsubscribe(email) {
  const normalizedEmail = email.trim().toLowerCase();
  const [result] = await pool.query(
    "UPDATE newsletter_subscribers SET is_active = 0, unsubscribed_at = CURRENT_TIMESTAMP WHERE email = ? AND is_active = 1",
    [normalizedEmail]
  );
  return result.affectedRows > 0;
}
