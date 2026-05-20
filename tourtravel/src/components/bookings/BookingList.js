import React, { useEffect, useState } from "react";
import { getBookings, getUserBookings, deleteBooking, updateBookingStatus } from "../../services/BookingService";
import "./BookingList.css";

function BookingList({ setEditBooking, setShowForm, userId }) {

    const [bookings, setBookings] = useState([]);
    const role = localStorage.getItem("role");


    const fetchBookings = () => {

        if (role === "ROLE_ADMIN") {
            getBookings()
                .then(response => {
                    setBookings(response.data);
                })
                .catch(error => {
                    console.error(error);
                });

        } else {
            getUserBookings(userId)
                .then(response => {
                    console.log("My Bookings:", response.data);
                    setBookings(response.data);
                })
                .catch(error => {
                    console.error(error);
                });
        }
    };

    useEffect(() => {
        console.log("UserId:", userId);
        fetchBookings();
    }, []);

    const handleDelete = (id, status) => {

        if (status !== "CANCELLED") {
            alert("First cancel the booking!");
            return;
        }

        deleteBooking(id)
            .then(() => {
                fetchBookings();
            })
            .catch(error => {
                console.error(error);
            });
    };

    const handleCancel = (id) => {
        updateBookingStatus(id, "CANCELLED")
            .then(() => {
                alert("Booking Cancelled");
                fetchBookings();
            })
            .catch(error => {
                console.error(error);
            });
    };

    return (
        <div className="booking-list-container">
            <h2>Booking List</h2>

            <table className="booking-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Package</th>
                        <th>Date</th>
                        <th>Persons</th>
                        <th>Total Amount</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {bookings.map(b => (
                        <tr key={b.id}>
                            <td>{b.id}</td>
                            <td>{b.tourPackage?.packageName}</td>
                            <td>{b.bookingDate}</td>
                            <td>{b.numberOfPersons}</td>
                            <td>{b.totalAmount}</td>
                            <td>{b.status}</td>



                            <td>
                                <div className="action-buttons">

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(b.id, b.status)}
                                    >
                                        Delete
                                    </button>

                                    <button
                                        className="edit-btn"
                                        onClick={() => {
                                            setEditBooking(b);
                                            setShowForm(true);
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="cancel-btn"
                                        onClick={() => handleCancel(b.id)}
                                    >
                                        Cancel
                                    </button>

                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
}

export default BookingList;