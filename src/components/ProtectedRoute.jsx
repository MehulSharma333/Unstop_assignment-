// components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from './AuthContext';

const ProtectedRoute = ( {children}) => {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return <div>Loading...</div>; // Prevent navigation during logout/login
    }

    if (!isAuthenticated) {
        return <Navigate to="/auth/login" replace />;
    }
    return children;
}

export default ProtectedRoute;