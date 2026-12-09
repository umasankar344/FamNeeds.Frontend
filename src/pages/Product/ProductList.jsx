import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import productService from "../../services/productService";

const ProductList = () => {

    const [products, setProducts] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        loadProducts();

    }, []);

    const loadProducts = async () => {

        try {

            setLoading(true);

            setError("");

            const data =
                await productService.getAllProducts();

            setProducts(data || []);

        }
        catch (error) {

            console.error(
                "Product loading error:",
                error
            );

            setError(
                "Unable to load products."
            );

        }
        finally {

            setLoading(false);

        }

    };

    const filteredProducts = products.filter(product => {

        const productName =
            product.productName?.toLowerCase() || "";

        const categoryName =
            product.categoryName?.toLowerCase() || "";

        const searchText =
            search.toLowerCase();

        return (
            productName.includes(searchText) ||
            categoryName.includes(searchText)
        );

    });

    if (loading) {

        return (

            <div className="text-center mt-5">

                <div
                    className="spinner-border text-success"
                    role="status"
                >
                </div>

                <p className="mt-3">
                    Loading products...
                </p>

            </div>

        );

    }

    return (

        <div>

            {/* Header */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2>
                        Products
                    </h2>

                    <p className="text-muted mb-0">
                        Browse our fresh groceries and daily essentials.
                    </p>

                </div>

            </div>


            {/* Search */}

            <div className="row mb-4">

                <div className="col-md-6">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search product or category..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

            </div>


            {/* Error */}

            {error && (

                <div className="alert alert-danger">

                    {error}

                </div>

            )}


            {/* Product Count */}

            <div className="mb-3">

                <span className="text-muted">

                    {filteredProducts.length} product(s) found

                </span>

            </div>


            {/* Products */}

            <div className="row">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map(product => (

                        <div
                            className="col-lg-3 col-md-4 col-sm-6 mb-4"
                            key={product.id}
                        >

                            <div className="card shadow-sm h-100">

                                {/* Image */}

                                <img
                                    src={
                                        product.imageUrl ||
                                        "https://via.placeholder.com/300x220?text=No+Image"
                                    }
                                    alt={product.productName}
                                    className="card-img-top"
                                    style={{
                                        height: "220px",
                                        objectFit: "cover"
                                    }}
                                />


                                <div className="card-body d-flex flex-column">

                                    {/* Featured */}

                                    {product.isFeatured && (

                                        <span className="badge bg-warning text-dark align-self-start mb-2">

                                            Featured

                                        </span>

                                    )}


                                    {/* Product Name */}

                                    <h5 className="card-title">

                                        {product.productName}

                                    </h5>


                                    {/* Category */}

                                    <p className="text-muted mb-2">

                                        {product.categoryName}

                                    </p>


                                    {/* Price */}

                                    <div className="mb-2">

                                        <span className="fw-bold text-success fs-5">

                                            ₹{product.discountPrice}

                                        </span>

                                        {product.discountPrice <
                                            product.price && (

                                            <span className="ms-2 text-decoration-line-through text-danger">

                                                ₹{product.price}

                                            </span>

                                        )}

                                    </div>


                                    {/* Stock */}

                                    <small className="text-muted mb-3">

                                        Stock: {product.stockQuantity}

                                    </small>


                                    {/* View Details */}

                                    <Link
                                        to={`/product/${product.id}`}
                                        className="btn btn-outline-success mt-auto"
                                    >

                                        View Details

                                    </Link>

                                </div>

                            </div>

                        </div>

                    ))

                ) : (

                    <div className="col-12">

                        <div className="alert alert-info text-center">

                            No products found.

                        </div>

                    </div>

                )}

            </div>

        </div>

    );

};

export default ProductList;