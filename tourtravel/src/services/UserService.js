import axios from "axios";

const BASE_URL = "http://localhost:3131/users";

const getAuthHeader = () => {
    const token = localStorage.getItem("token");

    console.log("TOKEN:", token);

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

// Get All Users
export const getUsers = () =>
    axios.get(BASE_URL, getAuthHeader());

// Add User
export const addUser = (user) =>
    axios.post(BASE_URL, user, getAuthHeader());

// Update User
export const updateUser = (id, user) =>
    axios.put(`${BASE_URL}/${id}`, user, getAuthHeader());

// Delete User
export const deleteUser = (id) =>
    axios.delete(`${BASE_URL}/${id}`, getAuthHeader());