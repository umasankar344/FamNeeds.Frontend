import { useEffect, useState } from "react";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import cartService from "../../services/cartService";
import { useAuth } from "../../context/AuthContext";

const Cart = () => {

    const { user } = useAuth();
    const navigate = useNavigate();

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (user?.userId) {
            loadCart();
        }
    }, [user]);

    const loadCart = async () => {

        try {
            setLoading(true);
            setError("");

            const data = await cartService.getCart(user.userId);

            setCart(data);
        }
        catch (error) {

            console.error("Get cart error:", error);

            if (error.response) {
                setError(
                    error.response.data?.message ||
                    "Unable to load cart."
                );
            }
            else if (error.request) {
                setError("Unable to connect to server.");
            }
            else {
                setError("Unable to load cart.");
            }
        }
        finally {
            setLoading(false);
        }
    };

    const handleIncrease = async (item) => {

        try {

            const newQuantity = item.quantity + 1;

            await cartService.updateCartItem(
                item.cartItemId,
                newQuantity
            );

            await loadCart();

        }
        catch (error) {

            console.error("Increase quantity error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to update quantity."
            );
        }
    };

    const handleDecrease = async (item) => {

        if (item.quantity <= 1) {
            return;
        }

        try {

            const newQuantity = item.quantity - 1;

            await cartService.updateCartItem(
                item.cartItemId,
                newQuantity
            );

            await loadCart();

        }
        catch (error) {

            console.error("Decrease quantity error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to update quantity."
            );
        }
    };

    const handleRemove = async (cartItemId) => {

        try {

            await cartService.removeCartItem(cartItemId);

            await loadCart();

        }
        catch (error) {

            console.error("Remove cart item error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to remove item."
            );
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <h4>Loading cart...</h4>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">
                    {error}
                </div>
            </div>
        );
    }

    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="container py-5 text-center">

                <h3 className="mb-3">
                    Your Cart is Empty
                </h3>

                <p className="text-muted">
                    Add some products to your cart.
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

    return (
        <div className="container py-4">

            <h2 className="mb-4">
                My Cart
            </h2>

            <div className="row">

                {/* Cart Items */}
                <div className="col-lg-8">

                    {cart.items.map((item) => {

                        const price =
                            item.discountPrice > 0
                                ? item.discountPrice
                                : item.price;

                        return (
                            <div
                                className="card shadow-sm mb-3"
                                key={item.cartItemId}
                            >

                                <div className="card-body">

                                    <div className="row align-items-center">

                                        {/* Image */}
                                        <div className="col-md-2 text-center">

                                            {item.imageUrl ? (
                                                <img
                                                    src={item.imageUrl}
                                                    alt={item.productName}
                                                    className="img-fluid"
                                                    style={{
                                                        maxHeight: "100px",
                                                        objectFit: "contain"
                                                    }}
                                                />
                                            ) : (
                                                <div
                                                    className="bg-light d-flex align-items-center justify-content-center"
                                                    style={{
                                                        height: "100px"
                                                    }}
                                                >
                                                    No Image
                                                </div>
                                            )}

                                        </div>

                                        {/* Product */}
                                        <div className="col-md-3">

                                            <h5 className="mb-1">
                                                {item.productName}
                                            </h5>

                                            <div>
                                                ₹{price}
                                            </div>

                                            {item.discountPrice > 0 &&
                                                item.discountPrice <
                                                item.price && (
                                                    <small className="text-muted text-decoration-line-through">
                                                        ₹{item.price}
                                                    </small>
                                                )}

                                        </div>

                                        {/* Quantity */}
                                        <div className="col-md-3">

                                            <div className="d-flex align-items-center">

                                                <button
                                                    className="btn btn-outline-secondary btn-sm"
                                                    onClick={() =>
                                                        handleDecrease(item)
                                                    }
                                                    disabled={
                                                        item.quantity <= 1
                                                    }
                                                >
                                                    <FaMinus />
                                                </button>

                                                <span className="mx-3 fw-bold">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    className="btn btn-outline-secondary btn-sm"
                                                    onClick={() =>
                                                        handleIncrease(item)
                                                    }
                                                >
                                                    <FaPlus />
                                                </button>

                                            </div>

                                        </div>

                                        {/* Total */}
                                        <div className="col-md-2">

                                            <strong>
                                                ₹{item.total}
                                            </strong>

                                        </div>

                                        {/* Delete */}
                                        <div className="col-md-2 text-end">

                                            <button
                                                className="btn btn-outline-danger btn-sm"
                                                onClick={() =>
                                                    handleRemove(
                                                        item.cartItemId
                                                    )
                                                }
                                            >
                                                <FaTrash />
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>
                        );
                    })}

                </div>

                {/* Summary */}
                <div className="col-lg-4">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h4 className="mb-4">
                                Cart Summary
                            </h4>

                            <div className="d-flex justify-content-between mb-3">
                                <span>Total Items</span>
                                <strong>
                                    {cart.totalItems}
                                </strong>
                            </div>

                            <div className="d-flex justify-content-between mb-3">
                                <span>Subtotal</span>
                                <strong>
                                    ₹{cart.subTotal}
                                </strong>
                            </div>

                            <hr />

                            <div className="d-flex justify-content-between mb-4">

                                <h5>Total</h5>

                                <h5>
                                    ₹{cart.subTotal}
                                </h5>

                            </div>

                            <button
                                className="btn btn-success w-100"
                                onClick={() =>
                                    navigate("/checkout")
                                }
                            >
                                Proceed to Checkout
                            </button>

                            <button
                                className="btn btn-outline-secondary w-100 mt-2"
                                onClick={() =>
                                    navigate("/products")
                                }
                            >
                                Continue Shopping
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Cart;