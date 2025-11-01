import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ViewBook from "../pages/ViewBook";
import AddBook from "../pages/AddBook";
export default function AppRoutes({ }) {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Navigate to="/view-book" replace />} />
                <Route path="/view-book" element={<ViewBook />}></Route>
                <Route path="/add-book" element={<AddBook />}></Route>
            </Routes>
        </Router>
    )
}