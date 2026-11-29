import dotenv from 'dotenv';
import express from 'express';
import productsRoutes from './routes/products-routes.js';
import categoriesRoutes from './routes/categories-routes.js';

dotenv.config({ path : '../../../.env' });

const app = express();
app.use(express.json());
const port = process.env.USER_SERVICE_PORT || 3000;

app.use(productsRoutes);
app.use(categoriesRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});