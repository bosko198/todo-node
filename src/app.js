import express from 'express';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';

import todosRouter from './routes/todos.routes.js';
import errorHandler from './middleware/errorHandler.js';

// Resolve __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ First create the app
const app = express();

// Middleware
app.use(express.json());
app.use(morgan('dev'));

// ✅ Then use app.use(...)
app.use(express.static(path.join(__dirname, '..', 'public')));

// API routes
app.use('/api/todos', todosRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use(errorHandler);

export default app;