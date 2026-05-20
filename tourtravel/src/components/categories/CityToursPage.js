import React from "react";
import "./CategoryPage.css";

function CityToursPage() {

    const cityPackages = [

        {
            id: 1,
            name: "Dubai City Tour",
            days: "5 Days",
            price: "₹45,000",
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c"
        },

        {
            id: 2,
            name: "Singapore City Package",
            days: "6 Days",
            price: "₹55,000",
            image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
        },

        {
            id: 3,
            name: "New York City Tour",
            days: "7 Days",
            price: "₹80,000",
            image: "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2"
        },

        {
            id: 4,
            name: "London City Explorer",
            days: "6 Days",
            price: "₹75,000",
            image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad"
        }

    ];

    return (

        <div className="category-page">

            <h1 className="category-title">
                🏙 City Tours
            </h1>

            <div className="category-container">

                {cityPackages.map((pkg) => (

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

export default CityToursPage;