import { useEffect, useState } from "react";

import categoryService from "../../services/categoryService";
import productService from "../../services/productService";

import ProductCard from "../../components/Product/ProductCard";

const Home = () => {

    const [categories, setCategories] = useState([]);

    const [products, setProducts] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        loadHomeData();

    }, []);

    const loadHomeData = async () => {

        try {

            setLoading(true);

            setError("");

            const categoryData =
                await categoryService.getAllCategories();

            const productData =
                await productService.getAllProducts();

            setCategories(categoryData || []);

            setProducts(productData || []);

        }
        catch (error) {

            console.error("Home data error:", error);

            setError(
                "Unable to load categories and products."
            );

        }
        finally {

            setLoading(false);

        }

    };

    const filteredProducts = products.filter(product =>
        product.productName
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    if (loading) {

        return (

            <div className="text-center mt-5">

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

    return (

        <div>

            {/* Hero Section */}

            <div className="bg-success text-white rounded p-5 mb-5">

                <h1 className="fw-bold">
                    Welcome to FamNeeds
                </h1>

                <p className="mb-0 fs-5">
                    Fresh Grocery & Daily Essentials
                    Delivered to Your Doorstep
                </p>

            </div>


            {/* Error */}

            {error && (

                <div className="alert alert-danger">

                    {error}

                </div>

            )}


            {/* Search */}

            <div className="row mb-5">

                <div className="col-md-6 mx-auto">

                    <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

            </div>


            {/* Categories */}

            <h3 className="mb-4">
                Categories
            </h3>

            <div className="row">

                {categories.map(category => (

                    <div
                        className="col-lg-2 col-md-3 col-sm-4 col-6 mb-4"
                        key={category.id}
                    >

                        <div className="card shadow-sm h-100">

                            <div className="card-body text-center">

                                <h5 className="card-title">

                                    {category.categoryName}

                                </h5>

                                {category.description && (

                                    <p className="text-muted small mb-0">

                                        {category.description}

                                    </p>

                                )}

                            </div>

                        </div>

                    </div>

                ))}

            </div>


            {/* Products */}

            <div className="d-flex justify-content-between align-items-center mt-4 mb-4">

                <h3 className="mb-0">
                    Products
                </h3>

                <span className="text-muted">

                    {filteredProducts.length} products

                </span>

            </div>


            <div className="row">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map(product => (

                        <div
                            className="col-lg-3 col-md-4 col-sm-6 mb-4"
                            key={product.id}
                        >

                            <ProductCard
                                product={product}
                            />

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

export default Home;