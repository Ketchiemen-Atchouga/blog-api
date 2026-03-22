const express = require('express');
const router = express.Router();
const ArticleController = require('../controllers/articleController');
/**
* @swagger
* /api/articles:
*   post:
*     summary: Créer un article
*     tags: [Articles]
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             required: [titre, contenu, auteur]
*             properties:
*               titre:
*                 type: string
*               contenu:
*                 type: string
*               auteur:
*                 type: string
*               categorie:
*                 type: string
*               tags:
*                 type: array
*                 items:
*                   type: string
*     responses:
*       201:
*         description: Article créé
*       400:
*         description: Champs manquants
*/
router.post('/', ArticleController.create);
/**
* @swagger
* /api/articles:
*   get:
*     summary: Lister tous les articles
*     tags: [Articles]
*     parameters:
*       - in: query
*         name: categorie
*         schema:
*           type: string
*       - in: query
*         name: auteur
*         schema:
*           type: string
*       - in: query
*         name: date
*         schema:
*           type: string
*     responses:
*       200:
*         description: Liste des articles
*/
router.get('/', ArticleController.getAll);
/**
* @swagger
* /api/articles/search:
*   get:
*     summary: Rechercher des articles
*     tags: [Articles]
*     parameters:
*       - in: query
*         name: query
*         required: true
*         schema:
*           type: string
*     responses:
*       200:
*         description: Articles trouvés
*/
router.get('/search', ArticleController.search);
/**
* @swagger
* /api/articles/{id}:
*   get:
*     summary: Lire un article par ID
*     tags: [Articles]
*     parameters:
*       - in: path
*         name: id
*         required: true
*         schema:
*           type: integer
*     responses:
*       200:
*         description: Article trouvé
*       404:
*         description: Article introuvable
*/
router.get('/:id', ArticleController.getById);
/**
* @swagger
* /api/articles/{id}:
*   put:
*     summary: Modifier un article
*     tags: [Articles]
*     parameters:
*       - in: path
*         name: id
*         required: true
*         schema:
*           type: integer
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             properties:
*               titre:
*                 type: string
*               contenu:
*                 type: string
*               categorie:
*                 type: string
*               tags:
*                 type: array
*                 items:
*                   type: string
*     responses:
*       200:
*         description: Article modifié
*       404:
*         description: Article introuvable
*/
router.put('/:id', ArticleController.update);
/**
* @swagger
* /api/articles/{id}:
*   delete:
*     summary: Supprimer un article
*     tags: [Articles]
*     parameters:
*       - in: path
*         name: id
*         required: true
*         schema:
*           type: integer
*     responses:
*       200:
*         description: Article supprimé
*       404:
*         description: Article introuvable
*/
router.delete('/:id', ArticleController.delete);
module.exports = router;