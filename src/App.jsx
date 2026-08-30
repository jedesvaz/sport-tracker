import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Registro from './pages/Registro';
import Historial from './pages/Historial';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <BrowserRouter>
            <div className="bg-gray-900 min-h-screen">
                {/* Navbar */}
                <nav className="flex gap-4 p-6 bg-gray-800">
                    <h1 className="text-white text-2xl font-bold mr-auto">🏋️ Sport Tracker</h1>
                    <Link to="/" className="text-white hover:text-blue-400">Inicio</Link>
                    <Link to="/historial" className="text-white hover:text-blue-400">Historial</Link>
                </nav>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/registro" element={<Registro />} />
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/historial"
                        element={
                            <ProtectedRoute>
                                <Historial />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;