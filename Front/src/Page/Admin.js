import React, { useEffect, useState } from "react";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';


const styles = {
    wrapper: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "calc(100vh - 140px)",
        padding: "2rem",
        boxSizing: "border-box",
        width: "100%"
    },
    card: {
        background: "#ffffff",
        padding: "2.5rem",
        borderRadius: "12px",
        boxShadow:
            "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)",
        border: "1px solid #e2e8f0",
        width: "100%",
        maxWidth: "420px"
    },
    title: {
        fontSize: "1.6rem",
        fontWeight: "700",
        color: "#0f172a",
        textAlign: "center",
        marginBottom: "0.25rem"
    },
    subtitle: {
        fontSize: "0.875rem",
        color: "#64748b",
        textAlign: "center",
        marginBottom: "2rem"
    },
    label: {
        display: "block",
        fontSize: "0.85rem",
        fontWeight: "600",
        color: "#475569",
        marginBottom: "0.5rem"
    },
    inputCustom: {
        backgroundColor: "#f8fafc",
        border: "1px solid #cbd5e1",
        padding: "0.75rem 1rem",
        borderRadius: "6px"
    },
    btnSubmit: {
        padding: "0.85rem",
        backgroundColor: "#1e293b",
        color: "#ffffff",
        border: "none",
        borderRadius: "6px",
        fontSize: "0.95rem",
        fontWeight: "600",
        cursor: "pointer",
        marginTop: "0.5rem"
    }
};
function AdminLogin() {
    const navigate = useNavigate();
    const [loggedAdmin, setLoggedAdmin] = useState(null);
    // Check if admin already logged in
    useEffect(() => {
        const token = localStorage.getItem("adminToken");
        const admin = JSON.parse(localStorage.getItem("adminData"));
        if (token && admin) {
            setLoggedAdmin(admin);
        }
    }, []);
    const initialValues = {
        email: "",
        password: ""
    };
    const validationSchema = Yup.object({

        email: Yup.string()
            .email("Invalid email")
            .required("Email required"),

        password: Yup.string()
            .required("Password required")

    });
    const handleSubmit = async (values, { resetForm }) => {
        try {
            const response = await axios.post(
                process.env.REACT_APP_API_PATH + "/api/auth/admin/login",
                values
            );
            const { token, admin } = response.data;
            // Store admin separately
            localStorage.setItem(
                "adminToken",
                token
            );
            localStorage.setItem(
                "adminData",
                JSON.stringify(admin)
            );
            // alert(response.data.message);
            Swal.fire({
                icon: "success",
                title: response.data.message,
                // text: response.data.message,
                confirmButtonColor: "#198754",
            });
            resetForm();
            if (
                admin.role === "superadmin" ||
                admin.role === "admin"
            ) {
                navigate("/dashboard");
            }
        } catch (error) {
            // alert(
            //     error.response?.data?.message ||
            //     "Admin Login Failed"
            // );
            Swal.fire({
                icon: "error",
                title: "Admin Login Failed",
                text:
                    error.response?.data?.message ||
                    "Admin Login Failed",
                confirmButtonColor: "#d33",
            });
        }
    };
    // If admin already logged in
    if (loggedAdmin) {
        return (
            <div style={styles.wrapper}>
                <div style={styles.card}>
                    <h3 style={styles.title}>
                        Already Logged In
                    </h3>
                    <p style={styles.subtitle}>
                        Welcome back,{" "}
                        <strong>
                            {loggedAdmin.name || "Admin"}
                        </strong>
                    </p>
                    <button
                        style={styles.btnSubmit}
                        className="w-100"

                        onClick={() => navigate("/dashboard")}
                    >
                        Go To Dashboard
                    </button>
                </div>
            </div>
        );
    }
    return (
        <div style={styles.wrapper}>
            <div style={styles.card}>
                <h3 style={styles.title}>
                    Admin Login
                </h3>
                <p style={styles.subtitle}>
                    Sign in to manage your control panel
                </p>
                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    <Form>
                        <div className="mb-3 text-start">
                            <label style={styles.label}>
                                Email Address
                            </label>
                            <Field
                                type="email"
                                name="email"
                                className="form-control"
                                style={styles.inputCustom}
                                placeholder="Enter Admin Email"
                            />
                            <ErrorMessage
                                name="email"
                                component="div"
                                className="text-danger small mt-1"
                            />
                        </div>
                        <div className="mb-3 text-start">
                            <label style={styles.label}>
                                Password
                            </label>
                            <Field
                                type="password"
                                name="password"
                                className="form-control"
                                style={styles.inputCustom}
                                placeholder="Enter Password"
                            />
                            <ErrorMessage
                                name="password"
                                component="div"
                                className="text-danger small mt-1"
                            />
                        </div>
                        <button
                            style={styles.btnSubmit}
                            className="w-100"
                            type="submit"
                        >
                            Sign In
                        </button>
                        <p className="text-center mt-4 mb-0">
                            <a
                                href="/login"
                                className="text-primary fw-medium small"
                            >
                                Switch to User Login
                            </a>
                        </p>
                    </Form>
                </Formik>
            </div>
        </div>
    );
}
export default AdminLogin;