import React, { useState, useEffect } from "react";
import Sidebar from "../component/Sidebar";
import { Outlet } from "react-router-dom";

export default function Admindashboard() {
    // State to keep track of mobile responsiveness (matching Sidebar breakpoint)
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Dynamic window resizing listener to sync states
    useEffect(() => {
        const handleResize = () => {
            const mobileCheck = window.innerWidth <= 768;
            setIsMobile(mobileCheck);
            if (!mobileCheck) setIsSidebarOpen(false);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Cleaned-up layout styles that play perfectly with the Sidebar component
    const styles = {
        dashboardLayout: {
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            width: "100%",
            minHeight: "calc(100vh - 70px)",
            backgroundColor: "#f8fafc",
            boxSizing: "border-box",
            position: "relative"
        },
        // Top navbar - only shown on mobile to toggle the sidebar
        mobileHeader: {
            display: isMobile ? "flex" : "none",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.85rem 1.5rem",
            backgroundColor: "#0f172a", // Matches the Sidebar premium dark theme
            color: "#f8fafc",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            position: "sticky",
            top: 0,
            zIndex: 1001
        },
        mobileToggleButton: {
            background: "transparent",
            border: "1px solid #334155",
            color: "#f8fafc",
            padding: "0.4rem 0.8rem",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "0.85rem"
        },
        mobileLogoText: {
            fontSize: "1.15rem",
            fontWeight: "800",
            letterSpacing: "-0.03em"
        },
        logoAccent: {
            color: "#3b82f6"
        },
        // Sidebar wrapper - acts as a layout block on desktop, and overlay on mobile
        dashboardSidebar: {
            width: "260px", // Exact matching width of your Sidebar component
            minWidth: "260px",
            display: isMobile ? (isSidebarOpen ? "block" : "none") : "block",
            position: isMobile ? "fixed" : "sticky",
            top: isMobile ? "55px" : "0",
            left: "0",
            height: isMobile ? "calc(100vh - 55px)" : "100vh",
            zIndex: 1000,
            backgroundColor: "#0f172a", // Unifies layout to remove flash colors
            boxShadow: isMobile ? "10px 0px 25px rgba(0,0,0,0.3)" : "none"
        },
        // Dim backdrop layer to close sidebar easily on mobile touch
        overlay: {
            display: isMobile && isSidebarOpen ? "block" : "none",
            position: "fixed",
            top: "55px",
            left: "0",
            width: "100vw",
            height: "calc(100vh - 55px)",
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            backdropFilter: "blur(4px)",
            zIndex: 999
        },
        dashboardMain: {
            flex: 1,
            padding: isMobile ? "1rem" : "2.5rem",
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            boxSizing: "border-box"
        },
        dashboardContent: {
            background: "#ffffff",
            padding: isMobile ? "1.25rem" : "2rem",
            borderRadius: "12px",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
            border: "1px solid #e2e8f0",
            minHeight: "70vh",
            width: "100%",
            boxSizing: "border-box"
        }
    };

    return (
        <div style={styles.dashboardLayout}>
            {/* Top Bar for Mobile Screens */}
            <header style={styles.mobileHeader}>
                <span style={styles.mobileLogoText}>
                    Admin<span style={styles.logoAccent}>Panel</span>
                </span>
                <button 
                    style={styles.mobileToggleButton} 
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                >
                    {isSidebarOpen ? "✕ Close" : "☰ Menu"}
                </button>
            </header>

            {/* Clickable Dim Overlay background for mobile viewports */}
            <div style={styles.overlay} onClick={() => setIsSidebarOpen(false)} />

            {/* Sidebar Container */}
            <aside style={styles.dashboardSidebar}>
                {/* Instantly collapses the sidebar drawer once a navigation link is clicked */}
                <Sidebar onItemClick={() => isSidebarOpen && setIsSidebarOpen(false)} />
            </aside>

            {/* Main Content Area */}
            <main style={styles.dashboardMain}>
                <div style={styles.dashboardContent}>
                    {/* Nested views (Users, Products, Orders) render here */}
                    <Outlet />
                </div>
            </main>
        </div>
    );
}