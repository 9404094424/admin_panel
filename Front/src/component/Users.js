import axios from "axios";
import React, { useEffect, useState } from "react";
import Swal from 'sweetalert2';
import "../CSS/Users.css";


// Premium Corporate Styling System
const theme = {
    bg: "#f8fafc",
    card: "#ffffff",
    border: "#e2e8f0",
    textPrimary: "#0f172a",
    textMuted: "#64748b",
    primary: "#2563eb",
    success: "#16a34a",
    successBg: "#dcfce7",
    danger: "#dc2626",
    dangerBg: "#fee2e2",
    warning: "#d97706",
    warningBg: "#fef3c7"
};
const styles = {
    wrapper: {
        backgroundColor: theme.bg,
        minHeight: "100vh",
        padding: "3rem 2rem",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        color: theme.textPrimary
    },
    container: {
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "2rem"
    },
    header: {
        borderBottom: `1px solid ${theme.border}`,
        paddingBottom: "1.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    },
    title: {
        fontSize: "1.75rem",
        fontWeight: "700",
        margin: 0,
        letterSpacing: "-0.02em"
    },
    roleBadge: {
        fontSize: "0.75rem",
        fontWeight: "700",
        textTransform: "uppercase",
        backgroundColor: "#e2e8f0",
        padding: "0.35rem 0.75rem",
        borderRadius: "20px",
        letterSpacing: "0.05em",
        color: theme.textMuted
    },
    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "1.5rem"
    },
    statCard: {
        backgroundColor: theme.card,
        border: `1px solid ${theme.border}`,
        borderRadius: "12px",
        padding: "1.5rem",
        boxShadow: "0 1px 3px rgba(0,0,0,0.02)"
    },
    statLabel: {
        fontSize: "0.85rem",
        fontWeight: "600",
        color: theme.textMuted,
        textTransform: "uppercase",
        letterSpacing: "0.05em"
    },
    statValue: {
        fontSize: "2rem",
        fontWeight: "700",
        marginTop: "0.5rem"
    },
    tableContainer: {
        backgroundColor: theme.card,
        border: `1px solid ${theme.border}`,
        borderRadius: "12px",
        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.02), 0 2px 4px -1px rgba(0,0,0,0.01)",
        overflow: "hidden"
    },
    tableHeader: {
        padding: "1.25rem 1.5rem",
        borderBottom: `1px solid ${theme.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
    },
    tableTitle: {
        fontSize: "1.1rem",
        fontWeight: "600",
        margin: 0
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "left"
    },
    th: {
        backgroundColor: "#f1f5f9",
        color: theme.textMuted,
        fontWeight: "600",
        fontSize: "0.75rem",
        textTransform: "uppercase",
        letterSpacing: "0.05em",
        padding: "0.85rem 1.5rem",
        borderBottom: `1px solid ${theme.border}`
    },
    td: {
        padding: "1rem 1.5rem",
        borderBottom: `1px solid ${theme.border}`,
        fontSize: "0.9rem",
        color: "#334155"
    },
    badge: (status) => {
        let color = theme.warning;
        let backgroundColor = theme.warningBg;
        if (status === "approved") { color = theme.success; backgroundColor = theme.successBg; }
        if (status === "rejected") { color = theme.danger; backgroundColor = theme.dangerBg; }
        return {
            fontSize: "0.75rem",
            fontWeight: "600",
            padding: "0.25rem 0.6rem",
            borderRadius: "6px",
            textTransform: "capitalize",
            color,
            backgroundColor
        };
    },
    btnSuccess: {
        backgroundColor: theme.success,
        color: theme.card,
        border: "none",
        padding: "0.45rem 0.85rem",
        borderRadius: "6px",
        fontSize: "0.825rem",
        fontWeight: "600",
        cursor: "pointer",
        marginRight: "0.5rem",
        boxShadow: "0 1px 2px rgba(22, 163, 74, 0.2)"
    },
    btnDanger: {
        backgroundColor: theme.card,
        color: theme.danger,
        border: `1px solid ${theme.border}`,
        padding: "0.45rem 0.85rem",
        borderRadius: "6px",
        fontSize: "0.825rem",
        fontWeight: "600",
        cursor: "pointer"
    }
};
export default function Users() {
    const [users, setUsers] = useState([]);
    const [admins, setAdmins] = useState([]);
    // ==============================
    // ADMIN AUTHENTICATION
    // ==============================
    const token = localStorage.getItem("adminToken");
    const adminData = JSON.parse(
        localStorage.getItem("adminData")
    );
    const role = adminData?.role;
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
    // ==============================
    // GET ALL USERS
    // ==============================
    const fetchUsers = async () => {
        try {
            const response = await axios.get(
                process.env.REACT_APP_API_PATH + "/api/auth/admin/all-users",
                config
            );
            setUsers(
                response.data.users || []
            );
        } catch (error) {
            console.log(
                error.response?.data || error.message
            );
        }
    };
    // ==============================
    // GET ALL ADMINS
    // ONLY SUPERADMIN
    // ==============================
    const fetchAdmins = async () => {
        try {
            const response = await axios.get(
                process.env.REACT_APP_API_PATH + "/api/auth/admin/all-admins",
                config
            );
            setAdmins(
                response.data.admins || []
            );
        } catch (error) {
            console.log(
                error.response?.data || error.message
            );
        }
    };
    // ==============================
    // LOAD DATA
    // ==============================
    useEffect(() => {
        if (!token) {
            return;
        }
        fetchUsers();
        if (role === "superadmin") {
            fetchAdmins();
        }
    }, [token, role]);
    // ==============================
    // USER APPROVE
    // ==============================
    const approveUser = async (id) => {
        try {
            await axios.put(
                process.env.REACT_APP_API_PATH + `/api/auth/admin/approve-user/${id}`,
                {},
                config
            );
            // alert("User Approved");
            Swal.fire({
                icon: "success",
                title: "User Approved",
                confirmButtonColor: "#198754",
            });
            fetchUsers();
        } catch (error) {
            // console.log(
            //     error.response?.data
            // );
            Swal.fire({
                icon: "error",
                text:
                    error.response?.data,
                confirmButtonColor: "#d33",
            });
        }
    };
    // ==============================
    // USER REJECT
    // ==============================
    const rejectUser = async (id) => {
        try {
            await axios.put(
                process.env.REACT_APP_API_PATH + `/api/auth/admin/reject-user/${id}`,
                {},
                config
            );
            // alert("User Rejected");
            Swal.fire({
                icon: "error",
                text:
                    "User Rejected",
                confirmButtonColor: "#d33",
            });
            fetchUsers();
        } catch (error) {
            // console.log(
            //     error.response?.data
            // );
            Swal.fire({
                icon: "error",
                text:
                    error.response?.data,
                confirmButtonColor: "#d33",
            });
        }
    };
    // ==============================
    // ADMIN APPROVE
    // ==============================
    const approveAdmin = async (id) => {
        try {
            await axios.put(
                process.env.REACT_APP_API_PATH + `/api/auth/admin/approve-admin/${id}`,
                {},
                config
            );
            // alert("Admin Approved");
            Swal.fire({
                icon: "success",
                title: "Admin Approved",
                confirmButtonColor: "#198754",
            });
            fetchAdmins();
        } catch (error) {
            // console.log(
            //     error.response?.data
            // );
            Swal.fire({
                icon: "error",
                text:
                    error.response?.data,
                confirmButtonColor: "#d33",
            });
        }
    };
    // ==============================
    // ADMIN REJECT
    // ==============================
    const rejectAdmin = async (id) => {
        try {
            await axios.put(
                process.env.REACT_APP_API_PATH + `/api/auth/admin/reject-admin/${id}`,
                {},
                config
            );
            // alert("Admin Rejected");
            Swal.fire({
                icon: "error",
                text:
                    "Admin Rejected",
                confirmButtonColor: "#d33",
            });
            fetchAdmins();
        } catch (error) {
            // console.log(
            //     error.response?.data
            // );
            Swal.fire({
                icon: "error",
                text:
                    error.response?.data,
                confirmButtonColor: "#d33",
            });
        }
    };
    const pendingUsers = users.filter(
        user => user.status === "pending"
    ).length;

    return (
        <div style={styles.wrapper}>
            <div style={styles.container}>

                {/* Dashboard Control Header */}
                <div style={styles.header}>
                    <h1 style={styles.title}>System Control Center</h1>
                    <span style={styles.roleBadge}>
                        {role === "superadmin" ? "Superadmin Privilege" : "Standard Admin"}
                    </span>
                </div>

                {/* Analytical High Level Metrics */}
                <div style={styles.statsGrid}>
                    <div style={styles.statCard}>
                        <div style={styles.statLabel}>Total Managed Accounts</div>
                        <div style={styles.statValue}>{users.length}</div>
                    </div>
                    <div style={styles.statCard}>
                        <div style={styles.statLabel}>Awaiting Verification</div>
                        <div style={{ ...styles.statValue, color: pendingUsers > 0 ? theme.warning : theme.textPrimary }}>
                            {pendingUsers}
                        </div>
                    </div>
                    {role === "superadmin" && (
                        <div style={styles.statCard}>
                            <div style={styles.statLabel}>Pending Admin Requests</div>
                            <div style={styles.statValue}>{admins.length}</div>
                        </div>
                    )}
                </div>

                {/* USERS CONSOLE TABLE */}
                <div style={styles.tableContainer}>
                    <div style={styles.tableHeader}>
                        <h3 style={styles.tableTitle}>User Registry Logs</h3>
                    </div>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Full Name</th>
                                <th style={styles.th}>Secure Email</th>
                                <th style={styles.th}>Verification Status</th>
                                <th style={styles.th}>Administrative Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length > 0 ? (
                                users.map((user) => (
                                    <tr key={user._id}>
                                        <td style={{ ...styles.td, fontWeight: "500", color: theme.textPrimary }}>{user.name}</td>
                                        <td style={styles.td}>{user.email}</td>
                                        <td style={styles.td}>
                                            <span style={styles.badge(user.status)}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td style={styles.td}>
                                            {user.status === "pending" ? (
                                                <>
                                                    <button style={styles.btnSuccess} onClick={() => approveUser(user._id)}>
                                                        Approve
                                                    </button>
                                                    <button style={styles.btnDanger} onClick={() => rejectUser(user._id)}>
                                                        Reject
                                                    </button>
                                                </>
                                            ) : (
                                                <span style={{ color: theme.textMuted, fontSize: "0.85rem" }}>Processed</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" style={{ ...styles.td, textAlign: "center", padding: "3rem", color: theme.textMuted }}>
                                        No active records discovered within the user index registry.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* ADMIN CONSOLE TABLE - RESTRICTED */}
                {role === "superadmin" && (
                    <div style={styles.tableContainer}>
                        <div style={styles.tableHeader}>
                            <h3 style={styles.tableTitle}>Administrative Level Authorization </h3>
                        </div>
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    <th style={styles.th}>Identity Name</th>
                                    <th style={styles.th}>Corporate Email</th>
                                    <th style={styles.th}>Current Rank</th>
                                    <th style={styles.th}>Action Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {admins.length > 0 ? (
                                    admins.map((admin) => (
                                        <tr key={admin._id}>
                                            <td style={{ ...styles.td, fontWeight: "500", color: theme.textPrimary }}>{admin.name}</td>
                                            <td style={styles.td}>{admin.email}</td>
                                            <td style={styles.td}>
                                                <span style={styles.badge(admin.status)}>
                                                    {admin.status}
                                                </span>
                                            </td>
                                            <td style={styles.td}>
                                                <button style={styles.btnSuccess} onClick={() => approveAdmin(admin._id)}>
                                                    Approve
                                                </button>
                                                <button style={styles.btnDanger} onClick={() => rejectAdmin(admin._id)}>
                                                    Reject
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" style={{ ...styles.td, textAlign: "center", padding: "3rem", color: theme.textMuted }}>
                                            No pending administrative elevation authorization applications.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}