import React, { useEffect, useState } from "react";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import Swal from 'sweetalert2';


// Internal Styles Object for CSS Isolation
const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "calc(100vh - 140px)",
    padding: "2rem",
    boxSizing: "border-box",
    width: "100%",
  },
  card: {
    background: "#ffffff",
    padding: "2.5rem",
    borderRadius: "12px",
    boxShadow:
      "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)",
    border: "1px solid #e2e8f0",
    width: "100%",
    maxWidth: "420px",
  },
  title: {
    fontSize: "1.6rem",
    fontWeight: "700",
    color: "#0f172a",
    textAlign: "center",
    marginBottom: "0.25rem",
  },
  subtitle: {
    fontSize: "0.875rem",
    color: "#64748b",
    textAlign: "center",
    marginBottom: "2rem",
  },
  label: {
    display: "block",
    fontSize: "0.85rem",
    fontWeight: "600",
    color: "#475569",
    marginBottom: "0.5rem",
  },
  inputCustom: {
    backgroundColor: "#f8fafc",
    border: "1px solid #cbd5e1",
    padding: "0.75rem 1rem",
    borderRadius: "6px",
  },
  btnSubmit: {
    padding: "0.85rem",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontSize: "0.95rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
    marginTop: "0.5rem",
  },
  switchContainer: {
    textAlign: "center",
    marginTop: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
};
function Login() {
  const navigate = useNavigate();
  const [loggedUser, setLoggedUser] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    if (token && user) {
      setLoggedUser(user);
    }
  }, []);

  const initialValues = {
    email: "",
    password: "",
  };
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });
  const handleSubmit = async (values, { resetForm }) => {
    try {
      const response = await axios.post(
        process.env.REACT_APP_API_PATH+ "/api/auth/login",
        values
      );
      console.log(response)

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      // alert(response.data.message);
      Swal.fire({
        icon: "success",
        title: response.data.message,
        confirmButtonColor: "#198754",
      });

      resetForm();

      navigate("/home");

    } catch (error) {
      Swal.fire({
        icon: "error",
        text:
          error.response?.data?.message ||
          "Something went wrong",
        confirmButtonColor: "#d33",
      });

    }
  };
  // If user is already logged in
  if (loggedUser) {
    return (
      <div style={styles.wrapper}>
        <div style={styles.card}>
          <h3 style={styles.title}>Already Logged In</h3>
          <p style={styles.subtitle}>
            Welcome back, <strong>{loggedUser.name || "User"}</strong>!
          </p>
          <button
            style={styles.btnSubmit}
            className="w-100"
            onClick={() => navigate("/home")}
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }
  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h3 style={styles.title}>User Login</h3>
        <p style={styles.subtitle}>Welcome back! Please enter your details</p>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form>
            <div className="mb-3 text-start">
              <label style={styles.label}>Email Address</label>
              <Field
                type="email"
                name="email"
                className="form-control"
                style={styles.inputCustom}
                placeholder="Enter Username"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-danger small mt-1"
              />
            </div>

            <div className="mb-3 text-start">
              <label style={styles.label}>Password</label>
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
              type="submit"
              style={styles.btnSubmit}
              className="w-100"
            >
              Login
            </button>
          </Form>
        </Formik>
        <div style={styles.switchContainer}>
          <span className="text-muted small">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-decoration-none text-primary fw-medium"
            >
              Register
            </Link>
          </span>

          <Link
            to="/admin"
            className="text-danger small fw-medium mt-1"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </div>
  );
}
export default Login;