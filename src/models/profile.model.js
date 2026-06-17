import pool from "../config/database.js";

export async function findFirst() {
  const [rows] = await pool.query(
    "SELECT id, full_name, avatar_url, bio, created_at, updated_at FROM profiles ORDER BY id ASC LIMIT 1"
  );

  if (rows.length === 0) return null;

  const profile = rows[0];

  const [skills] = await pool.query(
    "SELECT id, description, sort_order FROM skills WHERE profile_id = ? ORDER BY sort_order ASC",
    [profile.id]
  );
  profile.skills = skills;

  const [experiences] = await pool.query(
    "SELECT id, description, sort_order FROM experiences WHERE profile_id = ? ORDER BY sort_order ASC",
    [profile.id]
  );
  profile.experiences = experiences;

  const [educations] = await pool.query(
    "SELECT id, description, sort_order FROM educations WHERE profile_id = ? ORDER BY sort_order ASC",
    [profile.id]
  );
  profile.educations = educations;

  return profile;
}

export async function updateProfile(data) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [profiles] = await connection.query(
      "SELECT id FROM profiles ORDER BY id ASC LIMIT 1"
    );

    let profileId;

    if (profiles.length === 0) {
      const [result] = await connection.query(
        "INSERT INTO profiles (full_name, avatar_url, bio) VALUES (?, ?, ?)",
        [
          data.full_name || "Your Name",
          data.avatar_url || null,
          data.bio || null,
        ]
      );
      profileId = result.insertId;
    } else {
      profileId = profiles[0].id;

      const fields = [];
      const values = [];

      if (data.full_name !== undefined) {
        fields.push("full_name = ?");
        values.push(data.full_name.trim());
      }
      if (data.avatar_url !== undefined) {
        fields.push("avatar_url = ?");
        values.push(data.avatar_url);
      }
      if (data.bio !== undefined) {
        fields.push("bio = ?");
        values.push(data.bio);
      }

      if (fields.length > 0) {
        values.push(profileId);
        await connection.query(
          `UPDATE profiles SET ${fields.join(", ")} WHERE id = ?`,
          values
        );
      }
    }

    if (data.skills !== undefined) {
      await connection.query("DELETE FROM skills WHERE profile_id = ?", [
        profileId,
      ]);
      if (data.skills.length > 0) {
        const skillValues = data.skills.map((s, index) => [
          profileId,
          s.description,
          s.sort_order || index + 1,
        ]);
        await connection.query(
          "INSERT INTO skills (profile_id, description, sort_order) VALUES ?",
          [skillValues]
        );
      }
    }

    if (data.experiences !== undefined) {
      await connection.query("DELETE FROM experiences WHERE profile_id = ?", [
        profileId,
      ]);
      if (data.experiences.length > 0) {
        const expValues = data.experiences.map((e, index) => [
          profileId,
          e.description,
          e.sort_order || index + 1,
        ]);
        await connection.query(
          "INSERT INTO experiences (profile_id, description, sort_order) VALUES ?",
          [expValues]
        );
      }
    }

    if (data.educations !== undefined) {
      await connection.query("DELETE FROM educations WHERE profile_id = ?", [
        profileId,
      ]);
      if (data.educations.length > 0) {
        const eduValues = data.educations.map((e, index) => [
          profileId,
          e.description,
          e.sort_order || index + 1,
        ]);
        await connection.query(
          "INSERT INTO educations (profile_id, description, sort_order) VALUES ?",
          [eduValues]
        );
      }
    }

    await connection.commit();
    return findFirst();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
