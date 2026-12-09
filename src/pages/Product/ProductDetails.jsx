import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

import productService from "../../services/productService";
import cartService from "../../services/cartService";

const ProductDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [product, setProduct] = useState(null);

    const [quantity, setQuantity] = useState(1);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [addingToCart, setAddingToCart] = useState(false);

    const [cartMessage, setCartMessage] = useState("");

    const [cartError, setCartError] = useState("");

    useEffect(() => {

        loadProduct();

    }, [id]);

const handleAddToCart = async () => {

    try {

        setAddingToCart(true);

        setCartMessage("");

        setCartError("");

        const response = await cartService.addToCart(
            product.id,
            quantity
        );

        console.log("Add to cart response:", response);

        setCartMessage(
            response.message || "Product added to cart successfully."
        );

    }
    catch (error) {

        console.error(
            "Add to cart error:",
            error
        );

        if (error.response) {

            setCartError(
                error.response.data?.message ||
                "Unable to add product to cart."
            );

        }
        else if (error.request) {

            setCartError(
                "Unable to connect to server."
            );

        }
        else {

            setCartError(
                "Unable to add product to cart."
            );

        }

    }
    finally {

        setAddingToCart(false);

    }

};
const loadProduct = async () => {

        try {

            setLoading(true);

            setError("");

            const data =
                await productService.getProductById(id);

            setProduct(data);

        }
        catch (error) {

            console.error(
                "Product details error:",
                error
            );

            setError(
                "Unable to load product details."
            );

        }
        finally {

            setLoading(false);

        }

    };


    const increaseQuantity = () => {

        if (
            product &&
            quantity < product.stockQuantity
        ) {

            setQuantity(quantity + 1);

        }

    };


    const decreaseQuantity = () => {

        if (quantity > 1) {

            setQuantity(quantity - 1);

        }

    };


    if (loading) {

        return (

            <div className="text-center mt-5">

                <div
                    className="spinner-border text-success"
                    role="status"
                >
                </div>

                <p className="mt-3">
                    Loading product...
                </p>

            </div>

        );

    }


    if (error) {

        return (

            <div className="alert alert-danger mt-4">

                {error}

            </div>

        );

    }


    if (!product) {

        return (

            <div className="alert alert-warning mt-4">

                Product not found.

            </div>

        );

    }


    const image =
        product.imageUrl ||
        "https://via.placeholder.com/500x400?text=No+Image";


    return (

        <div className="container">

            <button
                className="btn btn-outline-secondary mb-4"
                onClick={() => navigate("/products")}
            >
                ← Back to Products
            </button>


            <div className="row">

                {/* Product Image */}

                <div className="col-md-6 mb-4">

                    <div className="card shadow-sm">

                        <img
                            src={image}
                            alt={product.productName}
                            className="card-img-top"
                            style={{
                                height: "450px",
                                objectFit: "cover"
                            }}
                        />

                    </div>

                </div>


                {/* Product Information */}

                <div className="col-md-6">

                    {product.isFeatured && (

                        <span className="badge bg-warning text-dark mb-3">

                            Featured

                        </span>

                    )}


                    <h2 className="fw-bold">

                        {product.productName}

                    </h2>


                    <p className="text-muted">

                        {product.categoryName}

                    </p>


                    <hr />


                    {/* Description */}

                    <h5>
                        Description
                    </h5>

                    <p>

                        {product.description ||
                            "No description available."}

                    </p>


                    {/* Price */}

                    <div className="mb-3">

                        <span className="fs-3 fw-bold text-success">

                            ₹{product.discountPrice}

                        </span>


                        {product.discountPrice <
                            product.price && (

                            <span className="fs-5 ms-3 text-decoration-line-through text-danger">

                                ₹{product.price}

                            </span>

                        )}

                    </div>


                    {/* Stock */}

                    <p>

                        <strong>
                            Stock:
                        </strong>{" "}

                        {product.stockQuantity}

                    </p>


                    {/* Quantity */}

                    <div className="mb-4">

                        <label className="form-label fw-bold">

                            Quantity

                        </label>


                        <div
                            className="input-group"
                            style={{ maxWidth: "180px" }}
                        >

                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={decreaseQuantity}
                            >
                                -
                            </button>


                            <input
                                type="text"
                                className="form-control text-center"
                                value={quantity}
                                readOnly
                            />


                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={increaseQuantity}
                            >
                                +
                            </button>

                        </div>

                    </div>


                    {/* Actions */}

                    <div className="d-flex gap-2">

                        <button
                            type="button"
                            className="btn btn-success flex-fill"
                            onClick={handleAddToCart}
                            disabled={addingToCart || product.stockQuantity <= 0}
                        >

                            <FaShoppingCart className="me-2" />

                            {addingToCart
                                ? "Adding..."
                                : "Add to Cart"
                            }

                        </button>


                        <button
                            type="button"
                            className="btn btn-outline-danger"
                            title="Add to Wishlist"
                        >

                            <FaHeart />

                        </button>

                    </div>
                    {cartMessage && (

                        <div className="alert alert-success mt-3">

                            {cartMessage}

                        </div>

                    )}

                    {cartError && (

                        <div className="alert alert-danger mt-3">

                            {cartError}

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

};

export default ProductDetails;