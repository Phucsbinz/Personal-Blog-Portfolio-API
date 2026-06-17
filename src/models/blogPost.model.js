import pool from "../config/database.js";

export async function findAll({ page = 1, limit = 6, tag = null }) {
  const offset = (page - 1) * limit;
  let countQuery = "";
  let dataQuery = "";
  const params = [];
  const countParams = [];

  if (tag) {
    countQuery = `
      SELECT COUNT(DISTINCT bp.id) AS total
      FROM blog_posts bp
      INNER JOIN blog_post_tags bpt ON bp.id = bpt.blog_post_id
      INNER JOIN tags t ON bpt.tag_id = t.id
      WHERE bp.is_published = 1 AND t.name = ?
    `;
    countParams.push(tag);

    dataQuery = `
      SELECT DISTINCT bp.id, bp.title, bp.slug, bp.summary, bp.thumbnail_url,
             bp.is_featured, bp.published_at, bp.author_id,
             a.name AS author_name, a.avatar_url AS author_avatar_url
      FROM blog_posts bp
      INNER JOIN authors a ON bp.author_id = a.id
      INNER JOIN blog_post_tags bpt ON bp.id = bpt.blog_post_id
      INNER JOIN tags t ON bpt.tag_id = t.id
      WHERE bp.is_published = 1 AND t.name = ?
      ORDER BY bp.published_at DESC
      LIMIT ? OFFSET ?
    `;
    params.push(tag, limit, offset);
  } else {
    countQuery = `
      SELECT COUNT(*) AS total FROM blog_posts WHERE is_published = 1
    `;

    dataQuery = `
      SELECT bp.id, bp.title, bp.slug, bp.summary, bp.thumbnail_url,
             bp.is_featured, bp.published_at, bp.author_id,
             a.name AS author_name, a.avatar_url AS author_avatar_url
      FROM blog_posts bp
      INNER JOIN authors a ON bp.author_id = a.id
      WHERE bp.is_published = 1
      ORDER BY bp.published_at DESC
      LIMIT ? OFFSET ?
    `;
    params.push(limit, offset);
  }

  const [[{ total }]] = await pool.query(countQuery, countParams);
  const [posts] = await pool.query(dataQuery, params);

  for (const post of posts) {
    post.author = {
      id: post.author_id,
      name: post.author_name,
      avatar_url: post.author_avatar_url,
    };
    delete post.author_id;
    delete post.author_name;
    delete post.author_avatar_url;

    const [tags] = await pool.query(
      `SELECT t.id, t.name
       FROM tags t
       INNER JOIN blog_post_tags bpt ON t.id = bpt.tag_id
       WHERE bpt.blog_post_id = ?`,
      [post.id]
    );
    post.tags = tags;
  }

  return { posts, total };
}

export async function findFeatured(limit = 4) {
  const [posts] = await pool.query(
    `SELECT bp.id, bp.title, bp.slug, bp.summary, bp.thumbnail_url,
            bp.is_featured, bp.published_at, bp.author_id,
            a.name AS author_name, a.avatar_url AS author_avatar_url
     FROM blog_posts bp
     INNER JOIN authors a ON bp.author_id = a.id
     WHERE bp.is_published = 1 AND bp.is_featured = 1
     ORDER BY bp.published_at DESC
     LIMIT ?`,
    [limit]
  );

  for (const post of posts) {
    post.author = {
      id: post.author_id,
      name: post.author_name,
      avatar_url: post.author_avatar_url,
    };
    delete post.author_id;
    delete post.author_name;
    delete post.author_avatar_url;

    const [tags] = await pool.query(
      `SELECT t.id, t.name
       FROM tags t
       INNER JOIN blog_post_tags bpt ON t.id = bpt.tag_id
       WHERE bpt.blog_post_id = ?`,
      [post.id]
    );
    post.tags = tags;
  }

  return posts;
}

export async function findById(id) {
  const [rows] = await pool.query(
    `SELECT bp.*, a.name AS author_name, a.avatar_url AS author_avatar_url
     FROM blog_posts bp
     INNER JOIN authors a ON bp.author_id = a.id
     WHERE bp.id = ?`,
    [id]
  );

  if (rows.length === 0) return null;

  const post = rows[0];
  post.author = {
    id: post.author_id,
    name: post.author_name,
    avatar_url: post.author_avatar_url,
  };
  delete post.author_name;
  delete post.author_avatar_url;

  const [tags] = await pool.query(
    `SELECT t.id, t.name
     FROM tags t
     INNER JOIN blog_post_tags bpt ON t.id = bpt.tag_id
     WHERE bpt.blog_post_id = ?`,
    [post.id]
  );
  post.tags = tags;

  return post;
}

export async function create(data) {
  const {
    title,
    slug,
    summary = null,
    content = null,
    thumbnail_url = null,
    is_featured = 0,
    is_published = 0,
    author_id,
    tag_ids = [],
  } = data;

  const published_at = is_published ? new Date() : null;

  const [result] = await pool.query(
    `INSERT INTO blog_posts (title, slug, summary, content, thumbnail_url, is_featured, is_published, author_id, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title.trim(),
      slug,
      summary,
      content,
      thumbnail_url,
      is_featured ? 1 : 0,
      is_published ? 1 : 0,
      author_id,
      published_at,
    ]
  );

  const postId = result.insertId;

  if (tag_ids.length > 0) {
    const tagValues = tag_ids.map((tagId) => [postId, tagId]);
    await pool.query(
      "INSERT INTO blog_post_tags (blog_post_id, tag_id) VALUES ?",
      [tagValues]
    );
  }

  return findById(postId);
}

export async function update(id, data) {
  const fields = [];
  const values = [];

  if (data.title !== undefined) {
    fields.push("title = ?");
    values.push(data.title.trim());
  }
  if (data.slug !== undefined) {
    fields.push("slug = ?");
    values.push(data.slug);
  }
  if (data.summary !== undefined) {
    fields.push("summary = ?");
    values.push(data.summary);
  }
  if (data.content !== undefined) {
    fields.push("content = ?");
    values.push(data.content);
  }
  if (data.thumbnail_url !== undefined) {
    fields.push("thumbnail_url = ?");
    values.push(data.thumbnail_url);
  }
  if (data.is_featured !== undefined) {
    fields.push("is_featured = ?");
    values.push(data.is_featured ? 1 : 0);
  }
  if (data.is_published !== undefined) {
    fields.push("is_published = ?");
    values.push(data.is_published ? 1 : 0);

    if (data.is_published) {
      fields.push("published_at = ?");
      values.push(new Date());
    }
  }
  if (data.author_id !== undefined) {
    fields.push("author_id = ?");
    values.push(data.author_id);
  }

  if (fields.length > 0) {
    values.push(id);
    await pool.query(
      `UPDATE blog_posts SET ${fields.join(", ")} WHERE id = ?`,
      values
    );
  }

  if (data.tag_ids !== undefined) {
    await pool.query("DELETE FROM blog_post_tags WHERE blog_post_id = ?", [id]);
    if (data.tag_ids.length > 0) {
      const tagValues = data.tag_ids.map((tagId) => [id, tagId]);
      await pool.query(
        "INSERT INTO blog_post_tags (blog_post_id, tag_id) VALUES ?",
        [tagValues]
      );
    }
  }

  return findById(id);
}

export async function remove(id) {
  const [result] = await pool.query("DELETE FROM blog_posts WHERE id = ?", [
    id,
  ]);
  return result.affectedRows > 0;
}
