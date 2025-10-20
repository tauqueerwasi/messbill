import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface Staff {
  name: string;
  department: string;
  contact: string;
}

export default function ViewStaff() {
  const navigate = useNavigate();
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editDepartment, setEditDepartment] = useState("");
  const [editContact, setEditContact] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("staffList") || "[]");
    setStaffList(stored);
  }, []);

  const openEdit = (index: number) => {
    setEditIndex(index);
    setEditName(staffList[index].name);
    setEditDepartment(staffList[index].department);
    setEditContact(staffList[index].contact);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const saveEdit = () => {
    if (editIndex === null) return;

    const updatedList = [...staffList];
    updatedList[editIndex] = {
      name: editName.trim(),
      department: editDepartment.trim(),
      contact: editContact.trim(),
    };
    setStaffList(updatedList);
    localStorage.setItem("staffList", JSON.stringify(updatedList));
    closeModal();
  };

  const deleteStaff = (index: number) => {
    if (!window.confirm("Are you sure you want to delete this staff?")) return;
    const updatedList = [...staffList];
    updatedList.splice(index, 1);
    setStaffList(updatedList);
    localStorage.setItem("staffList", JSON.stringify(updatedList));
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f7f7f7",
        minHeight: "100vh",
        padding: "40px",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          background: "#fff",
          width: "100%",
          maxWidth: "800px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "20px",
        }}
      >
        <button
          onClick={() => navigate("/staff")}
          style={{
            display: "inline-block",
            marginBottom: "15px",
            padding: "8px 14px",
            background: "#333",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          <i className="fa-solid fa-arrow-left" style={{ marginRight: "8px" }}></i> Back
        </button>

        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>Staff List</h2>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ccc", padding: "10px", background: "#333", color: "#fff" }}>Name</th>
              <th style={{ border: "1px solid #ccc", padding: "10px", background: "#333", color: "#fff" }}>Department</th>
              <th style={{ border: "1px solid #ccc", padding: "10px", background: "#333", color: "#fff" }}>Contact</th>
              <th style={{ border: "1px solid #ccc", padding: "10px", background: "#333", color: "#fff" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {staffList.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: "center", padding: "10px" }}>
                  No staff added yet.
                </td>
              </tr>
            ) : (
              staffList.map((staff, index) => (
                <tr key={index}>
                  <td style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}>{staff.name}</td>
                  <td style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}>{staff.department}</td>
                  <td style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}>{staff.contact}</td>
                  <td style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}>
                    <button
                      onClick={() => openEdit(index)}
                      style={{ marginRight: "5px", padding: "5px 10px", borderRadius: "4px", border: "none", cursor: "pointer", background: "#28a745", color: "#fff" }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteStaff(index)}
                      style={{ padding: "5px 10px", borderRadius: "4px", border: "none", cursor: "pointer", background: "#dc3545", color: "#fff" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {modalOpen && (
          <div
            onClick={closeModal}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                background: "#fff",
                padding: "25px",
                borderRadius: "8px",
                width: "90%",
                maxWidth: "400px",
                position: "relative",
              }}
            >
              <span
                onClick={closeModal}
                style={{ position: "absolute", top: "10px", right: "15px", fontSize: "18px", cursor: "pointer" }}
              >
                &times;
              </span>
              <h3 style={{ textAlign: "center", marginBottom: "15px", color: "#333" }}>Edit Staff</h3>
              <input
                type="text"
                placeholder="Name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px", marginBottom: "10px" }}
              />
              <input
                type="text"
                placeholder="Department"
                value={editDepartment}
                onChange={(e) => setEditDepartment(e.target.value)}
                style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px", marginBottom: "10px" }}
              />
              <input
                type="text"
                placeholder="Contact"
                value={editContact}
                onChange={(e) => setEditContact(e.target.value)}
                style={{ width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px", marginBottom: "10px" }}
              />
              <button
                onClick={saveEdit}
                style={{
                  width: "100%",
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  padding: "10px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Save Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
