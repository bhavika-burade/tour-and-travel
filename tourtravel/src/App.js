import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./components/auth/Register";
import AdminDashboard from "./components/dashboard/AdminDashboard";
import UserDashboard from "./components/dashboard/UserDashboard";
import Login from "./components/auth/Login";
import Home from "./components/home/Home";

import "./App.css";

function App() {

    const [role, setRole] = useState(null);

    useEffect(() => {
        const storedRole = localStorage.getItem("role");

        if (storedRole) {
            setRole(storedRole);
        }
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        setRole(null);
        window.location.href = "/login";
    };

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Home />} />

                <Route
                    path="/login"
                    element={<Login setRole={setRole} />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/admin"
                    element={<AdminDashboard onLogout={handleLogout} />}
                />

                <Route
                    path="/user"
                    element={<UserDashboard onLogout={handleLogout} />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;