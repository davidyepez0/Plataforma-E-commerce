import dotenv from 'dotenv';
import express from 'express';
import apiRouter from './routes/products-routes.js';

dotenv.config({ path : '../../../.env' });

const app = express();
app.use(express.json());
const port = process.env.USER_SERVICE_PORT || 3000;

app.use(apiRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});