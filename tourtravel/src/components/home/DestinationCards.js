import React from "react";
import "./DestinationCards.css";

function DestinationCards() {

    const destinations = [
        {
            name: "Goa",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        },
        {
            name: "Manali",
            image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
        },
        {
            name: "Kashmir",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
        }
    ];

    return (
        <div className="dest-section">

            <h2>Popular Destinations</h2>

            <div className="dest-container">

                {destinations.map((d, index) => (

                    <div key={index} className="dest-card">

                        <img src={d.image} alt={d.name} />

                        <h3>{d.name}</h3>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default DestinationCards;