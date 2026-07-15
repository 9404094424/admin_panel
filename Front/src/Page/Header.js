import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Header() {

    const navigate = useNavigate();
    const location = useLocation();

    const [userToken, setUserToken] = useState(
        localStorage.getItem("token")
    );

    const [adminToken, setAdminToken] = useState(
        localStorage.getItem("adminToken")
    );

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user"))
    );

    const [admin, setAdmin] = useState(
        JSON.parse(localStorage.getItem("adminData"))
    );

    // Update header after login/logout
    useEffect(() => {
        const updateAuth = () => {
            setUserToken(
                localStorage.getItem("token")
            );
            setAdminToken(
                localStorage.getItem("adminToken")
            );
            setUser(
                JSON.parse(localStorage.getItem("user"))
            );
            setAdmin(
                JSON.parse(localStorage.getItem("adminData"))
            );
        };
        window.addEventListener(
            "authChange",
            updateAuth
        );
        return () => {
            window.removeEventListener(
                "authChange",
                updateAuth
            );
        };
    }, []);

    const handleUserLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.dispatchEvent(
            new Event("authChange")
        );
        navigate("/login");
    };

    const handleAdminLogout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminData");
        window.dispatchEvent(
            new Event("authChange")
        );
        navigate("/admin");
    };

    const isAdminPage =
        location.pathname === "/admin" ||
        location.pathname.startsWith("/dashboard");
    const isUserPage =
        location.pathname === "/login" ||
        location.pathname === "/register" ||
        location.pathname.startsWith("/home");

    return (
       
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark d-none d-lg-block">
            <div className="container">
                <Link
                    className="navbar-brand"
                    to="/"
                >
                    Login_authentication
                </Link>

                {/* Mobile hamburger is no longer technically required as navbar is hidden, but kept for functional layout preservation */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse justify-content-end" id="navbarContent">
                    <ul className="nav nav-pills flex-column flex-lg-row mt-3 mt-lg-0">
                        {/* ADMIN HEADER */}
                        {
                            isAdminPage &&
                            adminToken &&
                            admin &&
                            <>
                                <li className="nav-item me-0 me-lg-2 mb-2 mb-lg-0">
                                    <Link
                                        className="btn btn-warning w-100"
                                        to="/dashboard"
                                    >
                                        Admin Dashboard
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className="btn btn-danger w-100"
                                        onClick={handleAdminLogout}
                                    >
                                        Admin Logout
                                    </button>
                                </li>
                            </>
                        }
                        {/* USER HEADER */}
                        {
                            isUserPage &&
                            userToken &&
                            user &&
                            <>
                                <li className="nav-item me-0 me-lg-2 mb-2 mb-lg-0">
                                    <Link
                                        className="btn btn-success w-100"
                                        to="/home"
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className="btn btn-danger w-100"
                                        onClick={handleUserLogout}
                                    >
                                        User Logout
                                    </button>
                                </li>
                            </>
                        }
                        {/* ADMIN LOGIN BUTTON ON USER SIDE */}
                        {
                            !adminToken &&
                            isUserPage &&
                            !userToken &&
                            <li className="nav-item me-2">
                                <Link
                                    className="btn btn-warning w-100 "
                                    to="/admin"
                                >
                                    Admin Login
                                </Link>
                            </li>
                        }
                        {/* USER LOGIN REGISTER */}
                        {
                            !userToken &&
                            !adminToken &&
                            isUserPage &&
                            <>
                                <li className="nav-item me-0 me-lg-2 mb-2 mb-lg-0">
                                    <Link
                                        className="btn btn-primary w-100"
                                        to="/login"
                                    >
                                        Login
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link
                                        className="btn btn-primary w-100"
                                        to="/register"
                                    >
                                        Register
                                    </Link>
                                </li>
                            </>
                        }
                    </ul>
                </div>
            </div>
        </nav>
    );
}