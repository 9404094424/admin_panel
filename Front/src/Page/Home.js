import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

// Internal Styles Object for CSS Isolation
const styles = {
    wrapper: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "calc(100vh - 140px)", // Perfectly offsets your global header and footer
        padding: "2rem",
        boxSizing: "border-box",
        width: "100%"
    },
    card: {
        background: "#ffffff",
        padding: "3rem 2.5rem",
        borderRadius: "16px",
        boxShadow: "0 10px 30px -5px rgba(0, 0, 0, 0.05), 0 8px 15px -6px rgba(0, 0, 0, 0.03)",
        border: "1px solid #e2e8f0",
        width: "100%",
        maxWidth: "500px",
        textAlign: "center"
    },
    avatarCircle: {
        width: "70px",
        height: "70px",
        borderRadius: "50%",
        backgroundColor: "#eff6ff",
        color: "#2563eb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "1.75rem",
        fontWeight: "700",
        margin: "0 auto 1.5rem auto",
        border: "2px solid #dbeafe"
    },
    title: {
        fontSize: "1.75rem",
        fontWeight: "800",
        color: "#0f172a",
        marginBottom: "0.5rem",
        letterSpacing: "-0.02em"
    },
    subtitle: {
        fontSize: "0.95rem",
        color: "#64748b",
        marginBottom: "2rem"
    },
    profileBadge: {
        display: "inline-block",
        padding: "0.25rem 0.75rem",
        borderRadius: "9999px",
        fontSize: "0.8rem",
        fontWeight: "600",
        backgroundColor: "#f1f5f9",
        color: "#475569",
        marginBottom: "1.5rem"
    },
    infoBox: {
        backgroundColor: "#f8fafc",
        border: "1px solid #e2e8f0",
        borderRadius: "8px",
        padding: "1rem",
        marginBottom: "2rem",
        textAlign: "left"
    },
    infoLabel: {
        fontSize: "0.75rem",
        fontWeight: "700",
        color: "#94a3b8",
        textTransform: "uppercase",
        letterSpacing: "0.05em",
        marginBottom: "0.25rem"
    },
    infoValue: {
        fontSize: "1rem",
        fontWeight: "500",
        color: "#334155"
    },
    btnPrimary: {
        padding: "0.8rem 2rem",
        backgroundColor: "#2563eb", // Vibrant Primary Blue
        color: "#ffffff",
        border: "none",
        borderRadius: "8px",
        fontSize: "0.95rem",
        fontWeight: "600",
        cursor: "pointer",
        textDecoration: "none",
        display: "inline-block",
        transition: "background-color 0.2s ease"
    },
    btnDanger: {
        padding: "0.8rem 2rem",
        backgroundColor: "#ef4444", // Clean Danger Red
        color: "#ffffff",
        border: "none",
        borderRadius: "8px",
        fontSize: "0.95rem",
        fontWeight: "600",
        cursor: "pointer",
        transition: "background-color 0.2s ease",
        width: "100%"
    },
    spinner: {
        width: "40px",
        height: "40px",
        border: "4px solid #f3f3f3",
        borderTop: "4px solid #2563eb",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        margin: "0 auto 1rem auto"
    }
};

function Home() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    setUser(null);
                    setLoading(false);
                    return;
                }

                const response = await axios.get(
                    process.env.REACT_APP_API_PATH + "/api/auth/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setUser(response.data);
            } catch (error) {
                console.log(error.response?.data || error.message);
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        navigate("/login");
    };

    // 1. Loading State Layout
    if (loading) {
        return (
            <div style={styles.wrapper}>
                <div style={styles.card}>
                    {/* Inline injection of standard keyframe simulation style tag */}
                    <style>{`
                        @keyframes spin {
                            0% { transform: rotate(0deg); }
                            100% { transform: rotate(360deg); }
                        }
                    `}</style>
                    <div style={styles.spinner}></div>
                    <h3 style={{ color: "#475569", fontWeight: "600" }}>Loading Profile...</h3>
                </div>
            </div>
        );
    }

    // 2. Guest View Layout
    if (!user) {
        return (
            <div style={styles.wrapper}>
                <div style={styles.card}>
                    <div style={styles.avatarCircle}>👋</div>
                    <h1 style={styles.title}>Welcome, Guest</h1>
                    <p style={styles.subtitle}>Discover full features by signing into your personalized dashboard.</p>
                    <Link to="/login" style={styles.btnPrimary}>
                        Get Login
                    </Link>
                </div>
            </div>
        );
    }

    // Get first letter of user name for a stylish placeholder avatar
    const initial = user.name ? user.name.charAt(0).toUpperCase() : "U";

    // 3. Logged-in Authenticated User Layout
    return (
        <div style={styles.wrapper}>
            <div style={styles.card}>
                <div style={styles.avatarCircle}>{initial}</div>
                <span style={styles.profileBadge}>Verified Account</span>
                <h1 style={styles.title}>Welcome back, {user.name}!</h1>
                <p style={styles.subtitle}>Great to see you again today.</p>

                <div style={styles.infoBox}>
                    <div style={styles.infoLabel}>Registered Email Address</div>
                    <div style={styles.infoValue}>{user.email}</div>
                </div>

                <button onClick={handleLogout} style={styles.btnDanger}>
                    Sign Out
                </button>
            </div>
        </div>
    );
}

export default Home;