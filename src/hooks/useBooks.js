import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
export default function useBooks() {
    const [bData, setBData] = useState([]);
    const [bookToEdit, setBookToEdit] = useState(null);

    useEffect(() => {
        const sampleBooks = [
            {
                bookId: uuidv4(),
                bookName: "Atomic Habits",
                authorName: "James Clear",
                bookDesc: "A practical guide to building good habits and breaking bad ones.",
                isDone: false
            }, {
                bookId: uuidv4(),
                bookName: "The Alchemist",
                authorName: "Paulo Coelho",
                bookDesc: "A story about following your dreams and discovering your destiny.",
                isDone: false
            }
        ];
        setBData(sampleBooks);
    }, []);

    const addBook = ((newBook) => {
        setBData((prevBook) => [...prevBook, { ...newBook, bookId: uuidv4(), isDone: false }])
    })

    const deleteBook = ((id) => {
        setBData((prev) => prev.filter((book) => book.bookId !== id))
    });

    const updateBook = ((updateBook) => {
        setBData((prevBook) =>
            prevBook.map((book) =>
                book.bookId === updateBook.bookId ? { ...book, ...updateBook } : book))
        setBookToEdit(null);
    })

    return { bData, addBook, deleteBook, updateBook,bookToEdit, setBookToEdit };
}