const { getPool } = require('./db');

const createPost = async (userId, title, content, imageUrl, category, tags) => {
  const pool = getPool();
  // Convert empty strings to null for optional fields
  const finalImageUrl = imageUrl && imageUrl.trim() !== '' ? imageUrl : null;
  const finalCategory = category && category.trim() !== '' ? category : null;
  const finalTags = tags && tags.trim() !== '' ? tags : null;
  
  const [result] = await pool.query(
    'INSERT INTO posts (user_id, title, content, image_url, category, tags) VALUES (?, ?, ?, ?, ?, ?)',
    [userId, title, content, finalImageUrl, finalCategory, finalTags]
  );
  return result.insertId;
};

const getAllPosts = async (category = null, search = null) => {
  const pool = getPool();
  let query = `
    SELECT 
      p.*,
      u.username,
      COUNT(DISTINCT l.like_id) as like_count,
      COUNT(DISTINCT v.view_id) as view_count,
      AVG(r.rating_value) as avg_rating,
      COUNT(DISTINCT r.rating_id) as rating_count,
      COUNT(DISTINCT f.fav_id) as favorite_count
    FROM posts p
    LEFT JOIN users u ON p.user_id = u.user_id
    LEFT JOIN likes l ON p.post_id = l.post_id
    LEFT JOIN views v ON p.post_id = v.post_id
    LEFT JOIN ratings r ON p.post_id = r.post_id
    LEFT JOIN favorites f ON p.post_id = f.post_id
  `;
  const conditions = [];
  const params = [];

  if (category) {
    conditions.push('p.category = ?');
    params.push(category);
  }

  if (search) {
    conditions.push('(p.title LIKE ? OR p.content LIKE ? OR p.tags LIKE ?)');
    const searchTerm = `%${search}%`;
    params.push(searchTerm, searchTerm, searchTerm);
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }

  query += ' GROUP BY p.post_id ORDER BY p.created_at DESC';

  const [rows] = await pool.query(query, params);
  return rows;
};

const getPostById = async (postId) => {
  const pool = getPool();
  const [rows] = await pool.query(
    `
    SELECT 
      p.*,
      u.username,
      COUNT(DISTINCT l.like_id) as like_count,
      COUNT(DISTINCT v.view_id) as view_count,
      AVG(r.rating_value) as avg_rating,
      COUNT(DISTINCT r.rating_id) as rating_count,
      COUNT(DISTINCT f.fav_id) as favorite_count
    FROM posts p
    LEFT JOIN users u ON p.user_id = u.user_id
    LEFT JOIN likes l ON p.post_id = l.post_id
    LEFT JOIN views v ON p.post_id = v.post_id
    LEFT JOIN ratings r ON p.post_id = r.post_id
    LEFT JOIN favorites f ON p.post_id = f.post_id
    WHERE p.post_id = ?
    GROUP BY p.post_id
    `,
    [postId]
  );
  return rows[0];
};

const likePost = async (postId, userId = null, userCookie = null) => {
  const pool = getPool();
  try {
    // Check if already liked
    let checkQuery, checkParams;
    if (userId) {
      const [existing] = await pool.query(
        'SELECT * FROM likes WHERE post_id = ? AND user_id = ?',
        [postId, userId]
      );
      if (existing.length > 0) {
        return false; // Already liked
      }
      await pool.query(
        'INSERT INTO likes (post_id, user_id, user_cookie) VALUES (?, ?, NULL)',
        [postId, userId]
      );
    } else if (userCookie) {
      const [existing] = await pool.query(
        'SELECT * FROM likes WHERE post_id = ? AND user_cookie = ?',
        [postId, userCookie]
      );
      if (existing.length > 0) {
        return false; // Already liked
      }
      await pool.query(
        'INSERT INTO likes (post_id, user_id, user_cookie) VALUES (?, NULL, ?)',
        [postId, userCookie]
      );
    } else {
      return false;
    }
    return true;
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return false; // Already liked
    }
    throw error;
  }
};

const viewPost = async (postId, userCookie) => {
  const pool = getPool();
  try {
    await pool.query(
      'INSERT INTO views (post_id, user_cookie) VALUES (?, ?)',
      [postId, userCookie]
    );
    return true;
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return false; // Already viewed
    }
    throw error;
  }
};

const ratePost = async (postId, userId = null, userCookie = null, ratingValue) => {
  const pool = getPool();
  try {
    if (userId) {
      const [existing] = await pool.query(
        'SELECT * FROM ratings WHERE post_id = ? AND user_id = ?',
        [postId, userId]
      );
      if (existing.length > 0) {
        await pool.query(
          'UPDATE ratings SET rating_value = ? WHERE post_id = ? AND user_id = ?',
          [ratingValue, postId, userId]
        );
      } else {
        await pool.query(
          'INSERT INTO ratings (post_id, user_id, user_cookie, rating_value) VALUES (?, ?, NULL, ?)',
          [postId, userId, ratingValue]
        );
      }
    } else if (userCookie) {
      const [existing] = await pool.query(
        'SELECT * FROM ratings WHERE post_id = ? AND user_cookie = ?',
        [postId, userCookie]
      );
      if (existing.length > 0) {
        await pool.query(
          'UPDATE ratings SET rating_value = ? WHERE post_id = ? AND user_cookie = ?',
          [ratingValue, postId, userCookie]
        );
      } else {
        await pool.query(
          'INSERT INTO ratings (post_id, user_id, user_cookie, rating_value) VALUES (?, NULL, ?, ?)',
          [postId, userCookie, ratingValue]
        );
      }
    }
    return true;
  } catch (error) {
    throw error;
  }
};

const favoritePost = async (postId, userId = null, userCookie = null) => {
  const pool = getPool();
  try {
    if (userId) {
      const [existing] = await pool.query(
        'SELECT * FROM favorites WHERE post_id = ? AND user_id = ?',
        [postId, userId]
      );
      if (existing.length > 0) {
        // Unfavorite
        await pool.query(
          'DELETE FROM favorites WHERE post_id = ? AND user_id = ?',
          [postId, userId]
        );
        return false;
      } else {
        await pool.query(
          'INSERT INTO favorites (post_id, user_id, user_cookie) VALUES (?, ?, NULL)',
          [postId, userId]
        );
        return true;
      }
    } else if (userCookie) {
      const [existing] = await pool.query(
        'SELECT * FROM favorites WHERE post_id = ? AND user_cookie = ?',
        [postId, userCookie]
      );
      if (existing.length > 0) {
        // Unfavorite
        await pool.query(
          'DELETE FROM favorites WHERE post_id = ? AND user_cookie = ?',
          [postId, userCookie]
        );
        return false;
      } else {
        await pool.query(
          'INSERT INTO favorites (post_id, user_id, user_cookie) VALUES (?, NULL, ?)',
          [postId, userCookie]
        );
        return true;
      }
    }
    return false;
  } catch (error) {
    throw error;
  }
};

const getComments = async (postId) => {
  const pool = getPool();
  const [rows] = await pool.query(
    'SELECT c.*, u.username FROM comments c LEFT JOIN users u ON c.user_id = u.user_id WHERE c.post_id = ? ORDER BY c.created_at DESC',
    [postId]
  );
  return rows;
};

const addComment = async (postId, userId, username, content) => {
  const pool = getPool();
  const [result] = await pool.query(
    'INSERT INTO comments (post_id, user_id, username, content) VALUES (?, ?, ?, ?)',
    [postId, userId, username, content]
  );
  return result.insertId;
};

const getUserLikedPosts = async (userId) => {
  const pool = getPool();
  const [rows] = await pool.query(
    'SELECT p.*, u.username FROM posts p JOIN likes l ON p.post_id = l.post_id JOIN users u ON p.user_id = u.user_id WHERE l.user_id = ? ORDER BY l.created_at DESC',
    [userId]
  );
  return rows;
};

const getUserFavoritedPosts = async (userId) => {
  const pool = getPool();
  const [rows] = await pool.query(
    'SELECT p.*, u.username FROM posts p JOIN favorites f ON p.post_id = f.post_id JOIN users u ON p.user_id = u.user_id WHERE f.user_id = ? ORDER BY f.created_at DESC',
    [userId]
  );
  return rows;
};

const getUserRatedPosts = async (userId) => {
  const pool = getPool();
  const [rows] = await pool.query(
    'SELECT p.*, u.username, r.rating_value FROM posts p JOIN ratings r ON p.post_id = r.post_id JOIN users u ON p.user_id = u.user_id WHERE r.user_id = ? ORDER BY r.created_at DESC',
    [userId]
  );
  return rows;
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  likePost,
  viewPost,
  ratePost,
  favoritePost,
  getComments,
  addComment,
  getUserLikedPosts,
  getUserFavoritedPosts,
  getUserRatedPosts,
};

