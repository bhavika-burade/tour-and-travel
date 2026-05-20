import React, { useState } from "react";
import BookingPage from "../bookings/BookingPage";
import TourPackagePage from "../packages/TourPackagePage";
import Navbar from "../layout/Navbar";
import "./UserDashboard.css";
import SupportPage from "../support/SupportPage";
import BeachHolidayPage from "../categories/BeachHolidayPage";
import MountainTripsPage from "../categories/MountainTripsPage";
import CityToursPage from "../categories/CityToursPage";
import CruisePackagesPage from "../categories/CruisePackagesPage";
import BookingForm from "../bookings/BookingForm";
function UserDashboard({ onLogout }) {

    const [activePage, setActivePage] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    return (

        <div className="dashboard">

            {/* Navbar */}
            <Navbar setActivePage={setActivePage} />

            {/* Hero Section */}
            <div className="hero-section">

                <div className="hero-overlay">

                    <h1>Explore The World 🌍</h1>

                    <p>Find and book amazing travel packages</p>

                    <button
                        className="hero-btn"
                        onClick={() => setActivePage("packages")}
                    >
                        Explore Packages
                    </button>

                </div>

            </div>

            {/* Destination Cards */}

            <div className="destination-section">

                <div
                    className="destination-card"
                    onClick={() => setActivePage("packages")}
                >
                    <img src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2" alt="Goa" />
                    <h3>Goa</h3>
                </div>

                <div
                    className="destination-card"
                    onClick={() => setActivePage("packages")}
                >
                    <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" alt="Manali" />
                    <h3>Manali</h3>
                </div>

                <div
                    className="destination-card"
                    onClick={() => setActivePage("packages")}
                >
                    <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" alt="Kashmir" />
                    <h3>Kashmir</h3>
                </div>

            </div>

            {/* Travel Highlights */}

            <div className="highlight-section">

                <div
                    className="highlight-card"
                    onClick={() => {

                        setActivePage("beach");
                    }}
                >
                    🌴 Beach Holidays
                </div>

                <div
                    className="highlight-card"
                    onClick={() => {

                        setActivePage("mountain");
                    }}
                >
                    🏔 Mountain Trips
                </div>

                <div
                    className="highlight-card"
                    onClick={() => {
                        setActivePage("city");
                    }}
                >
                    🏙 City Tours
                </div>

                <div
                    className="highlight-card"
                    onClick={() => {
                        setActivePage("cruise");
                    }}
                >
                    🚢 Cruise Packages
                </div>

            </div>

            {/* Dynamic Content */}

            <div className="dashboard-content">

                {activePage === "packages" && (<TourPackagePage selectedCategory={selectedCategory} />)}

                {activePage === "beach" && (
                    <BeachHolidayPage setActivePage={setActivePage} />
                )}

                {activePage === "mountain" && <MountainTripsPage />}

                {activePage === "city" && <CityToursPage />}

                {activePage === "cruise" && <CruisePackagesPage />}

                {activePage === "bookings" && (
                    <BookingForm onClose={() => setActivePage("")} />
                )}
                {activePage === "destinations" && <h2>Popular Destinations Coming Soon</h2>}

                {activePage === "support" && <SupportPage />}
            </div>

        </div>

    );
}

export default UserDashboard;