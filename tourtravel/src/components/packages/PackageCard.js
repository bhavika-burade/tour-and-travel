import React from "react";

function PackageCard({ packages, handleBook }) {

    return (

        <div className="package-container">

            {packages.map(p => (

                <div key={p.id} className="package-card">

                    <img
                        className="package-image"
                        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                        alt="travel"
                    />

                    <h3>{p.packageName}</h3>

                    <p>Destination: {p.destination}</p>

                    <p>Price: ₹{p.price}</p>

                    <p>Duration: {p.duration}</p>

                    <button
                        className="package-btn"
                        onClick={() => handleBook(p.id)}
                    >
                        Book Now
                    </button>

                </div>

            ))}

        </div>

    );
}

export default PackageCard;