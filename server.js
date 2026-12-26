const pool = require('./db/pool');
const app = require('./app');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

let shuttingDown = false;

function shutdown() {
    if (shuttingDown) return;
    shuttingDown = true;

    console.log('Shutting down server...');

    server.close(async () => {
        try {
            await pool.end();
            console.log('Database pool closed');
            process.exit(0);
        } catch (error) {
            console.error(error);
            process.exit(1);
        }
    });
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);