import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { useBooksContext } from "../context/BooksContext";
import { useNavigate } from 'react-router-dom';
export default function BookCard({ book }) {
    const { deleteBook, setBookToEdit } = useBooksContext();
    const navigate = useNavigate();

    let handleDelete = (id) => {
        deleteBook(id);
    }

    let handleEdit = (book) => {
         setBookToEdit(book);
        navigate("/add-book")
    }
    return (
        <Card key={book.bookId} className="text-white mb-2"
            style={book.isDone
                ? { background: "linear-gradient(to left, #f7b733, #fc4a1a)" }
                : { background: "linear-gradient(to right, #2C5364, #203A43, #0F2027)" }}>
            <Card.Header className="fs-1 fw-bold">{book.bookName}</Card.Header>
            <Card.Body>
                <Card.Title className="fs-2">{book.bookAuthor}</Card.Title>
                <Card.Text className="fs-3">{book.bookDescription}</Card.Text>

                <Button onClick={() => handleDelete(book.bookId)} className="me-2 text-black fw-bold"
                    style={{ background: "linear-gradient(to left, #f7797d, #FBD786, #C6FFDD)" }}>
                    Delete
                </Button>

                <Button onClick={() => handleDone(book.bookId)} className="me-2 text-black fw-bold"
                    style={{ background: "linear-gradient(to left, #f7797d, #FBD786, #C6FFDD)" }}>
                    Mark As Done
                </Button>

                <Button onClick={() => handleEdit(book)} className="text-black fw-bold"
                    style={{ background: "linear-gradient(to left, #f7797d, #FBD786, #C6FFDD)" }}>
                    Edit
                </Button>
            </Card.Body>
        </Card>
    )
}