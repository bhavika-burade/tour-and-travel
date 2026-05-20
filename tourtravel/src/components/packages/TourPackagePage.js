import React, { useState, useEffect } from "react";
import "../../styles/package.css";
import PackageCard from "./PackageCard";
import AddTourPackage from "./AddTourPackage";
import TourPackageList from "./TourPackageList";
import BookingForm from "../bookings/BookingForm";
import {
    addPackage,
    getPackages,
    updatePackage,
    deletePackage
} from "../../services/TourPackageService";

import { addBooking } from "../../services/BookingService";
const TourPackagePage = ({ selectedCategory }) => {

    const role = localStorage.getItem("role");

    const [showForm, setShowForm] = useState(true);
    const [packages, setPackages] = useState([]);
    const [editId, setEditId] = useState(null);
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [selectedPackageId, setSelectedPackageId] = useState(null);
    const [pkg, setPkg] = useState({
        packageName: "",
        destination: "",
        price: "",
        duration: "",
        category: ""
    });

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = () => {
        getPackages()
            .then(res => {
                console.log(res.data);   // check data
                setPackages(res.data);
            })
            .catch(err => console.log(err));
    };

    const handleChange = (e) => {
        setPkg({ ...pkg, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editId) {
            updatePackage(editId, pkg)
                .then(() => {
                    alert("Package Updated Successfully");
                    resetForm();
                })
                .catch(err => console.log(err));
        } else {
            addPackage(pkg)
                .then(() => {
                    alert("Package Added Successfully");
                    resetForm();
                })
                .catch(err => console.log(err));
        }
    };

    const handleEdit = (p) => {
        setPkg({
            packageName: p.packageName,
            destination: p.destination,
            price: p.price,
            duration: p.duration
        });
        setEditId(p.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        deletePackage(id)
            .then(() => {
                alert("Deleted Successfully");
                fetchPackages();
            })
            .catch(err => console.log(err));
    };

    const resetForm = () => {
        setPkg({
            packageName: "",
            destination: "",
            price: "",
            duration: "",
            category: ""
        });
        setEditId(null);
        fetchPackages();
        setShowForm(false);
    };

    const filteredPackages = packages.filter((pkg) => {

        if (!selectedCategory) {
            return true;
        }

        return pkg.category === selectedCategory;
    });
    const handleBook = (packageId) => {
        setSelectedPackageId(packageId);
        setShowBookingForm(true);
    };
    return (
        <div>

            {/* USER VIEW (CARDS) */}
            {role === "ROLE_USER" && (

                <PackageCard
                    packages={filteredPackages}
                    handleBook={handleBook}
                />

            )}

            {showBookingForm && (
                <BookingForm
                    packageId={selectedPackageId}
                    onClose={() => setShowBookingForm(false)}
                />
            )}

            {/* ADMIN VIEW */}
            {role === "ROLE_ADMIN" && (
                <div>

                    <button
                        onClick={() => {
                            console.log("clicked");
                            setShowForm(!showForm);
                            fetchPackages();
                        }}
                    >
                        {showForm ? "Show Tour Package List" : "Add New Tour Package"}
                    </button>

                    <hr />

                    {showForm ? (

                        <AddTourPackage refreshPackages={fetchPackages} />

                    ) : (

                        <TourPackageList
                            packages={packages}
                            handleEdit={handleEdit}
                            handleDelete={handleDelete}
                        />

                    )}

                </div>
            )}

        </div>
    );
};

export default TourPackagePage;