import axios from "axios";

const BASE_URL = "http://localhost:3131/packages";

const getToken = () => {
    return localStorage.getItem("token");
};

// Get All Packages
export const getPackages = () =>
    axios.get(BASE_URL, {
        headers: {
            Authorization: "Bearer " + getToken()
        }
    });

// Add Package
export const addPackage = (pkg) =>
    axios.post(BASE_URL, pkg, {
        headers: {
            Authorization: "Bearer " + getToken()
        }
    });

// Update Package
export const updatePackage = (id, pkg) =>
    axios.put(`${BASE_URL}/${id}`, pkg, {
        headers: {
            Authorization: "Bearer " + getToken()
        }
    });

// Delete Package
export const deletePackage = (id) =>
    axios.delete(`${BASE_URL}/${id}`, {
        headers: {
            Authorization: "Bearer " + getToken()
        }
    });