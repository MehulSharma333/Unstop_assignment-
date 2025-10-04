// AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // 1. Check storage synchronously on load
    const initialUser = JSON.parse(
        localStorage.getItem("user") || sessionStorage.getItem("user") || 'null'
    );
    
    const [user, setUser] = useState(initialUser);
    const [isLoading, setIsLoading] = useState(false); // Used to block UI during auth ops

    // Function to update context and storage on login
    const login = (userData, remember) => {
        setUser(userData);
        if (remember) {
            localStorage.setItem("user", JSON.stringify(userData));
            sessionStorage.removeItem("user"); // Clear session if remembered
        } else {
            sessionStorage.setItem("user", JSON.stringify(userData));
            localStorage.removeItem("user"); // Clear local if not remembered
        }
    };

    // Function to update context and storage on logout
    const logout = () => {
        setIsLoading(true);
        // Simulate any async cleanup/API call
        setTimeout(() => {
            localStorage.removeItem("user");
            sessionStorage.removeItem("user");
            setUser(null);
            setIsLoading(false);
        }, 50); // Small, instant timeout to allow React to process unmount
    };

    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);