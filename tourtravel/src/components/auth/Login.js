import React, { useState } from "react";
import "./Auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login({ setRole }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async () => {
        try {

            const response = await axios.post(
                "http://localhost:3131/users/login",
                { email, password }
            );

            const user = response.data;

            localStorage.setItem("token", user.token);
            localStorage.setItem("role", user.role);
            localStorage.setItem("userId", user.userId);

            setRole(user.role);

            if (user.role === "ROLE_ADMIN") {
                navigate("/admin");
            } else {
                navigate("/user");
            }

        } catch (error) {
            alert("Invalid Login");
        }
    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h2>Tour Travel Login</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleLogin}>Login</button>

                <p>
                    New user? <Link to="/register">Register here</Link>
                </p>

            </div>

        </div>
    );
}

export default Login;