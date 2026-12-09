import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import cartService from "../../services/cartService";
import addressService from "../../services/addressService";
import orderService from "../../services/orderService";
import paymentService from "../../services/paymentService";
import { useAuth } from "../../context/AuthContext";

const Checkout = () => {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [addresses, setAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [addressLoading, setAddressLoading] = useState(true);

    const [placingOrder, setPlacingOrder] = useState(false);
    const [orderError, setOrderError] = useState("");

    const [paymentMethod, setPaymentMethod] = useState("COD");


    // ==============================
    // LOAD CART AND ADDRESSES
    // ==============================

    useEffect(() => {

        if (user?.userId) {
            loadCart();
            loadAddresses();
        }

    }, [user]);


    // ==============================
    // LOAD CART
    // ==============================

    const loadCart = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await cartService.getCart(
                user.userId
            );

            console.log("Checkout Cart:", data);

            setCart(data);

        }
        catch (error) {

            console.error(
                "Checkout cart error:",
                error
            );

            if (error.response) {

                setError(
                    typeof error.response.data === "string"
                        ? error.response.data
                        : error.response.data?.message ||
                          "Unable to load checkout."
                );

            }
            else if (error.request) {

                setError(
                    "Unable to connect to server."
                );

            }
            else {

                setError(
                    "Unable to load checkout."
                );

            }

        }
        finally {

            setLoading(false);

        }
    };


    // ==============================
    // LOAD ADDRESSES
    // ==============================

    const loadAddresses = async () => {

        try {

            setAddressLoading(true);

            const data =
                await addressService.getUserAddresses(
                    user.userId
                );

            console.log("Checkout Addresses:", data);

            setAddresses(data);

            const defaultAddress = data.find(
                address => address.isDefault
            );

            if (defaultAddress) {

                setSelectedAddressId(
                    defaultAddress.id
                );

            }
            else if (data.length > 0) {

                setSelectedAddressId(
                    data[0].id
                );

            }
            else {

                setSelectedAddressId(null);

            }

        }
        catch (error) {

            console.error(
                "Error loading addresses:",
                error
            );

        }
        finally {

            setAddressLoading(false);

        }
    };


    // ==============================
    // CALCULATE DELIVERY CHARGE
    // ==============================

    const getDeliveryCharge = () => {

        if (!cart) {
            return 0;
        }

        return cart.subTotal >= 500
            ? 0
            : 40;
    };


    // ==============================
    // CALCULATE GRAND TOTAL
    // ==============================

    const getGrandTotal = () => {

        if (!cart) {
            return 0;
        }

        return cart.subTotal + getDeliveryCharge();
    };


    // ==============================
    // PLACE ORDER
    // ==============================

    const handlePlaceOrder = async () => {

        if (!selectedAddressId) {

            setOrderError(
                "Please select a delivery address."
            );

            return;
        }

        if (!paymentMethod) {

            setOrderError(
                "Please select a payment method."
            );

            return;
        }

        if (
            !cart ||
            !cart.items ||
            cart.items.length === 0
        ) {

            setOrderError(
                "Your cart is empty."
            );

            return;
        }

        try {

            setPlacingOrder(true);
            setOrderError("");

            // =====================================
            // STEP 1: CREATE ORDER
            // =====================================

            const orderData = {

                userId: Number(user.userId),

                addressId: Number(
                    selectedAddressId
                ),

                remarks: ""

            };

            console.log(
                "Place Order Request:",
                orderData
            );

            const orderResponse =
                await orderService.placeOrder(
                    orderData
                );

            console.log(
                "Order Response:",
                orderResponse
            );


            // =====================================
            // GET ORDER ID
            // =====================================

            const orderId =
                orderResponse?.orderId;


            if (!orderId) {

                throw new Error(
                    "Order ID was not returned by the server."
                );

            }


            // =====================================
            // STEP 2: PROCESS PAYMENT
            // =====================================

            const paymentData = {

                orderId: Number(orderId),

                paymentMethod: paymentMethod

            };

            console.log(
                "Payment Request:",
                paymentData
            );

            const paymentResponse =
                await paymentService.processPayment(
                    paymentData
                );

            console.log(
                "Payment Response:",
                paymentResponse
            );


            // =====================================
            // SUCCESS
            // =====================================

            alert(
                "Order placed successfully!"
            );

            // navigate(
            //     `/orders/${orderId}`
            // );
            navigate("/order-success", {
                state: {
                    orderId: orderId,
                    orderNumber: orderResponse?.orderNumber,
                    paymentMethod: paymentMethod
                }
            });
        }
        catch (error) {

            console.error(
                "Place order/payment error:",
                error
            );

            if (error.response) {

                console.error(
                    "Status:",
                    error.response.status
                );

                console.error(
                    "Response:",
                    error.response.data
                );

                setOrderError(

                    typeof error.response.data === "string"

                        ? error.response.data

                        : error.response.data?.message ||
                          error.response.data?.Message ||
                          "Unable to place order."

                );

            }
            else if (error.request) {

                setOrderError(
                    "Unable to connect to server."
                );

            }
            else {

                setOrderError(
                    error.message ||
                    "Unable to place order."
                );

            }

        }
        finally {

            setPlacingOrder(false);

        }
    };


    // ==============================
    // LOADING
    // ==============================

    if (loading) {

        return (
            <div className="container py-5 text-center">

                <h4>
                    Loading checkout...
                </h4>

            </div>
        );

    }


    // ==============================
    // ERROR
    // ==============================

    if (error) {

        return (
            <div className="container py-5">

                <div className="alert alert-danger">

                    {error}

                </div>

                <button
                    className="btn btn-success"
                    onClick={() => navigate("/cart")}
                >
                    Back to Cart
                </button>

            </div>
        );

    }


    // ==============================
    // EMPTY CART
    // ==============================

    if (
        !cart ||
        !cart.items ||
        cart.items.length === 0
    ) {

        return (
            <div className="container py-5 text-center">

                <h3>
                    Your Cart is Empty
                </h3>

                <p className="text-muted">
                    Please add products before proceeding
                    to checkout.
                </p>

                <button
                    className="btn btn-success"
                    onClick={() => navigate("/products")}
                >
                    Continue Shopping
                </button>

            </div>
        );

    }


    // ==============================
    // CHECKOUT UI
    // ==============================

    return (

        <div className="container py-4">

            <h2 className="mb-4">
                Checkout
            </h2>


            <div className="row">


                {/* ======================================
                    LEFT SIDE
                ====================================== */}

                <div className="col-lg-8">


                    {/* ==================================
                        DELIVERY ADDRESS
                    ================================== */}

                    <div className="card shadow-sm mb-4">

                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-center mb-3">

                                <h5 className="mb-0">
                                    Delivery Address
                                </h5>

                                <button
                                    type="button"
                                    className="btn btn-outline-success btn-sm"
                                    onClick={() =>
                                        navigate("/address/add")
                                    }
                                >
                                    + Add New Address
                                </button>

                            </div>


                            {addressLoading ? (

                                <p className="text-muted">
                                    Loading addresses...
                                </p>

                            ) : addresses.length === 0 ? (

                                <div className="text-center py-4">

                                    <p className="text-muted">
                                        No saved address found.
                                    </p>

                                    <button
                                        type="button"
                                        className="btn btn-success"
                                        onClick={() =>
                                            navigate("/address/add")
                                        }
                                    >
                                        Add Address
                                    </button>

                                </div>

                            ) : (

                                <div>

                                    {addresses.map(
                                        (address) => (

                                            <div
                                                key={address.id}
                                                className={`
                                                    border
                                                    rounded
                                                    p-3
                                                    mb-3
                                                    ${
                                                        selectedAddressId === address.id
                                                            ? "border-success border-2 bg-light"
                                                            : ""
                                                    }
                                                `}
                                                style={{
                                                    cursor: "pointer"
                                                }}
                                                onClick={() =>
                                                    setSelectedAddressId(
                                                        address.id
                                                    )
                                                }
                                            >

                                                <div className="form-check">

                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="deliveryAddress"
                                                        id={`address-${address.id}`}
                                                        checked={
                                                            selectedAddressId ===
                                                            address.id
                                                        }
                                                        onChange={() =>
                                                            setSelectedAddressId(
                                                                address.id
                                                            )
                                                        }
                                                    />

                                                    <label
                                                        className="form-check-label w-100"
                                                        htmlFor={`address-${address.id}`}
                                                    >

                                                        <div className="d-flex justify-content-between align-items-center">

                                                            <strong>
                                                                {
                                                                    address.addressType
                                                                }
                                                            </strong>

                                                            {address.isDefault && (

                                                                <span className="badge bg-success">

                                                                    Default

                                                                </span>

                                                            )}

                                                        </div>


                                                        <div className="mt-2">

                                                            <div className="fw-semibold">

                                                                {
                                                                    address.fullName
                                                                }

                                                            </div>


                                                            <div>

                                                                {
                                                                    address.houseNo
                                                                }
                                                                ,{" "}
                                                                {
                                                                    address.street
                                                                }

                                                            </div>


                                                            <div>

                                                                {
                                                                    address.area
                                                                }

                                                            </div>


                                                            {address.landmark && (

                                                                <div>

                                                                    Landmark:{" "}
                                                                    {
                                                                        address.landmark
                                                                    }

                                                                </div>

                                                            )}


                                                            <div>

                                                                {
                                                                    address.city
                                                                }
                                                                ,{" "}
                                                                {
                                                                    address.district
                                                                }

                                                            </div>


                                                            <div>

                                                                {
                                                                    address.state
                                                                }
                                                                {" - "}
                                                                {
                                                                    address.pincode
                                                                }

                                                            </div>


                                                            <div className="mt-1">

                                                                <strong>
                                                                    Phone:
                                                                </strong>{" "}

                                                                {
                                                                    address.phoneNumber
                                                                }

                                                            </div>


                                                            <div className="mt-3">

                                                                <button
                                                                    type="button"
                                                                    className="btn btn-sm btn-outline-primary"
                                                                    onClick={(
                                                                        e
                                                                    ) => {

                                                                        e.stopPropagation();

                                                                        navigate(
                                                                            `/address/edit/${address.id}`
                                                                        );

                                                                    }}
                                                                >
                                                                    Edit
                                                                </button>

                                                            </div>

                                                        </div>

                                                    </label>

                                                </div>

                                            </div>

                                        )
                                    )}

                                </div>

                            )}

                        </div>

                    </div>


                    {/* ==================================
                        PAYMENT METHOD
                    ================================== */}

                    <div className="card shadow-sm mb-4">

                        <div className="card-body">

                            <h5 className="mb-3">
                                Payment Method
                            </h5>


                            <div
                                className="form-check border rounded p-3"
                                style={{
                                    cursor: "pointer"
                                }}
                                onClick={() =>
                                    setPaymentMethod("COD")
                                }
                            >

                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="paymentMethod"
                                    id="cod"
                                    value="COD"
                                    checked={
                                        paymentMethod === "COD"
                                    }
                                    onChange={(e) =>
                                        setPaymentMethod(
                                            e.target.value
                                        )
                                    }
                                />


                                <label
                                    className="form-check-label ms-2"
                                    htmlFor="cod"
                                    style={{
                                        cursor: "pointer"
                                    }}
                                >

                                    <strong>
                                        Cash on Delivery
                                    </strong>

                                    <div className="text-muted small">

                                        Pay when your order
                                        is delivered.

                                    </div>

                                </label>

                            </div>

                        </div>

                    </div>


                    {/* ==================================
                        ORDER ITEMS
                    ================================== */}

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h4 className="mb-4">
                                Order Items
                            </h4>


                            {cart.items.map(
                                (item) => {

                                    const price =
                                        item.discountPrice > 0
                                            ? item.discountPrice
                                            : item.price;


                                    return (

                                        <div
                                            className="border-bottom pb-3 mb-3"
                                            key={
                                                item.cartItemId
                                            }
                                        >

                                            <div className="row align-items-center">


                                                {/* IMAGE */}

                                                <div className="col-3 col-md-2">

                                                    {item.imageUrl ? (

                                                        <img
                                                            src={
                                                                item.imageUrl
                                                            }
                                                            alt={
                                                                item.productName
                                                            }
                                                            className="img-fluid rounded"
                                                            style={{
                                                                height: "70px",
                                                                width: "70px",
                                                                objectFit: "contain"
                                                            }}
                                                        />

                                                    ) : (

                                                        <div
                                                            className="bg-light d-flex align-items-center justify-content-center rounded text-muted small"
                                                            style={{
                                                                height: "70px",
                                                                width: "70px"
                                                            }}
                                                        >
                                                            No Image
                                                        </div>

                                                    )}

                                                </div>


                                                {/* PRODUCT */}

                                                <div className="col-5 col-md-6">

                                                    <h6 className="mb-1">

                                                        {
                                                            item.productName
                                                        }

                                                    </h6>

                                                    <small className="text-muted">

                                                        ₹{price} ×{" "}
                                                        {
                                                            item.quantity
                                                        }

                                                    </small>

                                                </div>


                                                {/* TOTAL */}

                                                <div className="col-4 col-md-4 text-end">

                                                    <strong>

                                                        ₹{item.total}

                                                    </strong>

                                                </div>

                                            </div>

                                        </div>

                                    );

                                }
                            )}

                        </div>

                    </div>

                </div>


                {/* ======================================
                    RIGHT SIDE
                ====================================== */}

                <div className="col-lg-4 mt-4 mt-lg-0">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h4 className="mb-4">
                                Order Summary
                            </h4>


                            {/* TOTAL ITEMS */}

                            <div className="d-flex justify-content-between mb-3">

                                <span>
                                    Total Items
                                </span>

                                <strong>
                                    {cart.totalItems}
                                </strong>

                            </div>


                            {/* SUBTOTAL */}

                            <div className="d-flex justify-content-between mb-3">

                                <span>
                                    Subtotal
                                </span>

                                <strong>
                                    ₹{cart.subTotal}
                                </strong>

                            </div>


                            {/* ADDRESS */}

                            <div className="d-flex justify-content-between mb-3">

                                <span>
                                    Delivery Address
                                </span>

                                <strong>

                                    {selectedAddressId
                                        ? "Selected"
                                        : "Not Selected"}

                                </strong>

                            </div>


                            {/* PAYMENT */}

                            <div className="d-flex justify-content-between mb-3">

                                <span>
                                    Payment
                                </span>

                                <strong>
                                    {paymentMethod}
                                </strong>

                            </div>


                            {/* DELIVERY */}

                            <div className="d-flex justify-content-between mb-3">

                                <span>
                                    Delivery
                                </span>

                                <strong>

                                    {getDeliveryCharge() === 0
                                        ? "FREE"
                                        : `₹${getDeliveryCharge()}`}

                                </strong>

                            </div>


                            <hr />


                            {/* GRAND TOTAL */}

                            <div className="d-flex justify-content-between mb-4">

                                <h5>
                                    Total
                                </h5>

                                <h5>
                                    ₹{getGrandTotal()}
                                </h5>

                            </div>


                            {/* ERROR */}

                            {orderError && (

                                <div className="alert alert-danger">

                                    {orderError}

                                </div>

                            )}


                            {/* PLACE ORDER */}

                            <button
                                type="button"
                                className="btn btn-success btn-lg w-100"
                                disabled={
                                    !selectedAddressId ||
                                    !paymentMethod ||
                                    !cart ||
                                    !cart.items ||
                                    cart.items.length === 0 ||
                                    placingOrder
                                }
                                onClick={handlePlaceOrder}
                            >

                                {placingOrder
                                    ? "Placing Order..."
                                    : "Place Order"}

                            </button>


                            {/* BACK */}

                            <button
                                type="button"
                                className="btn btn-outline-secondary w-100 mt-2"
                                onClick={() =>
                                    navigate("/cart")
                                }
                                disabled={placingOrder}
                            >
                                Back to Cart
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default Checkout;