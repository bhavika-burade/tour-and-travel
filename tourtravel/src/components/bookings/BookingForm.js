import React, { useState } from "react";
import "./BookingForm.css";
import { addBooking } from "../../services/BookingService";
function BookingForm({ onClose, packageId }) {

    const [persons, setPersons] = useState(1);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [mobile, setMobile] = useState("");
    const [email, setEmail] = useState("");
    const handlePayment = () => {

        console.log("Button Clicked ✅");

        const userId = localStorage.getItem("userId");

        console.log("UserId:", userId);
        console.log("PackageId:", packageId);

        const booking = {
            bookingDate: new Date().toISOString().split("T")[0],  // ✅ ADD THIS
            mobileNumber: mobile,
            email: email,
            fromDate: fromDate,
            toDate: toDate,
            numberOfPersons: persons,
            totalAmount: 5000,
            status: "PENDING"
        };

        console.log("Booking Data:", booking);

        addBooking(booking, userId, packageId)
            .then(() => {
                alert("Booking Successful ✅");
                onClose();
            })
            .catch(err => {
                console.log("Error:", err);
            });
    };

    return (

        <div className="booking-overlay">

            <div className="booking-form">

                <h2>Book Tour Package</h2>

                <label>Number of Persons</label>

                <input
                    type="number"
                    value={persons}
                    onChange={(e) => setPersons(e.target.value)}
                    min="1"
                />
                <label>Mobile Number</label>
                <input
                    type="text"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                />

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <label>From Date</label>

                <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                />

                <label>To Date</label>

                <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                />

                <div className="booking-buttons">

                    <button type="button" className="pay-btn" onClick={handlePayment}>
                        Pay Now
                    </button>

                    <button className="cancel-btn" onClick={onClose}>
                        Cancel
                    </button>

                </div>

            </div>

        </div>

    );

}

export default BookingForm;