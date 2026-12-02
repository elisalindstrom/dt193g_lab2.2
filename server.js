import Fastify from 'fastify';
import 'dotenv/config'; // Ladda .env
import connect from './db.js'; // Databas
import routes from './routes/bookRoutes.js'; // Routes

const port = process.env.PORT || 3000;

const fastify = Fastify({
    logger: true,
    // Förhindrar automatisk konvertering av datatyp vid validering
    ajv: {
        customOptions: {
            coerceTypes: false
        }
    }
});

// Koppla in routes
fastify.register(routes);

// Starta servern
const start = async () => {
    try {
        await connect();
        await fastify.listen({ port: port, host: '0.0.0.0' })
    } catch (err) {
        fastify.log.error(err)
        process.exit(1)
    }
}

start();