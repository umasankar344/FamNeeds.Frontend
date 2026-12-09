import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import paymentService from "../../services/paymentService";

const PaymentDetails = () => {

    const { orderId } = useParams();
    const navigate = useNavigate();

    const [payment, setPayment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadPayment();
    }, [orderId]);

    const loadPayment = async () => {

        try {

            setLoading(true);
            setError("");

            const data =
                await paymentService.getPaymentByOrder(orderId);

            setPayment(data);

        }
        catch (error) {

            console.error(
                "Error loading payment:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load payment details."
            );
        }
        finally {

            setLoading(false);
        }
    };

    const getStatusClass = (status) => {

        switch (status?.toLowerCase()) {

            case "paid":
                return "bg-success";

            case "pending":
                return "bg-warning text-dark";

            case "failed":
                return "bg-danger";

            case "refunded":
                return "bg-info text-dark";

            default:
                return "bg-secondary";
        }
    };

    if (loading) {

        return (
            <div className="container py-5 text-center">

                <div
                    className="spinner-border text-success"
                    role="status"
                ></div>

                <p className="mt-3">
                    Loading payment details...
                </p>

            </div>
        );
    }

    return (
        <div className="container py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="mb-0">
                    Payment Details
                </h2>

                <button
                    className="btn btn-outline-secondary"
                    onClick={() =>
                        navigate(`/orders/${orderId}`)
                    }
                >
                    Back to Order
                </button>

            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {!payment && !error && (
                <div className="alert alert-info">
                    No payment information found.
                </div>
            )}

            {payment && (

                <div className="row justify-content-center">

                    <div className="col-lg-7">

                        <div className="card shadow-sm">

                            <div className="card-header bg-success text-white">

                                <h5 className="mb-0">
                                    Payment Information
                                </h5>

                            </div>

                            <div className="card-body">

                                <div className="row mb-3">

                                    <div className="col-sm-6">
                                        <strong>Order ID</strong>
                                    </div>

                                    <div className="col-sm-6">
                                        {payment.orderId}
                                    </div>

                                </div>

                                <hr />

                                <div className="row mb-3">

                                    <div className="col-sm-6">
                                        <strong>Amount</strong>
                                    </div>

                                    <div className="col-sm-6">
                                        ₹{Number(
                                            payment.amount || 0
                                        ).toFixed(2)}
                                    </div>

                                </div>

                                <hr />

                                <div className="row mb-3">

                                    <div className="col-sm-6">
                                        <strong>Payment Method</strong>
                                    </div>

                                    <div className="col-sm-6">
                                        {payment.paymentMethod}
                                    </div>

                                </div>

                                <hr />

                                <div className="row mb-3">

                                    <div className="col-sm-6">
                                        <strong>Payment Status</strong>
                                    </div>

                                    <div className="col-sm-6">

                                        <span
                                            className={`badge ${getStatusClass(
                                                payment.paymentStatus
                                            )}`}
                                        >
                                            {payment.paymentStatus}
                                        </span>

                                    </div>

                                </div>

                                <hr />

                                <div className="row mb-3">

                                    <div className="col-sm-6">
                                        <strong>Transaction ID</strong>
                                    </div>

                                    <div className="col-sm-6">

                                        {payment.transactionId
                                            ? payment.transactionId
                                            : "Not available"}

                                    </div>

                                </div>

                                <hr />

                                <div className="row">

                                    <div className="col-sm-6">
                                        <strong>Payment Date</strong>
                                    </div>

                                    <div className="col-sm-6">

                                        {payment.paymentDate
                                            ? new Date(
                                                payment.paymentDate
                                            ).toLocaleString()
                                            : "Not available"}

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

export default PaymentDetails;