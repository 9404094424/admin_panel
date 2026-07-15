import React from "react";

// Professional Corporate Layout Styles (Self-Contained)
const styles = {
    footerWrapper: {
        width: "100%",
        backgroundColor: "#3a3838",
        fontFamily: "system-ui, -apple-system, sans-serif"
    },
    container: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "2rem 1.5rem"
    },
    divider: {
        border: "none",
        borderTop: "1px solid #e2e8f0",
        margin: "0 0 1.5rem 0"
    },
    textCenter: {
        textAlign: "center"
    },
    copyrightText: {
        margin: 0,
        fontSize: "0.875rem",
        fontWeight: "500",
        color: "#eaedf1",
        letterSpacing: "0.01em"
    }
};
function Footer() {
  return (
    <div style={styles.footerWrapper}>
      <footer>
        <div style={styles.container}>
          <hr style={styles.divider} />
          <div style={styles.textCenter}>
            <p style={styles.copyrightText}>
              © 2026 MyApp. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;