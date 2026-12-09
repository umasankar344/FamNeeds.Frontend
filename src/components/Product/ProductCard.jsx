import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {

    const image = product.images?.find(img => img.isPrimary)?.imageUrl
    || product.images?.[0]?.imageUrl
    || "https://via.placeholder.com/300x220?text=No+Image";

    const imageUrl = image.startsWith("http")
    ? image
    : `https://localhost:7104${image}`;

    // const image = product.imageUrl
    //     ? product.imageUrl
    //     : "https://via.placeholder.com/300x220?text=No+Image";

    return (

        <div className="card shadow-sm h-100">

            {/* Product Image */}

            {/* <img
                src={image}
                alt={product.productName}
                className="card-img-top"
                style={{
                    height: "220px",
                    objectFit: "cover"
                }}
            /> */}
            <img
                src={imageUrl}
                alt={product.productName}
                className="card-img-top"
                style={{
                    height: "220px",
                    objectFit: "contain"
                }}
                onError={(e) => {
                    e.currentTarget.src =
                        "https://via.placeholder.com/300x220?text=No+Image";
                }}
            />


            {/* Product Details */}

            <div className="card-body d-flex flex-column">

                {/* Featured */}

                {product.isFeatured && (

                    <div className="mb-2">

                        <span className="badge bg-warning text-dark">

                            Featured

                        </span>

                    </div>

                )}


                {/* Product Name */}

                <h5 className="card-title">

                    {product.productName}

                </h5>


                {/* Category */}

                <p className="text-muted small mb-2">

                    {product.categoryName}

                </p>


                {/* Price */}

                <div className="mb-2">

                    <span className="fw-bold text-success fs-5">

                        ₹{product.discountPrice}

                    </span>

                    {product.discountPrice < product.price && (

                        <span className="ms-2 text-decoration-line-through text-danger">

                            ₹{product.price}

                        </span>

                    )}

                </div>


                {/* Stock */}

                <small className="text-muted">

                    Stock: {product.stockQuantity}

                </small>


                {/* Buttons */}

                <div className="mt-auto pt-3">

                    {/* View Details */}

                    <Link
                        to={`/product/${product.id}`}
                        className="btn btn-outline-primary w-100 mb-2"
                    >

                        View Details

                    </Link>


                    <div className="d-flex">

                        {/* Wishlist */}

                        <button
                            type="button"
                            className="btn btn-outline-danger flex-fill me-2"
                            title="Add to Wishlist"
                        >

                            <FaHeart />

                        </button>


                        {/* Cart */}

                        <button
                            type="button"
                            className="btn btn-success flex-fill"
                            title="Add to Cart"
                        >

                            <FaShoppingCart />

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default ProductCard;