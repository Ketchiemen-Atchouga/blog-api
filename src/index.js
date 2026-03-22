const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const articleRoutes = require('./routes/articleRoutes');
const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API',
      version: '1.0.0',
      description: 'API Backend pour gérer un blog simple',
    },
    servers: [{ url: `http://localhost:${PORT}` }],
  },
  apis: [path.join(process.cwd(), 'src/routes/*.js')],
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/articles', articleRoutes);
app.get('/', (req, res) => {
  res.json({
    message: 'Blog API fonctionne !',
    docs: `http://localhost:${PORT}/api-docs`
  });
});
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📚 Swagger : http://localhost:${PORT}/api-docs`);
});
module.exports = app;