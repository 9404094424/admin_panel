import React, { useState, useEffect } from "react";
import {
  HouseDoor,
  People,
  BoxSeam,
  Cart3,
  BarChart,
  Gear,
  BoxArrowRight,
} from "react-bootstrap-icons";
import { Link, useNavigate, useLocation } from "react-router-dom";

// Premium Corporate Cyber-Dark Theme
const theme = {
  bg: "#0f172a",
  cardBg: "#1e293b",
  border: "#334155",
  textMain: "#f8fafc",
  textMuted: "#94a3b8",
  accent: "#3b82f6",
  activeBg: "rgba(59, 130, 246, 0.12)",
  dangerBg: "rgba(239, 68, 68, 0.1)",
  dangerText: "#f87171"
};

function Sidebar({ onItemClick }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Track responsiveness dynamically to update structural styles
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ADMIN ONLY LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    navigate("/admin");
  };

  const checkActive = (path) => {
    return location.pathname === path;
  };

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", Icon: HouseDoor },
    { path: "/dashboard/users", label: "Users", Icon: People },
    { path: "/dashboard/products", label: "Products", Icon: BoxSeam },
    { path: "/dashboard/orders", label: "Orders", Icon: Cart3 },
    { path: "/dashboard/reports", label: "Reports", Icon: BarChart },
    { path: "/dashboard/settings", label: "Settings", Icon: Gear }
  ];

  const styles = {
    sidebarWrapper: {
      width: "100%",
      height: isMobile ? "100%" : "100vh",
      backgroundColor: theme.bg,
      borderRight: isMobile ? "none" : `1px solid ${theme.border}`,
      padding: isMobile ? "1.5rem 1.25rem" : "2rem 1.25rem 1.5rem 1.25rem",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      fontFamily: "system-ui, -apple-system, sans-serif",
      position: isMobile ? "static" : "sticky",
      top: 0
    },

    // Logo hidden on mobile because the MobileHeader in Admindashboard handles it
    logoSection: {
      display: isMobile ? "none" : "flex",
      alignItems: "center",
      textDecoration: "none",
      color: theme.textMain,
      marginBottom: "2rem",
      paddingLeft: "0.5rem"
    },

    logoText: {
      fontSize: "1.3rem",
      fontWeight: "800",
      letterSpacing: "-0.03em"
    },

    logoAccent: {
      color: theme.accent,
      textShadow: "0 0 12px rgba(59,130,246,0.4)"
    },

    // Divider hidden on mobile alongside the logo
    divider: {
      display: isMobile ? "none" : "block",
      border: "none",
      borderTop: `1px solid ${theme.border}`,
      margin: "0 0 1.5rem 0"
    },

    navGrid: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "0.4rem",
      flexGrow: 1
    },

    navLink: (isActive) => ({
      display: "flex",
      alignItems: "center",
      gap: "0.85rem",
      padding: "0.8rem 1rem",
      borderRadius: "10px",
      fontSize: "0.9rem",
      fontWeight: isActive ? "600" : "500",
      color: isActive ? theme.textMain : theme.textMuted,
      backgroundColor: isActive ? theme.activeBg : "transparent",
      borderLeft: isActive ? `3px solid ${theme.accent}` : "3px solid transparent",
      textDecoration: "none"
    }),

    icon: (isActive) => ({
      fontSize: "1.15rem",
      color: isActive ? theme.accent : theme.textMuted
    }),

    profileCard: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
      padding: "1rem",
      backgroundColor: theme.cardBg,
      borderRadius: "12px",
      border: `1px solid ${theme.border}`,
      marginTop: "auto"
    },

    avatar: {
      width: "38px",
      height: "38px",
      borderRadius: "50%",
      objectFit: "cover",
      border: `2px solid ${theme.accent}`
    },

    profileMeta: {
      display: "flex",
      flexDirection: "column"
    },

    profileName: {
      fontSize: "0.875rem",
      fontWeight: "600",
      color: theme.textMain
    },

    profileRole: {
      fontSize: "0.75rem",
      color: theme.textMuted
    },

    logoutBtn: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "0.5rem",
      width: "100%",
      padding: "0.7rem",
      marginTop: "0.75rem",
      backgroundColor: "transparent",
      border: `1px solid ${theme.border}`,
      borderRadius: "10px",
      fontSize: "0.85rem",
      fontWeight: "600",
      color: theme.textMuted,
      cursor: "pointer"
    }
  };

  return (
    <div style={styles.sidebarWrapper}>
      <Link to="/dashboard" style={styles.logoSection}>
        <span style={styles.logoText}>
          Admin<span style={styles.logoAccent}>Panel</span>
        </span>
      </Link>
      
      <hr style={styles.divider} />
      
      <ul style={styles.navGrid}>
        {menuItems.map(({ path, label, Icon }) => {
          const active = checkActive(path);
          return (
            <li key={path}>
              <Link
                to={path}
                style={styles.navLink(active)}
                onClick={onItemClick}
              >
                <Icon style={styles.icon(active)} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div style={styles.profileCard}>
        <img
          src="https://i.pravatar.cc/40"
          alt="admin"
          style={styles.avatar}
        />
        <div style={styles.profileMeta}>
          <span style={styles.profileName}>Admin Operator</span>
          <span style={styles.profileRole}>Super Administrator</span>
        </div>
      </div>

      <button style={styles.logoutBtn} onClick={handleLogout}>
        <BoxArrowRight />
        Terminate Session
      </button>
    </div>
  );
}

export default Sidebar;