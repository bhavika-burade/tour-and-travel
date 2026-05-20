import React from "react";
import "./CategoryPage.css";

function MountainTripsPage() {

    const mountainPackages = [

        {
            id: 1,
            name: "Manali Adventure Trip",
            days: "6 Days",
            price: "₹18,000",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
        },

        {
            id: 2,
            name: "Kashmir Valley Tour",
            days: "7 Days",
            price: "₹25,000",
            image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
        },

        {
            id: 3,
            name: "Shimla Snow Package",
            days: "5 Days",
            price: "₹16,000",
            image: "https://images.unsplash.com/photo-1519681393784-d120267933ba"
        },

        {
            id: 4,
            name: "Leh Ladakh Bike Trip",
            days: "8 Days",
            price: "₹40,000",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
        }

    ];

    return (

        <div className="category-page">

            <h1 className="category-title">
                🏔 Mountain Trips
            </h1>

            <div className="category-container">

                {mountainPackages.map((pkg) => (

                    <div className="category-card" key={pkg.id}>

                        <img
                            src={pkg.image}
                            alt={pkg.name}
                        />

                        <h2>{pkg.name}</h2>

                        <p>{pkg.days}</p>

                        <h3>{pkg.price}</h3>

                        <button>
                            Book Now
                        </button>

                    </div>

                ))}

            </div>

        </div>

    );
}

export default MountainTripsPage;