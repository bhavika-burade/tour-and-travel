import React, { useState } from "react";
import "./Auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        phone: ""
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleRegister = (e) => {
        e.preventDefault();

        axios.post("http://localhost:3131/users/register", user)
            .then(() => {
                alert("Registration Successful");
                navigate("/login");
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="login-container">

            <form onSubmit={handleRegister} className="login-card">
                <h2>User Register</h2>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="phone"
                    placeholder="Enter Phone Number"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    Register
                </button>
                <p>
                    Already have account?
                    <span
                        onClick={() => navigate("/login")}
                        style={{ color: "blue", cursor: "pointer" }}
                    >
                        Login Here
                    </span>
                </p>
            </form>

        </div>
    );


}

export default Register;
