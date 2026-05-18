import cors from 'cors';
import express, { Express, Request, Response } from 'express';
import { errorHandler, requestLogger } from './middleware/errorHandler';
import pool from './database';
import routes from './routes';

const app: Express = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.get('/api/health', async (req: Request, res: Response) => {
  let database = 'disconnected';

  try {
    await pool.query('SELECT NOW()');
    database = 'connected';
  } catch (error) {
    database = 'error';
  }

  res.json({
    status: 'OK',
    message: 'Swimming School API is running',
    database,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/v1', routes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: 'Endpoint not found',
    path: req.path,
  });
});

app.use(errorHandler);

export default app;
