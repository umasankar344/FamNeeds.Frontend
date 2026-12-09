import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import orderService from "../../services/orderService";

const OrderDetails = () => {

    const { orderId } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cancelling, setCancelling] = useState(false);

    useEffect(() => {
        loadOrder();
    }, [orderId]);

    const loadOrder = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await orderService.getOrder(
                orderId
            );

            console.log("Order Details:", data);

            setOrder(data);

        }
        catch (error) {

            console.error(
                "Error loading order:",
                error
            );

            if (error.response) {

                setError(
                    typeof error.response.data === "string"
                        ? error.response.data
                        : error.response.data?.message ||
                          "Unable to load order."
                );

            }
            else {

                setError(
                    "Unable to load order."
                );

            }

        }
        finally {

            setLoading(false);

        }
    };

    const handleCancelOrder = async () => {

        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) {
            return;
        }

        try {

            setCancelling(true);
            setError("");

            await orderService.cancelOrder(
                order.orderId
            );

            alert(
                "Order cancelled successfully."
            );

            await loadOrder();

        }
        catch (error) {

            console.error(
                "Cancel order error:",
                error
            );

            if (error.response) {

                setError(
                    typeof error.response.data === "string"
                        ? error.response.data
                        : error.response.data?.message ||
                          "Unable to cancel order."
                );

            }
            else {

                setError(
                    "Unable to cancel order."
                );

            }

        }
        finally {

            setCancelling(false);

        }
    };

    const formatDate = (date) => {

        if (!date) return "";

        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "long",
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
                <h4>
                    Loading order...
                </h4>
            </div>
        );
    }

    if (error && !order) {

        return (
            <div className="container py-5">

                <div className="alert alert-danger">
                    {error}
                </div>

                <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/orders")}
                >
                    Back to Orders
                </button>

                <button
                    className="btn btn-outline-success"
                    onClick={() => navigate(`/payments/${order.orderId}`)}
                >
                    Payment Details
                </button>
                
            </div>
        );
    }

    if (!order) {
        return null;
    }

    return (
        <div className="container py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="mb-1">
                        Order Details
                    </h2>

                    <small className="text-muted">
                        {order.orderNumber}
                    </small>

                </div>

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/orders")}
                >
                    Back to Orders
                </button>

            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Order Information */}

            <div className="card shadow-sm mb-4">

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-4 mb-3 mb-md-0">

                            <small className="text-muted">
                                Order Number
                            </small>

                            <div className="fw-bold">
                                {order.orderNumber}
                            </div>

                        </div>

                        <div className="col-md-4 mb-3 mb-md-0">

                            <small className="text-muted">
                                Order Date
                            </small>

                            <div className="fw-bold">
                                {formatDate(order.orderDate)}
                            </div>

                        </div>

                        <div className="col-md-4">

                            <small className="text-muted">
                                Status
                            </small>

                            <div className="mt-1">

                                <span
                                    className={`badge ${getStatusClass(
                                        order.orderStatus
                                    )}`}
                                >
                                    {order.orderStatus}
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* Order Items */}

            <div className="card shadow-sm mb-4">

                <div className="card-header bg-white">

                    <h5 className="mb-0">
                        Order Items
                    </h5>

                </div>

                <div className="card-body">

                    {order.items?.map((item) => (

                        <div
                            key={item.productId}
                            className="row align-items-center border-bottom py-3"
                        >

                            <div className="col-3 col-md-2">

                                {item.productImage ? (

                                    <img
                                        src={item.productImage}
                                        alt={item.productName}
                                        className="img-fluid rounded"
                                        style={{
                                            maxHeight: "80px",
                                            objectFit: "contain"
                                        }}
                                    />

                                ) : (

                                    <div
                                        className="bg-light rounded d-flex align-items-center justify-content-center"
                                        style={{
                                            height: "70px"
                                        }}
                                    >
                                        <small className="text-muted">
                                            No Image
                                        </small>
                                    </div>

                                )}

                            </div>

                            <div className="col-5 col-md-5">

                                <h6 className="mb-1">
                                    {item.productName}
                                </h6>

                                <small className="text-muted">
                                    ₹{item.price} × {item.quantity}
                                </small>

                            </div>

                            <div className="col-4 col-md-5 text-end">

                                <strong>
                                    ₹{item.total}
                                </strong>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

            {/* Order Summary */}

            <div className="row justify-content-end">

                <div className="col-md-6 col-lg-5">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5 className="mb-3">
                                Order Summary
                            </h5>

                            <div className="d-flex justify-content-between mb-2">

                                <span>
                                    Subtotal
                                </span>

                                <span>
                                    ₹{order.items?.reduce(
                                        (sum, item) =>
                                            sum + item.total,
                                        0
                                    )}
                                </span>

                            </div>

                            <div className="d-flex justify-content-between mb-2">

                                <span>
                                    Delivery
                                </span>

                                <span>
                                    {order.deliveryCharge === 0
                                        ? "FREE"
                                        : `₹${order.deliveryCharge}`}
                                </span>

                            </div>

                            <hr />

                            <div className="d-flex justify-content-between fw-bold fs-5">

                                <span>
                                    Total
                                </span>

                                <span>
                                    ₹{order.totalAmount}
                                </span>

                            </div>

                            {order.orderStatus?.toLowerCase() === "placed" && (

                                <button
                                    className="btn btn-outline-danger w-100 mt-4"
                                    onClick={handleCancelOrder}
                                    disabled={cancelling}
                                >
                                    {cancelling
                                        ? "Cancelling..."
                                        : "Cancel Order"}
                                </button>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default OrderDetails;