import React, { useState, useEffect } from "react";
import BookingList from "./BookingList";
import AddBooking from "./AddBooking";

function BookingPage() {

    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");
    const [showForm, setShowForm] = useState(false);
    const [editBooking, setEditBooking] = useState(null);
    const [refresh, setRefresh] = useState(false);

    const refreshBookings = () => {
        setRefresh(!refresh);
    };

    useEffect(() => {
        if (editBooking) {
            setShowForm(true);
        }
    }, [editBooking]);



    return (
        <div>

            {/* USER VIEW */}
            {role === "ROLE_USER" && (
                <div>
                    <h2>My Bookings</h2>

                    <BookingList userId={userId} />
                </div>
            )}

            {/* ADMIN VIEW */}
            {role === "ROLE_ADMIN" && (
                <div>

                    <button
                        className="toggle-btn"
                        onClick={() => {
                            console.log("Button clicked");
                            setShowForm(!showForm);
                            setEditBooking(null);
                        }}
                    >
                        {showForm ? "Show Booking List" : "Add New Booking"}
                    </button>

                    <hr />

                    {showForm ? (
                        <AddBooking
                            refreshBookings={refreshBookings}
                            editBooking={editBooking}
                            setEditBooking={setEditBooking}
                        />
                    ) : (
                        <BookingList
                            key={refresh}
                            userId={userId}
                            setEditBooking={setEditBooking}
                            setShowForm={setShowForm}
                        />
                    )}

                </div>
            )}

        </div>
    );
}

export default BookingPage;