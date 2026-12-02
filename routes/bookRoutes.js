import Book from '../models/Book.js';

// Deklarera routes
async function routes(fastify, options) {
    // Shared schema för validering av post och put
    fastify.addSchema({
        $id: 'bookSchema',
        type: 'object',
        required: ['title', 'author', 'releaseYear', 'completed'],
        properties: {
            title: { type: 'string', minLength: 1 },
            author: { type: 'string', minLength: 1 },
            releaseYear: { type: 'integer' },
            completed: { type: 'boolean' }
        }
    });

    // Hämta alla böcker
    fastify.get('/books', async (request, reply) => {
        try {
            const books = await Book.find();

            return reply.send(books);
        } catch (err) {
            return reply.code(500).send({ err: 'Kunde inte hämta böcker' });
        }
    });

    // Hämta en bok via ID
    fastify.get('/books/:id', async (request, reply) => {
        try {
            const book = await Book.findById(request.params.id);

            if (!book) return reply.code(404).send({ message: 'Boken kunde inte hittas' });
            return reply.send(book);
        } catch (err) {
            return reply.code(500).send({ message: err.message });
        }
    });

    // Lägg till ny bok
    fastify.post('/books', {
        schema: {
            // Använd schemat
            body: { $ref: 'bookSchema#' }
        }
    }, async (request, reply) => {
        try {
            const newBook = new Book(request.body);
            await newBook.save();

            return reply.code(201).send(newBook);
        } catch (err) {
            return reply.code(500).send({ message: err.message });
        }
    });

    // Uppdatera en bok via ID
    fastify.put('/books/:id', {
        schema: {
            // Använd schemat
            body: { $ref: 'bookSchema#' }
        }
    }, async (request, reply) => {
        try {
            // Hitta rätt bok och uppdatera
            const updatedBook = await Book.findByIdAndUpdate(request.params.id, request.body, { returnDocument: 'after', runValidators: true });

            if (!updatedBook) return reply.code(404).send({ message: 'Boken kunde inte hittas' });
            return reply.code(200).send({ message: 'Boken har uppdaterats', updatedBook });
        } catch (err) {
            return reply.code(500).send({ message: err.message });
        }
    });

    // Ta bort en bok via ID
    fastify.delete('/books/:id', async (request, reply) => {
        try {
            const deletedBook = await Book.findByIdAndDelete(request.params.id);

            if (!deletedBook) return reply.code(404).send({ message: 'Boken kunde inte hittas' });
            return reply.send({ message: 'Boken har raderats' });
        } catch (err) {
            return reply.code(500).send({ message: err.message });
        }
    });
}

// Exportera routes
export default routes;