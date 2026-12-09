import { useLocation, useNavigate } from "react-router-dom";

const OrderSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const orderId = location.state?.orderId;
    const orderNumber = location.state?.orderNumber;
    const paymentMethod = location.state?.paymentMethod;

    return (
        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-md-8 col-lg-6">

                    <div className="card shadow-sm text-center">

                        <div className="card-body p-5">

                            {/* Success Icon */}
                            <div
                                className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center mx-auto mb-4"
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    fontSize: "40px"
                                }}
                            >
                                ✓
                            </div>

                            <h2 className="text-success mb-3">
                                Order Placed Successfully!
                            </h2>

                            <p className="text-muted mb-4">
                                Thank you for shopping with FamNeeds.
                                Your order has been placed successfully.
                            </p>

                            {orderNumber && (
                                <div className="alert alert-light border">
                                    <strong>Order Number</strong>
                                    <div className="fs-5 mt-1">
                                        {orderNumber}
                                    </div>
                                </div>
                            )}

                            {orderId && (
                                <p className="mb-2">
                                    <strong>Order ID:</strong> {orderId}
                                </p>
                            )}

                            {paymentMethod && (
                                <p className="mb-4">
                                    <strong>Payment Method:</strong>{" "}
                                    {paymentMethod}
                                </p>
                            )}

                            <div className="d-flex flex-column gap-2">

                                {orderId && (
                                    <button
                                        className="btn btn-success"
                                        onClick={() =>
                                            navigate(`/orders/${orderId}`)
                                        }
                                    >
                                        View Order Details
                                    </button>
                                )}

                                <button
                                    className="btn btn-outline-success"
                                    onClick={() => navigate("/orders")}
                                >
                                    My Orders
                                </button>

                                <button
                                    className="btn btn-outline-secondary"
                                    onClick={() => navigate("/")}
                                >
                                    Continue Shopping
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default OrderSuccess;