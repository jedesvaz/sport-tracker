// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
    const pin = localStorage.getItem('pin');
    const loginTime = localStorage.getItem('loginTime');
    const oneHour = 60 * 60 * 1000;
    const isExpired = !loginTime || Date.now() - loginTime > oneHour;
    const isAuthenticated = pin === '1234' && !isExpired;

    return isAuthenticated ? children : <Navigate to="/login" />;
}

export default ProtectedRoute;