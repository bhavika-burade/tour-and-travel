import React, { useState, useEffect } from "react";
import { addUser, updateUser } from "../../services/UserService";
import "./AddUser.css";
function AddUser({ refreshUsers, editUser, setEditUser, setShowForm }) {

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        phone: ""
    });

    useEffect(() => {
        if (editUser) {
            setUser(editUser);
        }
    }, [editUser]);

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editUser) {
            updateUser(editUser.userId, user)
                .then(() => {
                    alert("User Updated Successfully ");
                    setEditUser(null);
                    setShowForm(false);
                    setUser({ name: "", email: "", password: "", phone: "" });
                    refreshUsers();
                })
                .catch(error => {
                    console.error(error);
                });
        } else {
            addUser(user)
                .then(() => {
                    alert("User Added Successfully ");
                    setUser({ name: "", email: "", password: "", phone: "" });
                    refreshUsers();
                })
                .catch(error => {
                    console.error(error);
                });
        }
    };

    return (
        <div className="form-overlay">

            <form onSubmit={handleSubmit} className="form-box">

                {/* HEADER */}
                <div className="form-header">
                    <button
                        type="button"
                        className="back-btn"
                        onClick={() => setShowForm(false)}
                    >
                        ← Back
                    </button>

                    <h2>{editUser ? "Edit User" : "Add User"}</h2>

                    <button
                        type="button"
                        className="close-btn"
                        onClick={() => setShowForm(false)}
                    >
                        ✖
                    </button>
                </div>

                {/* FORM BODY */}
                <div className="form-body">

                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            value={user.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={user.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={user.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone</label>
                        <input
                            type="text"
                            name="phone"
                            value={user.phone}
                            onChange={handleChange}
                        />
                    </div>

                </div>

                {/* FOOTER */}
                <div className="form-footer">
                    <button type="submit" className="submit-btn">
                        {editUser ? "Update User" : "Add User"}
                    </button>
                </div>

            </form>

        </div>
    );

}

export default AddUser;
