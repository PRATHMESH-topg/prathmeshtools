import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        position: "fixed",
        bottom: 0,
        width: "100%",
        textAlign: "center",
        padding: "1px 0",
        background: "linear-gradient(135deg, #1e293b, #3b82f6)",
        color: "white",
        fontSize: "14px",
        boxShadow: "0 -4px 10px rgba(0, 0, 0, 0.1)",
      }}
    >
      <p>&copy; 2025 PrathmeshTools. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
