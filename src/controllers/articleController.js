const ArticleModel = require('../models/articleModel');
const ArticleController = {
  create: (req, res) => {
    const { titre, contenu, auteur, categorie, tags } = req.body;
    if (!titre || !contenu || !auteur) {
      return res.status(400).json({ success: false, message: 'titre, contenu et auteur sont obligatoires.' });
    }
    ArticleModel.create({ titre, contenu, auteur, categorie, tags }, (err, result) => {
      if (err) return res.status(500).json({ success: false, message: 'Erreur serveur.', error: err.message });
      res.status(201).json({ success: true, message: 'Article créé avec succès.', id: result.id });
    });
  },
  getAll: (req, res) => {
    const { categorie, auteur, date } = req.query;
    ArticleModel.findAll({ categorie, auteur, date }, (err, articles) => {
      if (err) return res.status(500).json({ success: false, message: 'Erreur serveur.', error: err.message });
      res.status(200).json({ success: true, articles });
    });
  },
  getById: (req, res) => {
    ArticleModel.findById(req.params.id, (err, article) => {
      if (err) return res.status(500).json({ success: false, message: 'Erreur serveur.', error: err.message });
      if (!article) return res.status(404).json({ success: false, message: 'Article introuvable.' });
      res.status(200).json({ success: true, article });
    });
  },
  update: (req, res) => {
    const { titre, contenu, categorie, tags } = req.body;
    if (!titre || !contenu) {
      return res.status(400).json({ success: false, message: 'titre et contenu sont obligatoires.' });
    }
    ArticleModel.update(req.params.id, { titre, contenu, categorie, tags }, (err, result) => {
      if (err) return res.status(500).json({ success: false, message: 'Erreur serveur.', error: err.message });
      if (result.changes === 0) return res.status(404).json({ success: false, message: 'Article introuvable.' });
      res.status(200).json({ success: true, message: 'Article mis à jour avec succès.' });
    });
  },
  delete: (req, res) => {
    ArticleModel.delete(req.params.id, (err, result) => {
      if (err) return res.status(500).json({ success: false, message: 'Erreur serveur.', error: err.message });
      if (result.changes === 0) return res.status(404).json({ success: false, message: 'Article introuvable.' });
      res.status(200).json({ success: true, message: 'Article supprimé avec succès.' });
    });
  },
  search: (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).json({ success: false, message: 'Le paramètre query est requis.' });
    ArticleModel.search(query, (err, articles) => {
      if (err) return res.status(500).json({ success: false, message: 'Erreur serveur.', error: err.message });
      res.status(200).json({ success: true, articles });
    });
  }
};
module.exports = ArticleController;