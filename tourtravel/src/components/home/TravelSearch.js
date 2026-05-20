import React, { useState } from "react";
import "./TravelSearch.css";

function TravelSearch({ onSearch }) {

    const [location, setLocation] = useState("");
    const [date, setDate] = useState("");
    const [persons, setPersons] = useState("");

    const handleSearch = () => {

        if (!location) {
            alert("Please enter destination");
            return;
        }

        onSearch(location);   // send location to Home
    };

    return (

        <div className="search-container">

            <input
                type="text"
                placeholder="Destination"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
            />

            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />

            <input
                type="number"
                placeholder="Persons"
                value={persons}
                onChange={(e) => setPersons(e.target.value)}
            />

            <button onClick={handleSearch}>
                Search
            </button>

        </div>

    );
}

export default TravelSearch;