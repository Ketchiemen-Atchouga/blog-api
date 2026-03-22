const db = require('../config/database');
const ArticleModel = {
  create: (data, callback) => {
    const { titre, contenu, auteur, categorie, tags } = data;
    const tagsStr = Array.isArray(tags) ? tags.join(',') : (tags || '');
    db.run(
      `INSERT INTO articles (titre, contenu, auteur, categorie, tags) VALUES (?, ?, ?, ?, ?)`,
      [titre, contenu, auteur, categorie, tagsStr],
      function(err) {
        callback(err, { id: this?.lastID });
      }
    );
  },
  findAll: (filters, callback) => {
    let sql = `SELECT * FROM articles WHERE 1=1`;
    const params = [];
    if (filters.categorie) { sql += ` AND categorie = ?`; params.push(filters.categorie); }
    if (filters.auteur) { sql += ` AND auteur = ?`; params.push(filters.auteur); }
    if (filters.date) { sql += ` AND date(date) = ?`; params.push(filters.date); }
    sql += ` ORDER BY id DESC`;
    db.all(sql, params, callback);
  },
  findById: (id, callback) => {
    db.get(`SELECT * FROM articles WHERE id = ?`, [id], callback);
  },
  update: (id, data, callback) => {
    const { titre, contenu, categorie, tags } = data;
    const tagsStr = Array.isArray(tags) ? tags.join(',') : (tags || '');
    db.run(
      `UPDATE articles SET titre = ?, contenu = ?, categorie = ?, tags = ? WHERE id = ?`,
      [titre, contenu, categorie, tagsStr, id],
      function(err) {
        callback(err, { changes: this?.changes });
      }
    );
  },
  delete: (id, callback) => {
    db.run(`DELETE FROM articles WHERE id = ?`, [id], function(err) {
      callback(err, { changes: this?.changes });
    });
  },
  search: (query, callback) => {
    const like = `%${query}%`;
    db.all(
      `SELECT * FROM articles WHERE titre LIKE ? OR contenu LIKE ? ORDER BY id DESC`,
      [like, like],
      callback
    );
  }
};
module.exports = ArticleModel;