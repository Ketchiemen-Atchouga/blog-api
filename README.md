## RAPPORT DE TRAVAUX PRATIQUES: inf 222

## aBlog API - Backend Node.js

Etudiante : atchouga ketchiemen hylarie cloe
 Date : Mars 2026
 matricule:24F2698

 ## Objectif du TP


Ce TP avait pour objectif de developper une API Backend pour gerer un blog simple. L'API permet de gerer des articles avec les fonctionnalites CRUD completes (Create, Read, Update, Delete) ainsi qu'une fonctionnalite de recherche, avec une documentation Swagger integree.

## Technologies Utilisees

Technologie

Node.js v24
Environnement d'execution JavaScript
Express.js
Framework web pour creer le serveur et les routes
SQLite3
Base de donnees legere (fichier local database.db)
swagger-jsdoc
Generation automatique de la documentation API
swagger-ui-express
Interface visuelle pour tester l'API
corss
Autoriser les requetes cross-origin
Postman v11
Outil pour tester les endpoints de l'API
Git 2.34
Gestion de versions du code
VS Code
Editeur de code utilise pour le developpement
Ubuntu 22.04
Systeme d'exploitation utilise


## Installation des Outils

## Installation de curl et git

Commandes executees dans le terminal Ubuntu :
sudo apt update
sudo apt install curl git -y

## Installation de Node.js 24

Ubuntu installe par defaut une ancienne version de Node.js (v12). Pour installer la version 24, il faut utiliser le depot officiel NodeSource :
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt install -y nodejs
node -v   # Verification : affiche v24.x.x
npm -v    # Verification de npm

## Installation de Postman

Postman n'est pas disponible via apt. Installation via Snap :
sudo snap install postman

## Installation de VS Code

sudo snap install code --classic

## Structure du Projet

Architecture MVC (Modele - Vue - Controleur) :

blog-api/
   src/
      config/
         database.js       <- Connexion SQLite
      models/
         articleModel.js   <- Requetes SQL
      controllers/
         articleController.js  <- Logique metier
      routes/
         articleRoutes.js  <- Routes + docs Swagger
      index.js             <- Point d'entree du serveur
   package.json            <- Configuration du projet
   README.md               <- Documentation
   database.db             <- Base de donnees SQLite (auto-creee)


## Endpoints de l'API

Methode  url
                                                                                    Description
POST
/api/article
                                                                                    Creer un nouvel article
                                                                                
GET
/api/articles
                                                                                     Lister tous les articles
GET
/api/articles?date=YYYY-MM-DD
                                                                                                Filtrer par date
GET
/api/articles/:id
                                                                                     Lire un article par son ID
GET
/api/articles/search?query=X
                                                                                     Rechercher dans titre et contenu
PUT
/api/articles/:id
                                                                                     Modifier un article existant
DELETE
/api/articles/:id
                                                                                         Supprimer un article


## Codes HTTP Utilises

Code
                                                                                           Signification
200 OK
                                                                                          Requete reussie
201 Created
                                                                                     Article cree avec succes
400 Bad Request
                                                                                Requete mal formee (champs manquants)
404 Not Found
                                                                                          Article introuvable
500 Internal Server Error
                                                                                             Erreur serveur interne


## Lancement du Projet

## Ouvrir le projet dans VS Code

code ~/blog-api

## Installer les dependances

npm install

## Lancer le serveur

npm start
Le serveur demarre sur http://localhost:3000

##  Acceder a la documentation Swagger

Ouvrir Firefox et aller sur :
http://localhost:3000/api-docs

## Exemple de Creation d'un Article

Dans Postman, avec la methode POST sur http://localhost:3000/api/articles, envoyer ce JSON dans Body > raw > JSON :

{
  "titre": "Introduction a la programmation web",
  "contenu": "Dans cet article nous allons apprendre les bases",
  "auteur": "Hylarie",
  "date": "2026-03-22",
  "categorie": "Technologie",
  "tags": ["node.js"]
}

Reponse attendue (201) :
{ "success": true, "message": "Article cree avec succes.", "id": 1 }

##  Problemes Rencontres et Solutions

Probleme 1 : Node.js 12 installe au lieu de 24
Cause : Ubuntu installe la version des depots officiels (v12) sans passer par NodeSource.
Solution : Desinstaller Node 12, ajouter le depot NodeSource, puis reinstaller.
Probleme 2 : curl non installe
Cause : curl n'etait pas pre-installe sur Ubuntu.
Solution : sudo apt install curl -y
Probleme 3 : Swagger affiche No operations defined
Cause : Le chemin vers les fichiers de routes etait incorrect (__dirname non supporte).
Solution : Utiliser path.join(process.cwd(), 'src/routes/*.js')
Probleme 4 : Erreur JSON dans Postman
Cause : Le format etait HTML au lieu de JSON dans Postman.
Solution : Selectionner Body > raw > JSON dans Postman avant d'envoyer.

## Livrables

    • Code source complet du projet Blog API
    • Documentation Swagger accessible sur http://localhost:3000/api-docs
    • README detaille avec instructions d'installation
    • Base de donnees SQLite avec table articles
    • Tests des endpoints via Postman


##  Conclusion

Ce TP a permis de mettre en pratique le developpement d'une API REST complete avec Node.js et Express. L'API Blog repond a toutes les exigences du cahier des charges : creation, lecture, modification, suppression et recherche d'articles, avec une documentation Swagger fonctionnelle et une base de donnees SQLite.
Les principales competences acquises durant ce TP sont : la mise en place d'une architecture MVC, la gestion des requetes HTTP, l'utilisation de SQLite, la documentation d'une API avec Swagger, et le debogage d'erreurs Node.js.
