import 'dotenv/config';
import app from './app';
import { apiConfig } from './config';
import pool from './database';

const PORT = apiConfig.port;

async function startServer() {
  try {
    await pool.query('SELECT NOW()');
    console.log('Database: connected to PostgreSQL');
  } catch (error) {
    console.error('Database: connection failed');
    console.error(error);
  }

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Environment: ${apiConfig.nodeEnv}`);
  });
}

startServer();
