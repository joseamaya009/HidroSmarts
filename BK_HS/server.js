require('dotenv').config();

const app = require('./src/app');
const { pool } = require('./src/infrastructure/db');

const port = Number(process.env.PORT || 3000);
const server = app.listen(port, () => {
  console.log(`Hidro Smart API escuchando en http://localhost:${port}`);
});

async function shutdown(signal) {
  console.log(`${signal}: cerrando servidor...`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
