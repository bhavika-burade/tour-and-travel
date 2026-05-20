import axios from "axios";

const API_URL = "http://localhost:3131/bookings";

const getAuthHeader = () => {
    const token = localStorage.getItem("token");

    if (token) {
        return {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
    } else {
        return {};
    }
};

export const getBookings = () => axios.get(API_URL, getAuthHeader());

export const addBooking = (booking, userId, packageId) =>
    axios.post(
        `${API_URL}/add?userId=${userId}&packageId=${packageId}`,
        booking,
        getAuthHeader()
    );

export const updateBooking = (id, booking) =>
    axios.put(`${API_URL}/${id}`, booking, getAuthHeader());

export const deleteBooking = (id) =>
    axios.delete(`${API_URL}/${id}`, getAuthHeader());

export const getUserBookings = (userId) =>
    axios.get(`http://localhost:3131/bookings/user/${userId}`, getAuthHeader());

export const updateBookingStatus = (id, status) =>
    axios.put(
        `http://localhost:3131/bookings/${id}/status?status=${status}`,
        {},
        getAuthHeader()
    );