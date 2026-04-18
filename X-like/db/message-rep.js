// postRepository.js
const db = require("../db");

exports.insertPost = (postDate, userId, texte) => {
  return new Promise((resolve, reject) => {
    const query =
      "INSERT INTO posts (`date`, author_id, texte) VALUES (?, ?, ?)";
    db.query(query, [postDate, userId, texte], (err, result) => {
      if (err) return reject(err);
      resolve(result.insertId);
    });
  });
};

exports.fetchPosts = (limit, offset) => {
  return new Promise((resolve, reject) => {
    const query = `
            SELECT p.id, p.date, p.texte, p.author_id, u.username AS author
            FROM posts p
            JOIN users u ON p.author_id = u.id
            ORDER BY p.date DESC
            LIMIT ? OFFSET ?
        `;
    db.query(query, [limit, offset], (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

exports.countPosts = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT COUNT(*) AS count FROM posts", (err, result) => {
      if (err) return reject(err);
      resolve(result[0].count);
    });
  });
};
