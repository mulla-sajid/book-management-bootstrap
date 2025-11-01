import { BooksProvider } from "./context/BooksContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <BooksProvider>
      <AppRoutes />
    </BooksProvider>
  );
}

export default App;
