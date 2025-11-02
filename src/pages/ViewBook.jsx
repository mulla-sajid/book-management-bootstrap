import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import { useBooksContext } from "../context/BooksContext";

import { useNavigate } from 'react-router-dom';
import BookCard from '../components/BookCard';
export default function ViewBook() {
    const { bData } = useBooksContext();
    const navigate = useNavigate();
    
    return (
        <Container>
            <div className='d-flex justify-content-between align-items-center mt-2 shadow-lg fw-bold text-white position-sticky mb-2 px-2' style={{ background: "linear-gradient(to right, #12c2e9, #c471ed, #f64f59)", zIndex: "1", top: "0" }} >
                <h2 className='py-3'>BookDetails!</h2>
                <Button
                    onClick={() => navigate('/add-book')}
                    className="fw-bold"
                    style={{ background: "linear-gradient(to left, #f7797d, #FBD786, #C6FFDD)", color: "black" }}>
                    + Add Book
                </Button>
            </div>

            {!bData || bData.length === 0 ? (
                <h3 className="mt-4">No Books Added yet</h3>
            ) : (
                bData.map((book) =>
                    <BookCard key={book.bookId} book={book} />
                )

            )}
        </Container>
    )
}