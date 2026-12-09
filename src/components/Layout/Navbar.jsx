import { Link, useNavigate } from "react-router-dom";

import {
    FaShoppingCart,
    FaHeart,
    FaUserCircle
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";

const Navbar = () => {

    //const { user, logout } = useAuth();
    const {
    user,
    logout,
    cartCount
} = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-success">

            <div className="container">

                <Link
                    className="navbar-brand fw-bold"
                    to="/"
                >
                    FamNeeds
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >

                    <span className="navbar-toggler-icon"></span>

                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarNav"
                >

                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">

                            <Link
                                className="nav-link"
                                to="/"
                            >
                                Home
                            </Link>

                        </li>

                        <li className="nav-item">

                            <Link
                                className="nav-link"
                                to="/products"
                            >
                                Products
                            </Link>

                        </li>

                        <li className="nav-item">

                            <Link
                                className="nav-link"
                                to="/wishlist"
                            >

                                <FaHeart />

                            </Link>

                        </li>

                        <li className="nav-item">

                            <Link
                                className="nav-link"
                                to="/cart"
                            >

                                <FaShoppingCart />
                                
                                {cartCount > 0 && (
                                        <span
                                            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                            style={{
                                                fontSize: "10px"
                                            }}
                                        >
                                            {cartCount}
                                        </span>
                                    )}
                            </Link>

                        </li>

                        <li className="nav-item dropdown">

                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                            >

                                <FaUserCircle />

                                {" "}

                                {user?.fullName}

                            </a>

                            <ul className="dropdown-menu dropdown-menu-end">

                                <li>

                                    <Link
                                        className="dropdown-item"
                                        to="/profile"
                                    >
                                        Profile
                                    </Link>

                                </li>

                                <li>

                                    <Link
                                        className="dropdown-item"
                                        to="/orders"
                                    >
                                        Orders
                                    </Link>

                                </li>

                                <li>

                                    <Link
                                        className="dropdown-item"
                                        to="/address"
                                    >
                                        Address
                                    </Link>

                                </li>

                                <li>

                                    <hr className="dropdown-divider" />

                                </li>

                                <li>

                                    <button
                                        className="dropdown-item text-danger"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>

                                </li>

                            </ul>

                        </li>

                    </ul>

                </div>

            </div>

        </nav>

    );

};

export default Navbar;