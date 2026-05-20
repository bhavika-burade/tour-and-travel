import React, { useEffect, useState } from "react";
import { getPackages, deletePackage } from "../../services/TourPackageService";

function TourPackageList() {

    const [packages, setPackages] = useState([]);

    const fetchPackages = () => {
        getPackages()
            .then(response => {
                setPackages(response.data);
            })
            .catch(error => {
                console.error(error);
            });
    };

    useEffect(() => {
        fetchPackages();
    }, []);

    const handleDelete = (id) => {
        deletePackage(id)
            .then(() => {
                fetchPackages();
            })
            .catch(error => {
                console.error(error);
            });
    };

    return (
        <div>
            <h2>Tour Package List</h2>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Package Name</th>
                        <th>Price</th>
                        <th>Duration</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {packages.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.packageName}</td>
                            <td>{p.price}</td>
                            <td>{p.duration}</td>
                            <td>
                                <button onClick={() => handleDelete(p.id)}>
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

export default TourPackageList;
