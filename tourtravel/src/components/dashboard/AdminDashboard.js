import React, { useState, useEffect } from "react";
import UserPage from "../users/UserPage";
import BookingPage from "../bookings/BookingPage";
import TourPackagePage from "../packages/TourPackagePage";
import "./AdminDashboard.css";
import axios from "axios";
function AdminDashboard({ onLogout }) {

    const [activePage, setActivePage] = useState("dashboard");
    const [counts, setCounts] = useState({
        users: 0,
        bookings: 0,
        packages: 0
    });
    const fetchCounts = async () => {
        try {
            const token = localStorage.getItem("token");

            const headers = {
                Authorization: `Bearer ${token}`
            };

            const usersRes = await axios.get("http://localhost:3131/users", { headers });
            const bookingsRes = await axios.get("http://localhost:3131/bookings", { headers });
            const packagesRes = await axios.get("http://localhost:3131/packages", { headers });

            setCounts({
                users: usersRes.data.length,
                bookings: bookingsRes.data.length,
                packages: packagesRes.data.length
            });

        } catch (error) {
            console.log(error);
        }
    };
    useEffect(() => {
        fetchCounts();
    }, []);
    return (

        <div className="dashboard">

            {/* HERO SECTION */}
            {activePage === "dashboard" && (

                <>
                    <div className="hero-section">
                        <div className="hero-overlay">
                            <h1>Admin Panel</h1>
                            <p>Manage Users, Bookings & Packages</p>

                            <button
                                className="hero-btn"
                                onClick={() => {
                                    alert("clicked");
                                    setActivePage("bookings");
                                }}
                            >
                                View Bookings
                            </button>
                        </div>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="dashboard-buttons">

                        <button onClick={() => setActivePage("users")}>
                            Manage Users
                        </button>

                        <button onClick={() => setActivePage("bookings")}>
                            Bookings
                        </button>

                        <button onClick={() => setActivePage("packages")}>
                            Packages
                        </button>

                        <button onClick={onLogout}>
                            Logout
                        </button>

                    </div>

                    {/* HIGHLIGHT CARDS */}
                    <div className="highlight-section">
                        <div className="card green">
                            <h3>👤 Total Users</h3>
                            {<p>{counts.users}</p>}
                        </div>

                        <div className="card blue">
                            <h3>📦 Total Bookings</h3>
                            {<p>{counts.bookings}</p>}
                        </div>

                        <div className="card orange">
                            <h3>🌍 Total Packages</h3>
                            {<p>{counts.packages}</p>}
                        </div>

                    </div>
                </>
            )}

            {/* OTHER PAGES */}
            {activePage !== "dashboard" && (
                <div className="back-container">
                    <button
                        className="back-btn"
                        onClick={() => setActivePage("dashboard")}
                    >
                        ← Back
                    </button>
                </div>
            )}

            {activePage === "users" && <UserPage />}
            {activePage === "bookings" && (
                <div>
                    <h1>Booking Page Open</h1>
                    <BookingPage />
                </div>
            )}
            {activePage === "packages" && <TourPackagePage />}
        </div>
    );
}

export default AdminDashboard;