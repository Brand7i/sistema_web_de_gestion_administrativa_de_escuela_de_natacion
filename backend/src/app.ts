import express from 'express';

export const app = express();

// Middleware
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Swimming School API is running' });
});

export default app;
