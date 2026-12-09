import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const EditProfile = () => {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [fullName, setFullName] = useState(
        user?.fullName || ""
    );

    const [email] = useState(
        user?.email || ""
    );

    const [error, setError] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        setError("");

        if (!fullName.trim()) {
            setError("Full name is required.");
            return;
        }

        /*
         * We will connect this form to the
         * backend Update Profile API next.
         */

        alert(
            "Profile update API is not connected yet."
        );
    };

    return (
        <div className="container py-4">

            <div className="row justify-content-center">

                <div className="col-lg-7">

                    <div className="card shadow-sm">

                        <div className="card-header bg-success text-white">

                            <h4 className="mb-0">
                                Edit Profile
                            </h4>

                        </div>

                        <div className="card-body p-4">

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={fullName}
                                        onChange={(e) =>
                                            setFullName(
                                                e.target.value
                                            )
                                        }
                                        placeholder="Enter full name"
                                    />

                                </div>

                                <div className="mb-4">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        value={email}
                                        readOnly
                                    />

                                    <small className="text-muted">
                                        Email cannot be changed here.
                                    </small>

                                </div>

                                <div className="d-flex gap-2">

                                    <button
                                        type="submit"
                                        className="btn btn-success"
                                    >
                                        Save Changes
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            navigate("/profile")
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

export default EditProfile;