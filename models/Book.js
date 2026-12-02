import mongoose from "mongoose";

// Schema för en bok
const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    releaseYear: { type: Number, required: true },
    completed: { type: Boolean, default: false }
}, { timestamps: true });

// Skapa och exportera model
const Book = mongoose.model('Book', bookSchema);
export default Book;