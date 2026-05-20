import React from "react";
import "./Navbar.css";

function Navbar({ setActivePage }) {

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/";
    };

    return (

        <div className="navbar">

            <h2 className="logo">🌍 Tour Travel</h2>

            <div className="nav-buttons">

                <button onClick={() => setActivePage("packages")}>
                    View Packages
                </button>

                <button onClick={() => setActivePage("bookings")}>
                    My Bookings
                </button>

                <button onClick={() => setActivePage("destinations")}>
                    Destinations
                </button>

                <button onClick={() => setActivePage("support")}>
                    Support
                </button>

                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>

            </div>

        </div>
    );
}

export default Navbar;