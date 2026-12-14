import express from 'express';
import productsRoutes from './routes/products-routes.js';
import categoriesRoutes from './routes/categories-routes.js';

const app = express();
app.use(express.json());
const port = process.env.CATALOG_SERVICE_PORT || 3001;

app.use(productsRoutes);
app.use(categoriesRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});