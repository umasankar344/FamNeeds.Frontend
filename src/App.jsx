import { BrowserRouter } from "react-router-dom";

import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import AppRoutes from "./routes/AppRoutes";

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <main className="container mt-4">
                <AppRoutes />
            </main>

            <Footer />

        </BrowserRouter>
    );
}

export default App;