import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {

    const { user, loading } = useAuth();

    if (loading) {

        return (
            <div className="container text-center mt-5">

                <div
                    className="spinner-border text-success"
                    role="status"
                >
                </div>

                <p className="mt-3">
                    Loading...
                </p>

            </div>
        );
    }

    if (!user) {

        return <Navigate to="/login" replace />;

    }

    return children;

};

export default ProtectedRoute;