import { useBooksContext } from "../context/BooksContext";
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function AddBook() {
    const { addBook, updateBook, bookToEdit, setBookToEdit } = useBooksContext();
    const navigate = useNavigate();
    const [data, setData] = useState({
        bookName: "",
        authorName: "",
        bookDesc: "",
    });
    useEffect(() => {
        if (bookToEdit) {
            setData(bookToEdit);
        }
    }, [bookToEdit]);
    let handleInput = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }
    let handleSubmit = (e) => {
          e.preventDefault();
        if (bookToEdit) {
            updateBook(data);
        } else {
            addBook(data);
        }
        setData({
            bookName: "",
            authorName: "",
            bookDesc: "",
        })
        setBookToEdit(null);
        navigate("/")
    }
    return (
        <Container>
            <div>
                <h1 className='text-center text-white py-3 mt-2 shadow-lg fw-bold' style={{ background: "linear-gradient(to right, #12c2e9, #c471ed, #f64f59)" }} > {bookToEdit ? "Edit Book Details" : "Add Book Details"}</h1>
                <Form className='border border-2 rounded-2 border-warning p-2 text-white' style={{ background: "linear-gradient(to left, #f7b733, #fc4a1a)" }} onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                        <Form.Label>Book Name</Form.Label>
                        <Form.Control type="text" placeholder="book name..." value={data.bookName} name="bookName" onChange={handleInput} />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
                        <Form.Label>Book Author</Form.Label>
                        <Form.Control type="text" placeholder="book auth..." value={data.authorName} name="authorName" onChange={handleInput} />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
                        <Form.Label>Book Description</Form.Label>
                        <Form.Control type="text" placeholder="book desc..." value={data.bookDesc} name="bookDesc" onChange={handleInput} />
                    </Form.Group>
                    <Button type='submit' variant="success" className='text-white fw-bold' style={{ background: "linear-gradient(to right, #2C5364, #203A43, #0F2027)", marginRight: "0.5rem" }}>{bookToEdit ? "Update Book" : "Add Book"} </Button>

                    <Button variant="info" className='text-white fw-bold' style={{ background: "linear-gradient(to right, #2C5364, #203A43, #0F2027)" }} onClick={() => navigate("/")}>View Book</Button>
                </Form>
            </div >
        </Container>
    )
}