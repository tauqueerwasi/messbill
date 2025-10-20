import React from "react";
import { useNavigate } from "react-router-dom";

export default function Staff() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9f9f9",
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          width: "100%",
          maxWidth: "600px",
          padding: "40px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          textAlign: "center",
          boxShadow: "0 0 10px rgba(0,0,0,0.05)",
        }}
      >
        <h1 style={{ fontSize: "26px", marginBottom: "35px", color: "#333" }}>
          <i className="fa-solid fa-users" style={{ marginRight: "8px" }}></i> Staff Management
        </h1>

        <button
          onClick={() => navigate("/staff/add")}
          style={{
            width: "100%",
            padding: "14px",
            margin: "10px 0",
            fontSize: "16px",
            color: "#fff",
            background: "#333",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          <i className="fa-solid fa-user-plus" style={{ marginRight: "8px" }}></i> Add Staff
        </button>

        <button
          onClick={() => navigate("/view-staff")}
          style={{
            width: "100%",
            padding: "14px",
            margin: "10px 0",
            fontSize: "16px",
            color: "#fff",
            background: "#333",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          <i className="fa-solid fa-users" style={{ marginRight: "8px" }}></i> View Staff
        </button>

        <button
          onClick={() => navigate("/attendance")}
          style={{
            width: "100%",
            padding: "14px",
            margin: "10px 0",
            fontSize: "16px",
            color: "#fff",
            background: "#333",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          <i className="fa-solid fa-clipboard-check" style={{ marginRight: "8px" }}></i> Attendance
        </button>

        <button
          onClick={() => navigate("/")}
          style={{
            width: "100%",
            padding: "14px",
            margin: "10px 0",
            fontSize: "16px",
            color: "#fff",
            background: "#333",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          <i className="fa-solid fa-house" style={{ marginRight: "8px" }}></i> Dashboard
        </button>
      </div>
    </div>
  );
}
