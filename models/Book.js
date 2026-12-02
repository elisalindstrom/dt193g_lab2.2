import mongoose from "mongoose";

// Schema för en bok
const bookSchema = new mongoose.Schema({
    title: { type: String, required: [true, 'Titel måste anges'], trim: true },
    author: { type: String, required: [true, 'Författare måste anges'], trim: true },
    releaseYear: { type: Number, required: [true, 'Utgivningsår måste anges'] },
    completed: { type: Boolean, default: false }
}, { timestamps: true });

// Skapa och exportera model
const Book = mongoose.model('Book', bookSchema);
export default Book;