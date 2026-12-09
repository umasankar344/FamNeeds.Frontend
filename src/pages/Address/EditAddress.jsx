import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import addressService from "../../services/addressService";

const EditAddress = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        addressType: "Home",
        fullName: "",
        phoneNumber: "",
        houseNo: "",
        street: "",
        area: "",
        landmark: "",
        city: "",
        district: "",
        state: "",
        country: "India",
        pincode: "",
        isDefault: false
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        loadAddress();
    }, [id]);

    const loadAddress = async () => {

        try {

            setLoading(true);

            const data =
                await addressService.getAddressById(id);

            setFormData({
                addressType: data.addressType || "Home",
                fullName: data.fullName || "",
                phoneNumber: data.phoneNumber || "",
                houseNo: data.houseNo || "",
                street: data.street || "",
                area: data.area || "",
                landmark: data.landmark || "",
                city: data.city || "",
                district: data.district || "",
                state: data.state || "",
                country: data.country || "India",
                pincode: data.pincode || "",
                isDefault: data.isDefault || false
            });

        }
        catch (error) {

            console.error("Load address error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to load address."
            );

        }
        finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox"
                ? checked
                : value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setSaving(true);
            setError("");

            await addressService.updateAddress(
                id,
                formData
            );

            navigate("/address");

        }
        catch (error) {

            console.error("Update address error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to update address."
            );

        }
        finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <h4>Loading address...</h4>
            </div>
        );
    }

    return (
        <div className="container py-4">

            <div className="row justify-content-center">

                <div className="col-lg-8">

                    <div className="card shadow-sm">

                        <div className="card-body p-4">

                            <h3 className="mb-4">
                                Edit Address
                            </h3>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="row">

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            Address Type
                                        </label>

                                        <select
                                            className="form-select"
                                            name="addressType"
                                            value={formData.addressType}
                                            onChange={handleChange}
                                        >
                                            <option value="Home">
                                                Home
                                            </option>
                                            <option value="Work">
                                                Work
                                            </option>
                                            <option value="Other">
                                                Other
                                            </option>
                                        </select>
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            Full Name
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            Phone Number
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="phoneNumber"
                                            value={formData.phoneNumber}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            House No
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="houseNo"
                                            value={formData.houseNo}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            Street
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="street"
                                            value={formData.street}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            Area
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="area"
                                            value={formData.area}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            Landmark
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="landmark"
                                            value={formData.landmark}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            City
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            District
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="district"
                                            value={formData.district}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            State
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="state"
                                            value={formData.state}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            Country
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="country"
                                            value={formData.country}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">
                                            Pincode
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            name="pincode"
                                            value={formData.pincode}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                </div>

                                <div className="form-check mb-4">

                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="isDefault"
                                        name="isDefault"
                                        checked={formData.isDefault}
                                        onChange={handleChange}
                                    />

                                    <label
                                        className="form-check-label"
                                        htmlFor="isDefault"
                                    >
                                        Set as default address
                                    </label>

                                </div>

                                <div className="d-flex gap-2">

                                    <button
                                        type="submit"
                                        className="btn btn-success"
                                        disabled={saving}
                                    >
                                        {saving
                                            ? "Updating..."
                                            : "Update Address"}
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={() =>
                                            navigate("/address")
                                        }
                                    >
                                        Cancel
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default EditAddress;