import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Profile = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    if (!user) {
        return (
            <div className="container py-5 text-center">
                <h4>Please login to view your profile.</h4>

                <button
                    className="btn btn-success mt-3"
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>
            </div>
        );
    }

    return (
        <div className="container py-4">

            <div className="row justify-content-center">

                <div className="col-lg-7">

                    <div className="card shadow-sm">

                        <div className="card-header bg-success text-white">
                            <h4 className="mb-0">
                                My Profile
                            </h4>
                        </div>

                        <div className="card-body p-4">

                            {/* Profile Icon */}
                            <div className="text-center mb-4">

                                <div
                                    className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center mx-auto"
                                    style={{
                                        width: "90px",
                                        height: "90px",
                                        fontSize: "40px"
                                    }}
                                >
                                    {user.fullName
                                        ?.charAt(0)
                                        .toUpperCase()}
                                </div>

                                <h4 className="mt-3 mb-1">
                                    {user.fullName}
                                </h4>

                                <p className="text-muted mb-0">
                                    FamNeeds Customer
                                </p>

                            </div>

                            <hr />

                            {/* Full Name */}
                            <div className="mb-3">

                                <label className="form-label fw-bold">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={user.fullName || ""}
                                    readOnly
                                />

                            </div>

                            {/* Email */}
                            <div className="mb-3">

                                <label className="form-label fw-bold">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    value={user.email || ""}
                                    readOnly
                                />

                            </div>

                            {/* User ID */}
                            <div className="mb-4">

                                <label className="form-label fw-bold">
                                    User ID
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={user.userId || ""}
                                    readOnly
                                />

                            </div>

                            <div className="d-flex gap-2 flex-wrap">

                                <button
                                    className="btn btn-success"
                                    onClick={() =>
                                        navigate("/profile/edit")
                                    }
                                >
                                    Edit Profile
                                </button>

                                <button
                                    className="btn btn-outline-warning"
                                    onClick={() =>
                                        navigate("/profile/change-password")
                                    }
                                >
                                    Change Password
                                </button>

                                <button
                                    className="btn btn-outline-secondary"
                                    onClick={() =>
                                        navigate("/address")
                                    }
                                >
                                    My Addresses
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Profile;