import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import orderService from "../../services/orderService";
import { useAuth } from "../../context/AuthContext";

const Orders = () => {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (user?.userId) {
            loadOrders();
        }
    }, [user]);

    const loadOrders = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await orderService.getUserOrders(
                user.userId
            );

            console.log("Orders:", data);

            setOrders(data);

        }
        catch (error) {

            console.error("Error loading orders:", error);

            if (error.response) {

                setError(
                    typeof error.response.data === "string"
                        ? error.response.data
                        : error.response.data?.message ||
                          "Unable to load orders."
                );

            }
            else if (error.request) {

                setError(
                    "Unable to connect to server."
                );

            }
            else {

                setError(
                    "Unable to load orders."
                );
            }

        }
        finally {

            setLoading(false);

        }
    };

    const formatDate = (date) => {

        if (!date) return "";

        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
    };

    const getStatusClass = (status) => {

        switch (status?.toLowerCase()) {

            case "placed":
                return "bg-primary";

            case "pending":
                return "bg-warning text-dark";

            case "confirmed":
                return "bg-info text-dark";

            case "shipped":
                return "bg-info";

            case "delivered":
                return "bg-success";

            case "cancelled":
                return "bg-danger";

            default:
                return "bg-secondary";
        }
    };

    if (loading) {

        return (
            <div className="container py-5 text-center">
                <h4>Loading orders...</h4>
            </div>
        );
    }

    return (
        <div className="container py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0">
                    My Orders
                </h2>

                <button
                    className="btn btn-outline-success"
                    onClick={() => navigate("/products")}
                >
                    Continue Shopping
                </button>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {orders.length === 0 ? (

                <div className="card shadow-sm">
                    <div className="card-body text-center py-5">

                        <h5>
                            No orders found
                        </h5>

                        <p className="text-muted">
                            You haven't placed any orders yet.
                        </p>

                        <button
                            className="btn btn-success"
                            onClick={() => navigate("/products")}
                        >
                            Start Shopping
                        </button>

                    </div>
                </div>

            ) : (

                <div className="row">

                    {orders.map((order) => (

                        <div
                            className="col-lg-6 mb-4"
                            key={order.orderId}
                        >

                            <div className="card shadow-sm h-100">

                                <div className="card-body">

                                    <div className="d-flex justify-content-between align-items-start mb-3">

                                        <div>
                                            <h5 className="mb-1">
                                                {order.orderNumber}
                                            </h5>

                                            <small className="text-muted">
                                                {formatDate(order.orderDate)}
                                            </small>
                                        </div>

                                        <span
                                            className={`badge ${getStatusClass(
                                                order.orderStatus
                                            )}`}
                                        >
                                            {order.orderStatus}
                                        </span>

                                    </div>

                                    <hr />

                                    <div className="d-flex justify-content-between mb-3">

                                        <span className="text-muted">
                                            Order Total
                                        </span>

                                        <strong>
                                            ₹{order.grandTotal}
                                        </strong>

                                    </div>

                                    <button
                                        className="btn btn-outline-success w-100"
                                        onClick={() =>
                                            navigate(
                                                `/orders/${order.orderId}`
                                            )
                                        }
                                    >
                                        View Order Details
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
};

export default Orders;