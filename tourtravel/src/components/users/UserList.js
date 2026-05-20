import React from "react";
import { deleteUser } from "../../services/UserService";
import "./UserList.css";
function UserList({ users, setShowForm, setEditUser, refreshUsers }) {

    const handleEdit = (user) => {
        setEditUser(user);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        console.log("Deleting ID:", id); // check

        deleteUser(id)
            .then(() => {
                alert("User deleted");
                refreshUsers();
            })
            .catch(err => console.log(err));
    };

    return (
        <div className="user-page">
            <h2>User List</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map(user => (
                        <tr key={user.userId}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>
                                <button onClick={() => handleEdit(user)}>
                                    Edit
                                </button>
                                <button onClick={() => handleDelete(user.userId)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default UserList;
