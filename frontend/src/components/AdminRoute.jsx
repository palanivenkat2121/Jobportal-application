
import { Navigate } from 'react-router-dom';

function AdminRoute({ isLoggedIn, role, children }) {

    // If user is not logged in, redirect to login
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    // If user is not ADMIN, redirect to home
    if (role !== 'ADMIN') {
        return <Navigate to="/" replace />;
    }

    // Allow ADMIN to access the page
    return children;
}

export default AdminRoute;
