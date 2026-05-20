import React from "react";
import "./CategoryPage.css";

function BeachHolidayPage({ setActivePage }) {

    const beachPackages = [

        {
            id: 1,
            name: "Goa Beach Tour",
            days: "5 Days",
            price: "₹15,000",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        },

        {
            id: 2,
            name: "Maldives Luxury Package",
            days: "7 Days",
            price: "₹50,000",
            image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd"
        },

        {
            id: 3,
            name: "Bali Beach Holiday",
            days: "6 Days",
            price: "₹35,000",
            image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4"
        },

        {
            id: 4,
            name: "Andaman Beach Trip",
            days: "4 Days",
            price: "₹20,000",
            image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
        }

    ];

    return (

        <div className="category-page">

            <h1 className="category-title">
                🌴 Beach Holidays
            </h1>

            <div className="category-container">

                {beachPackages.map((pkg) => (

                    <div className="category-card" key={pkg.id}>

                        <img
                            src={pkg.image}
                            alt={pkg.name}
                        />

                        <h2>{pkg.name}</h2>

                        <p>{pkg.days}</p>

                        <h3>{pkg.price}</h3>

                        <button onClick={() => setActivePage("bookings")}>
                            Book Now
                        </button>

                    </div>

                ))}

            </div>

        </div>

    );
}

export default BeachHolidayPage;