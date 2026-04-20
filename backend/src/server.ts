import 'dotenv/config';
import app from './app';
import { apiConfig } from './config';

const PORT = apiConfig.port;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`Environment: ${apiConfig.nodeEnv}`);
});
