import pool from "../config/database.js";

export async function findAll() {
  const [rows] = await pool.query(
    "SELECT id, name, created_at FROM tags ORDER BY name ASC"
  );
  return rows;
}

export async function findById(id) {
  const [rows] = await pool.query(
    "SELECT id, name, created_at FROM tags WHERE id = ?",
    [id]
  );
  return rows.length > 0 ? rows[0] : null;
}

export async function findByName(name) {
  const [rows] = await pool.query(
    "SELECT id, name, created_at FROM tags WHERE name = ?",
    [name.trim()]
  );
  return rows.length > 0 ? rows[0] : null;
}

export async function create(data) {
  const { name } = data;
  const [result] = await pool.query("INSERT INTO tags (name) VALUES (?)", [
    name.trim(),
  ]);
  return findById(result.insertId);
}

export async function update(id, data) {
  if (data.name !== undefined) {
    await pool.query("UPDATE tags SET name = ? WHERE id = ?", [
      data.name.trim(),
      id,
    ]);
  }
  return findById(id);
}

export async function remove(id) {
  const [result] = await pool.query("DELETE FROM tags WHERE id = ?", [id]);
  return result.affectedRows > 0;
}
