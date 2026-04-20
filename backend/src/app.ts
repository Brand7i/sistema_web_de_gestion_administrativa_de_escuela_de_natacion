import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { requestLogger, errorHandler } from './middleware/errorHandler';
import v1Routes from './routes/v1';

const app: Express = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Health check route
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    message: 'Swimming School API is running',
    timestamp: new Date().toISOString(),
  });
});

// API Routes v1
app.use('/api/v1', v1Routes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: 'Endpoint not found',
    path: req.path,
  });
});

// Error handler middleware
app.use(errorHandler);

export default app;
