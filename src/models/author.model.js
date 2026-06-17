// Author Model - Truy vấn CSDL cho bảng authors

import pool from "../config/database.js";

/**
 * Lấy tất cả tác giả
 * @returns {Promise<Array>} - Danh sách tác giả
 */
export async function findAll() {
  const [rows] = await pool.query(
    "SELECT id, name, avatar_url, created_at, updated_at FROM authors ORDER BY id ASC"
  );
  return rows;
}

/**
 * Tìm tác giả theo ID
 * @param {number} id - ID tác giả
 * @returns {Promise<Object|null>} - Tác giả hoặc null
 */
export async function findById(id) {
  const [rows] = await pool.query(
    "SELECT id, name, avatar_url, created_at, updated_at FROM authors WHERE id = ?",
    [id]
  );
  return rows.length > 0 ? rows[0] : null;
}

/**
 * Tạo tác giả mới
 * @param {Object} data - { name, avatar_url }
 * @returns {Promise<Object>} - Tác giả vừa tạo
 */
export async function create(data) {
  const { name, avatar_url = null } = data;
  const [result] = await pool.query(
    "INSERT INTO authors (name, avatar_url) VALUES (?, ?)",
    [name.trim(), avatar_url]
  );
  return findById(result.insertId);
}

/**
 * Cập nhật tác giả
 * @param {number} id - ID tác giả
 * @param {Object} data - { name?, avatar_url? }
 * @returns {Promise<Object|null>} - Tác giả đã cập nhật hoặc null
 */
export async function update(id, data) {
  const fields = [];
  const values = [];

  if (data.name !== undefined) {
    fields.push("name = ?");
    values.push(data.name.trim());
  }
  if (data.avatar_url !== undefined) {
    fields.push("avatar_url = ?");
    values.push(data.avatar_url);
  }

  if (fields.length === 0) return findById(id);

  values.push(id);
  await pool.query(
    `UPDATE authors SET ${fields.join(", ")} WHERE id = ?`,
    values
  );
  return findById(id);
}

/**
 * Xóa tác giả theo ID
 * @param {number} id - ID tác giả
 * @returns {Promise<boolean>} - true nếu xóa thành công
 */
export async function remove(id) {
  const [result] = await pool.query("DELETE FROM authors WHERE id = ?", [id]);
  return result.affectedRows > 0;
}
