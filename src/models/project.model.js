import pool from "../config/database.js";

export async function findAll() {
  const [projects] = await pool.query(
    `SELECT id, title, description, thumbnail_url, demo_url, source_url, created_at, updated_at
     FROM projects
     ORDER BY created_at DESC`
  );

  for (const project of projects) {
    const [tags] = await pool.query(
      `SELECT t.id, t.name
       FROM tags t
       INNER JOIN project_tags pt ON t.id = pt.tag_id
       WHERE pt.project_id = ?`,
      [project.id]
    );
    project.tags = tags;
  }

  return projects;
}

export async function findById(id) {
  const [rows] = await pool.query(
    `SELECT id, title, description, thumbnail_url, demo_url, source_url, created_at, updated_at
     FROM projects WHERE id = ?`,
    [id]
  );

  if (rows.length === 0) return null;

  const project = rows[0];

  const [tags] = await pool.query(
    `SELECT t.id, t.name
     FROM tags t
     INNER JOIN project_tags pt ON t.id = pt.tag_id
     WHERE pt.project_id = ?`,
    [project.id]
  );
  project.tags = tags;

  return project;
}

export async function create(data) {
  const {
    title,
    description = null,
    thumbnail_url = null,
    demo_url = null,
    source_url = null,
    tag_ids = [],
  } = data;

  const [result] = await pool.query(
    `INSERT INTO projects (title, description, thumbnail_url, demo_url, source_url)
     VALUES (?, ?, ?, ?, ?)`,
    [title.trim(), description, thumbnail_url, demo_url, source_url]
  );

  const projectId = result.insertId;

  if (tag_ids.length > 0) {
    const tagValues = tag_ids.map((tagId) => [projectId, tagId]);
    await pool.query(
      "INSERT INTO project_tags (project_id, tag_id) VALUES ?",
      [tagValues]
    );
  }

  return findById(projectId);
}

export async function update(id, data) {
  const fields = [];
  const values = [];

  if (data.title !== undefined) {
    fields.push("title = ?");
    values.push(data.title.trim());
  }
  if (data.description !== undefined) {
    fields.push("description = ?");
    values.push(data.description);
  }
  if (data.thumbnail_url !== undefined) {
    fields.push("thumbnail_url = ?");
    values.push(data.thumbnail_url);
  }
  if (data.demo_url !== undefined) {
    fields.push("demo_url = ?");
    values.push(data.demo_url);
  }
  if (data.source_url !== undefined) {
    fields.push("source_url = ?");
    values.push(data.source_url);
  }

  if (fields.length > 0) {
    values.push(id);
    await pool.query(
      `UPDATE projects SET ${fields.join(", ")} WHERE id = ?`,
      values
    );
  }

  if (data.tag_ids !== undefined) {
    await pool.query("DELETE FROM project_tags WHERE project_id = ?", [id]);
    if (data.tag_ids.length > 0) {
      const tagValues = data.tag_ids.map((tagId) => [id, tagId]);
      await pool.query(
        "INSERT INTO project_tags (project_id, tag_id) VALUES ?",
        [tagValues]
      );
    }
  }

  return findById(id);
}

export async function remove(id) {
  const [result] = await pool.query("DELETE FROM projects WHERE id = ?", [id]);
  return result.affectedRows > 0;
}
