import { useState } from "react";
import { useNavigate } from "react-router-dom";

import authService from "../../services/authService";

const Register = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: ""
    });

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    const [loading, setLoading] = useState(false);


    // Handle input changes

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

    };


    // Register

    const handleRegister = async (e) => {

        e.preventDefault();

        setError("");

        setSuccess("");


        // Validation

        if (
            !formData.fullName ||
            !formData.email ||
            !formData.password ||
            !formData.confirmPassword ||
            !formData.phoneNumber
        ) {

            setError("Please fill all fields.");

            return;

        }


        if (formData.password !== formData.confirmPassword) {

            setError("Passwords do not match.");

            return;

        }


        try {

            setLoading(true);


            const registerData = {

                fullName: formData.fullName,

                email: formData.email,

                password: formData.password,

                phoneNumber: formData.phoneNumber

            };


            console.log("Register data:", registerData);


            const response =
                await authService.register(registerData);


            console.log("Register response:", response);


            if (response.success) {

                setSuccess(
                    response.message ||
                    "Registration successful."
                );


                // Clear form

                setFormData({
                    fullName: "",
                    email: "",
                    password: "",
                    confirmPassword: "",
                    phoneNumber: ""
                });


                // Go to login after 1 second

                setTimeout(() => {

                    navigate("/login");

                }, 1000);

            }
            else {

                setError(
                    response.message ||
                    "Registration failed."
                );

            }

        }
        catch (error) {

            console.error(
                "Registration error:",
                error
            );


            if (error.response) {

                setError(
                    error.response.data?.message ||
                    "Registration failed."
                );

            }
            else if (error.request) {

                setError(
                    "Unable to connect to server."
                );

            }
            else {

                setError(
                    error.message ||
                    "Registration failed."
                );

            }

        }
        finally {

            setLoading(false);

        }

    };


    return (

        <div className="container">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow mt-5">

                        <div className="card-body p-4">

                            <h3 className="text-center mb-4">
                                Create Account
                            </h3>


                            {/* Error */}

                            {error && (

                                <div className="alert alert-danger">

                                    {error}

                                </div>

                            )}


                            {/* Success */}

                            {success && (

                                <div className="alert alert-success">

                                    {success}

                                </div>

                            )}


                            <form onSubmit={handleRegister}>


                                {/* Full Name */}

                                <div className="mb-3">

                                    <label className="form-label">

                                        Full Name

                                    </label>

                                    <input
                                        type="text"
                                        name="fullName"
                                        className="form-control"
                                        placeholder="Enter full name"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* Email */}

                                <div className="mb-3">

                                    <label className="form-label">

                                        Email

                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />

                                </div>

                                {/* Phone */}

                                <div className="mb-3">

                                    <label className="form-label">

                                        Phone

                                    </label>

                                    <input
                                        type="number"
                                        name="phoneNumber"                                        
                                        maxLength={10}
                                        className="form-control"
                                        placeholder="Enter phone number"
                                        value={formData.phoneNumber}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* Password */}

                                <div className="mb-3">

                                    <label className="form-label">

                                        Password

                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        placeholder="Enter password"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* Confirm Password */}

                                <div className="mb-3">

                                    <label className="form-label">

                                        Confirm Password

                                    </label>

                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        className="form-control"
                                        placeholder="Confirm password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* Register Button */}

                                <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                    disabled={loading}
                                >

                                    {loading
                                        ? "Creating Account..."
                                        : "Register"
                                    }

                                </button>


                            </form>


                            {/* Login */}

                            <div className="text-center mt-3">

                                <span>
                                    Already have an account?
                                </span>

                                <button
                                    type="button"
                                    className="btn btn-link"
                                    onClick={() =>
                                        navigate("/login")
                                    }
                                >

                                    Login

                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Register;