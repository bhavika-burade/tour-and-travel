import React, { useState, useEffect } from "react";
import { addBooking, updateBooking } from "../../services/BookingService";
import "./AddBooking.css"; // Make sure to import your CSS file

const userId = localStorage.getItem("userId");
const packageId = 1; // temporary (nantar dynamic karu)

function AddBooking({ refreshBookings, editBooking, setEditBooking }) {
    const [booking, setBooking] = useState({
        bookingDate: "",
        numberOfPersons: "",
        totalAmount: ""
    });

    useEffect(() => {
        if (editBooking) {
            setBooking(editBooking);
        }
    }, [editBooking]);

    const handleChange = (e) => {
        setBooking({
            ...booking,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editBooking) {
            updateBooking(editBooking.id, booking)
                .then(() => {
                    refreshBookings();
                    setEditBooking(null);
                });
        } else {
            addBooking(booking, userId, packageId)
                .then(() => {
                    refreshBookings();
                })
        }

        setBooking({
            bookingDate: "",
            numberOfPersons: "",
            totalAmount: ""
        });
    };

    return (
        <div className="booking-form-wrapper">
            <div className="form-container">
                <h2>{editBooking ? "Edit Booking" : "Add Booking"}</h2>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Date:</label>
                        <input
                            type="date"
                            name="bookingDate"
                            value={booking.bookingDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Persons:</label>
                        <input
                            type="number"
                            name="numberOfPersons"
                            placeholder="Enter number of persons"
                            value={booking.numberOfPersons}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Total Amount:</label>
                        <input
                            type="number"
                            name="totalAmount"
                            placeholder="Enter amount"
                            value={booking.totalAmount}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="submit-btn">
                            {editBooking ? "Update Booking" : "Add Booking"}
                        </button>
                        {editBooking && (
                            <button type="button" className="cancel-btn" onClick={() => setEditBooking(null)}>
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddBooking;