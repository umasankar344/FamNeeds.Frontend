import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import addressService from "../../services/addressService";
import { useAuth } from "../../context/AuthContext";

const Address = () => {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (user?.userId) {
            loadAddresses();
        }
    }, [user]);

    const loadAddresses = async () => {
        try {
            setLoading(true);
            setError("");

            const data =
                await addressService.getUserAddresses(user.userId);

            setAddresses(data);
        }
        catch (error) {
            console.error("Error loading addresses:", error);

            if (error.response) {
                setError(
                    error.response.data?.message ||
                    "Unable to load addresses."
                );
            }
            else {
                setError("Unable to connect to server.");
            }
        }
        finally {
            setLoading(false);
        }
    };

    const handleSetDefault = async (id) => {
        try {

            await addressService.setDefaultAddress(id);

            await loadAddresses();

        }
        catch (error) {
            console.error("Set default address error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to set default address."
            );
        }
    };

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this address?"
            );

        if (!confirmDelete) {
            return;
        }

        try {

            await addressService.deleteAddress(id);

            await loadAddresses();

        }
        catch (error) {
            console.error("Delete address error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to delete address."
            );
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <h4>Loading addresses...</h4>
            </div>
        );
    }

    return (
        <div className="container py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="mb-0">
                    My Addresses
                </h2>

                <button
                    className="btn btn-success"
                    onClick={() => navigate("/address/add")}
                >
                    + Add New Address
                </button>

            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {addresses.length === 0 ? (

                <div className="card shadow-sm">
                    <div className="card-body text-center py-5">

                        <h5>
                            No addresses found
                        </h5>

                        <p className="text-muted">
                            Add an address for delivery.
                        </p>

                        <button
                            className="btn btn-success"
                            onClick={() => navigate("/address/add")}
                        >
                            Add Address
                        </button>

                    </div>
                </div>

            ) : (

                <div className="row">

                    {addresses.map((address) => (

                        <div
                            className="col-lg-6 mb-4"
                            key={address.id}
                        >

                            <div
                                className={`card h-100 shadow-sm ${
                                    address.isDefault
                                        ? "border-success border-2"
                                        : ""
                                }`}
                            >

                                <div className="card-body">

                                    <div className="d-flex justify-content-between align-items-center mb-3">

                                        <h5 className="mb-0">
                                            {address.addressType}
                                        </h5>

                                        {address.isDefault && (
                                            <span className="badge bg-success">
                                                Default
                                            </span>
                                        )}

                                    </div>

                                    <div>

                                        <strong>
                                            {address.fullName}
                                        </strong>

                                        <p className="mb-1">
                                            {address.houseNo},{" "}
                                            {address.street}
                                        </p>

                                        <p className="mb-1">
                                            {address.area}
                                        </p>

                                        {address.landmark && (
                                            <p className="mb-1">
                                                Landmark:{" "}
                                                {address.landmark}
                                            </p>
                                        )}

                                        <p className="mb-1">
                                            {address.city},{" "}
                                            {address.district}
                                        </p>

                                        <p className="mb-1">
                                            {address.state} -{" "}
                                            {address.pincode}
                                        </p>

                                        <p className="mb-0">
                                            <strong>Phone:</strong>{" "}
                                            {address.phoneNumber}
                                        </p>

                                    </div>

                                    <hr />

                                    <div className="d-flex gap-2 flex-wrap">

                                        <button
                                            className="btn btn-outline-primary btn-sm"
                                            onClick={() =>
                                                navigate(
                                                    `/address/edit/${address.id}`
                                                )
                                            }
                                        >
                                            Edit
                                        </button>

                                        {!address.isDefault && (
                                            <button
                                                className="btn btn-outline-success btn-sm"
                                                onClick={() =>
                                                    handleSetDefault(
                                                        address.id
                                                    )
                                                }
                                            >
                                                Set Default
                                            </button>
                                        )}

                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() =>
                                                handleDelete(
                                                    address.id
                                                )
                                            }
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
};

export default Address;