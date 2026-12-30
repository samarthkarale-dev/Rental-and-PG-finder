const app = require('./app');
const env = require('./config/env');
const { testConnection } = require('./config/db');

async function startServer() {
  if (!env.jwt.secret) {
    console.warn('Warning: JWT_SECRET is not set. Copy server/.env.example to server/.env.');
  }

  try {
    await testConnection();
    console.log(`Connected to MySQL database "${env.db.database}".`);
  } catch (err) {
    console.error('Could not connect to MySQL:', err.message);
    console.error('Check server/.env and make sure MySQL is running.');
  }

  app.listen(env.port, () => {
    console.log(`API server running at http://localhost:${env.port}`);
  });
}

startServer();
