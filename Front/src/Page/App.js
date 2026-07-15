import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";

import Home from "./Home";
import Login from "./Login";
import Register from "./Register";

import Admindashboard from "./Admindashboard";
import Mainpage from "./Mainpage";

import Users from "../component/Users";
import ProtectedRoute from "../component/ProtectedRoute";
import AdminLogin from "./Admin";
import Product from "../component/Product";
import Addproduct from "../component/Addproduct";
import Updateproduct from "../component/Updateproduct";
function App() {
    return (
        <>
            <Header />
            <Routes>
                {/* Home Page */}
                <Route path="/" element={<Home />} />
                {/* Logged in home URL (optional) */}
                <Route path="/home" element={<Home />} />
                {/* Public Routes */}
                <Route
                    path="/login"
                    element={<Login />}
                />
                <Route
                    path="/register"
                    element={<Register />}
                />
                <Route
                    path="/admin"
                    element={<AdminLogin />}
                />
                {/* Admin Dashboard */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Admindashboard />
                        </ProtectedRoute>
                    }
                >
                    <Route
                        index
                        element={<Mainpage />}
                    />
                    <Route
                        path="users"
                        element={<Users />}
                    />
                    <Route
                        path="products"
                        element={<Product />}
                    />
                    <Route path="addproduct" element={<Addproduct />} />
                    <Route
                        path="updateproduct/:id"
                        element={<Updateproduct />}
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
            </Routes>
            <Footer />
        </>
    );
}
export default App;