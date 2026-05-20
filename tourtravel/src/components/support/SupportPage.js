import React from "react";
import "./SupportPage.css";

function SupportPage() {

    return (

        <div className="support-page">

            <h1>Customer Support 🤝</h1>

            <p>If you have any questions about your travel booking, contact us.</p>

            <div className="support-info">

                <div className="support-card">
                    <h3>📞 Call Us</h3>
                    <p>+91 9876543210</p>
                </div>

                <div className="support-card">
                    <h3>📧 Email</h3>
                    <p>support@tourtravel.com</p>
                </div>

                <div className="support-card">
                    <h3>💬 Live Chat</h3>
                    <p>Available 9AM - 8PM</p>
                </div>

            </div>

            <div className="support-form">

                <input type="text" placeholder="Your Name" />

                <input type="email" placeholder="Your Email" />

                <textarea placeholder="Write your message"></textarea>

                <button>Send Message</button>

            </div>

        </div>

    );

}

export default SupportPage;