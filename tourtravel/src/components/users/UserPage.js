import React, { useState, useEffect } from "react";
import { getUsers } from "../../services/UserService";
import AddUser from "./AddUser";
import UserList from "./UserList";

function UserPage() {

    const [users, setUsers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editUser, setEditUser] = useState(null);

    const fetchUsers = () => {
        getUsers()
            .then(res => setUsers(res.data))
            .catch(err => console.error(err));
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div >
            <div className="floating-buttons">
                <button
                    className="back-btn"
                    onClick={() => window.history.back()}
                >
                    ← Back
                </button>

                <button
                    className="add-user-btn"
                    onClick={() => setShowForm(true)}
                >
                    + Add User
                </button>

            </div>
            {showForm ? (
                <AddUser
                    refreshUsers={fetchUsers}
                    editUser={editUser}
                    setEditUser={setEditUser}
                    setShowForm={setShowForm}   // ⭐ MUST ADD
                />
            ) : (
                <UserList
                    users={users}
                    setShowForm={setShowForm}
                    setEditUser={setEditUser}
                    refreshUsers={fetchUsers}
                />
            )}
        </div>
    );
}

export default UserPage;
