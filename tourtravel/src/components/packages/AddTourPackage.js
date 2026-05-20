import React, { useState } from "react";
import { addPackage } from "../../services/TourPackageService";
import "./AddTourPackage.css"; // Same CSS file vapra

function AddTourPackage({ refreshPackages }) {
    const [pkg, setPkg] = useState({
        packageName: "",
        destination: "",
        price: "",
        duration: "",
        category: ""
    });

    const handleChange = (e) => {
        setPkg({
            ...pkg,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        addPackage(pkg)
            .then(() => {
                refreshPackages();
                setPkg({
                    packageName: "",
                    destination: "", // destination reset rahil
                    price: "",
                    duration: "",
                    category: ""
                });
            })
            .catch(error => {
                console.error(error);
            });
    };

    return (
        <div className="user-page">
            <div className="form-container">
                <h2>Add Tour Package</h2>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Package Name:</label>
                        <input
                            type="text"
                            name="packageName"
                            placeholder="Enter package name"
                            value={pkg.packageName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Destination:</label>
                        <input
                            type="text"
                            name="destination"
                            placeholder="Enter destination"
                            value={pkg.destination}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Price:</label>
                        <input
                            type="number"
                            name="price"
                            placeholder="Enter price"
                            value={pkg.price}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Duration:</label>

                        <div className="input-group">

                            <label>Category:</label>

                            <select
                                name="category"
                                value={pkg.category}
                                onChange={handleChange}
                                required
                            >

                                <option value="">Select Category</option>

                                <option value="beach">Beach</option>

                                <option value="mountain">Mountain</option>

                                <option value="city">City</option>

                                <option value="cruise">Cruise</option>

                            </select>

                        </div>
                        <input
                            type="text"
                            name="duration"
                            value={pkg.duration}
                            onChange={handleChange}
                            placeholder="e.g. 5 Days"
                            required
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="submit-btn">
                            Add Package
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddTourPackage;