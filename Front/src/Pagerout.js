import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";

import App from "./Page/App";
import Home from "./Page/Home";
import Login from "./Page/Login";
import Register from "./Page/Register";

import Admindashboard from "./Page/Admindashboard";
import Mainpage from "./Page/Mainpage";

import Users from "./component/Users";
import ProtectedRoute from "./component/ProtectedRoute";


function Pagerout() {
    const token = localStorage.getItem("token");

    return (

        <>
            <Routes>

                <Route path="/" element={<App />}>

                    {/* Public Routes */}
                    {
                        !token ? (
                            <Route index element={<Home />} />
                        ) : (
                            <Route path="home" element={<Home />} />
                        )
                    }

                    <Route
                        path="login"
                        element={<h1>LOGIN TEST WORKING</h1>}
                    />

                    <Route
                        path="register"
                        element={<Register />}
                    />


                    {/* Admin Dashboard Layout */}
                    <Route
                        path="dashboard"
                        element={
                            <ProtectedRoute>
                                <Admindashboard />
                            </ProtectedRoute>
                        }
                    >

                        {/* Default Dashboard Page */}
                        <Route
                            index
                            element={<Mainpage />}
                        />


                        {/* Sidebar Pages */}
                        <Route
                            path="users"
                            element={<Users />}
                        />

                        <Route
                            path="products"
                            element={<h2>Products Page</h2>}
                        />


                        <Route
                            path="orders"
                            element={<h2>Orders Page</h2>}
                        />


                        <Route
                            path="reports"
                            element={<h2>Reports Page</h2>}
                        />


                        <Route
                            path="settings"
                            element={<h2>Settings Page</h2>}
                        />

                    </Route>


                </Route>

            </Routes>
        </>

    );
}


export default Pagerout;