import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';

import todoRoutes from './src/routes/todoRoutes.js';



dotenv.config();

const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(cors());
app.use(helmet());

app.get('/', (req, res ) => {
  res.send('Hello! Welcome to to-do App! 👋');
});

app.use('/api/todos', todoRoutes);

export default app;