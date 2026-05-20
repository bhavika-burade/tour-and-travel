import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import { Link } from "react-router-dom";
function Home() {

    const navigate = useNavigate();

    return (

        <div>

            <div className="hero">

                <div className="hero-content">

                    <h1>Explore The World 🌍</h1>

                    <p>Discover amazing destinations</p>

                    <Link to="/login">
                        <button className="explore-btn">
                            Login
                        </button>
                    </Link>

                    <br /><br />

                    <p>
                        New user?
                        <Link to="/register" style={{ color: "yellow" }}>
                            Register here
                        </Link>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Home;