import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from './components/AuthContext'; // 🔑 NEW IMPORT: Assuming path is correct

const AppRoutes = () => {
    // 1. Fetch authentication state from the global context
    const { isAuthenticated, isLoading } = useAuth(); 

  
    if (isLoading) {
        return <div>Initializing Application...</div>; 
    }

    return (
        <Routes>
            <Route path="/" element={<Navigate to="/auth/login" replace />} />

            {/* 🔑 MODIFIED LOGIN ROUTE: Uses context's isAuthenticated state 🔑 */}
            <Route
                path="/auth/login"
                element={
                    isAuthenticated ? (
                        // If logged in (according to context), redirect to home.
                        <Navigate to="/home" replace />
                    ) : (
                        // If NOT logged in, show the login form.
                        <Login />
                    )
                }
            />

            {/* The ProtectedRoute component should also use the useAuth hook now. */}
            <Route
                path="/home"
                element={
                    <ProtectedRoute>
                        <Home />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<h1>404 - Page Not Found</h1>} />
        </Routes>
    );
};

export default AppRoutes;