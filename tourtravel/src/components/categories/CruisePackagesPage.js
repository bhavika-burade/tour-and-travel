import React from "react";
import "./CategoryPage.css";

function CruisePackagesPage() {

    const cruisePackages = [

        {
            id: 1,
            name: "Luxury Dubai Cruise",
            days: "5 Days",
            price: "₹60,000",
            image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
        },

        {
            id: 2,
            name: "Mediterranean Cruise Tour",
            days: "8 Days",
            price: "₹1,20,000",
            image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
        },

        {
            id: 3,
            name: "Singapore Ocean Cruise",
            days: "6 Days",
            price: "₹75,000",
            image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98"
        },

        {
            id: 4,
            name: "Royal Caribbean Cruise",
            days: "10 Days",
            price: "₹1,50,000",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        }

    ];

    return (

        <div className="category-page">

            <h1 className="category-title">
                🚢 Cruise Packages
            </h1>

            <div className="category-container">

                {cruisePackages.map((pkg) => (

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

export default CruisePackagesPage;