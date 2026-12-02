import React from "react";

const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logoContainer}>
        <div style={styles.avatar}>AI</div>
        <h1 style={styles.title}>Prathmeshlawdaa</h1>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "70px",
    background: "linear-gradient(135deg, #1e293b, #3b82f6)",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
    position: "relative",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  avatar: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    background: "linear-gradient(135deg,rgb(147, 164, 197),rgb(66, 101, 161))",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: "bold",
    color: "white",
    cursor: "pointer",
    transition: "transform 0.3s ease-in-out",
  },
  title: {
    fontSize: "24px",
    color: "white",
    fontWeight: "bold",
    letterSpacing: "1px",
  },
};

// Adding hover effect using inline event
styles.avatar[":hover"] = {
  transform: "scale(1.1)",
};

export default Navbar;
