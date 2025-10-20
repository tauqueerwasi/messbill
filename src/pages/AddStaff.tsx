import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Staff {
  name: string;
  department: string;
  contact: string;
}

export default function AddStaff() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [contact, setContact] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !department.trim() || !contact.trim()) {
      alert("Please fill all fields");
      return;
    }

    const staff: Staff = {
      name: name.trim(),
      department: department.trim(),
      contact: contact.trim(),
    };

    const staffList: Staff[] = JSON.parse(localStorage.getItem("staffList") || "[]");
    staffList.push(staff);
    localStorage.setItem("staffList", JSON.stringify(staffList));

    alert("Staff added successfully");
    setName("");
    setDepartment("");
    setContact("");
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f6f7",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          backgroundColor: "#fff",
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "40px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "30px", fontSize: "24px" }}>
          <i className="fa-solid fa-user-plus" style={{ marginRight: "8px" }}></i> Add Staff
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
            <i className="fa-solid fa-user" style={{ marginRight: "10px", color: "#555", fontSize: "16px" }}></i>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                fontSize: "15px",
              }}
              required
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
            <i className="fa-solid fa-briefcase" style={{ marginRight: "10px", color: "#555", fontSize: "16px" }}></i>
            <input
              type="text"
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                fontSize: "15px",
              }}
              required
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
            <i className="fa-solid fa-phone" style={{ marginRight: "10px", color: "#555", fontSize: "16px" }}></i>
            <input
              type="text"
              placeholder="Contact Number"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                fontSize: "15px",
              }}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#333",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Save Staff
          </button>
        </form>

        <button
          onClick={() => navigate("/staff")}
          style={{
            display: "block",
            width: "100%",
            marginTop: "15px",
            padding: "12px",
            fontSize: "15px",
            color: "#333",
            background: "#f0f0f0",
            border: "1px solid #ccc",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          <i className="fa-solid fa-arrow-left" style={{ marginRight: "8px" }}></i> Back
        </button>
      </div>
    </div>
  );
}
