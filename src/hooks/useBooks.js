import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
export default function useBooks() {
    const API_URL = "http://localhost:8080/bm/book/getBooks"
    const [bData, setBData] = useState([]);
    const [bookToEdit, setBookToEdit] = useState(null);

    useEffect(() => {
        fetchBooks()
    }, []);

    const fetchBooks = async () => {
        try {
            const response = await fetch(API_URL);
            const jsonResponse = await response.json();
            setBData(jsonResponse.bookDetails);
        } catch (error) {
            console.log(error);

        }
    }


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

    return { bData, addBook, deleteBook, updateBook, bookToEdit, setBookToEdit };
}