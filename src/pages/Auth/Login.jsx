import { useState } from "react";
import { useNavigate } from "react-router-dom";

import authService from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        setError("");

        if (!email || !password) {

            setError("Please enter email and password.");

            return;
        }

        try {

            setLoading(true);

            const response = await authService.login(
                email,
                password
            );

            console.log("Login response:", response);

            if (response.success) {

                login(response.data);

                navigate("/");

            }
            else {

                setError(
                    response.message || "Login failed."
                );

            }

        }
        catch (error) {

            console.error("Login error:", error);

            if (error.response) {

                setError(
                    error.response.data?.message ||
                    `Server error: ${error.response.status}`
                );

            }
            else if (error.request) {

                setError(
                    "Request was sent but no response was received."
                );

            }
            else {

                setError(
                    error.message || "Login failed."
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
                                Login
                            </h3>

                            {error && (

                                <div className="alert alert-danger">
                                    {error}
                                </div>

                            )}

                            <form onSubmit={handleLogin}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        placeholder="Enter email"
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        placeholder="Enter password"
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                    disabled={loading}
                                >

                                    {loading
                                        ? "Logging in..."
                                        : "Login"
                                    }

                                </button>

                            </form>

                            <div className="text-center mt-3">

                                <span>
                                    Don't have an account?
                                </span>

                                <button
                                    type="button"
                                    className="btn btn-link"
                                    onClick={() =>
                                        navigate("/register")
                                    }
                                >
                                    Register
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default Login;