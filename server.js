import Fastify from 'fastify';
import 'dotenv/config'; // Ladda .env
import connect from './db.js';
// import routes from './routes.js';

const fastify = Fastify({
    logger: true
});

// Testroute
fastify.get('/', async (request, reply) => {
    return { message: 'Mitt bok-API' };
});

/* Koppla in routes
fastify.register(routes); */

// Starta servern
const start = async () => {
    try {
        await connect();
        await fastify.listen({ port: 3000, host: '0.0.0.0' })
    } catch (err) {
        fastify.log.error(err)
        process.exit(1)
    }
}

start();