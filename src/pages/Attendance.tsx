import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Staff {
  name: string;
  department: string;
  contact: string;
}

export default function Attendance() {
  const navigate = useNavigate();
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [dailyAttendance, setDailyAttendance] = useState<Record<string, string>>({});
  const [today, setToday] = useState("");

  useEffect(() => {
    const storedStaff = JSON.parse(localStorage.getItem("staffList") || "[]");
    setStaffList(storedStaff);

    const date = new Date().toISOString().split("T")[0];
    setToday(date);

    const storedAttendance = JSON.parse(localStorage.getItem("attendance_" + date) || "{}");
    setDailyAttendance(storedAttendance);
  }, []);

  const markAttendance = (name: string, status: string) => {
    setDailyAttendance((prev) => ({ ...prev, [name]: status }));
  };

  const saveAttendance = () => {
    localStorage.setItem("attendance_" + today, JSON.stringify(dailyAttendance));
    alert("Attendance saved for " + today);
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f0f0f0",
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          width: "100%",
          maxWidth: "900px",
          padding: "40px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <button
          onClick={() => navigate("/staff")}
          style={{
            display: "inline-block",
            marginBottom: "20px",
            padding: "10px 18px",
            backgroundColor: "#222",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          <i className="fa-solid fa-arrow-left" style={{ marginRight: "8px" }}></i> Back
        </button>

        <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#222" }}>
          Attendance for <span>{today}</span>
        </h2>

        <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #ccc", padding: "12px", backgroundColor: "#222", color: "#fff" }}>
                Name
              </th>
              <th style={{ border: "1px solid #ccc", padding: "12px", backgroundColor: "#222", color: "#fff" }}>
                Department
              </th>
              <th style={{ border: "1px solid #ccc", padding: "12px", backgroundColor: "#222", color: "#fff" }}>
                Contact
              </th>
              <th style={{ border: "1px solid #ccc", padding: "12px", backgroundColor: "#222", color: "#fff" }}>
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {staffList.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: "center", padding: "12px" }}>
                  No staff available.
                </td>
              </tr>
            ) : (
              staffList.map((staff, index) => (
                <tr key={index}>
                  <td style={{ border: "1px solid #ccc", padding: "12px", textAlign: "center" }}>{staff.name}</td>
                  <td style={{ border: "1px solid #ccc", padding: "12px", textAlign: "center" }}>{staff.department}</td>
                  <td style={{ border: "1px solid #ccc", padding: "12px", textAlign: "center" }}>{staff.contact}</td>
                  <td style={{ border: "1px solid #ccc", padding: "12px", textAlign: "center" }}>
                    <button
                      className="present-btn"
                      onClick={() => markAttendance(staff.name, "Present")}
                      style={{
                        marginRight: "5px",
                        padding: "8px 14px",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        color: "white",
                        backgroundColor: "#28a745",
                      }}
                    >
                      Present
                    </button>
                    <button
                      className="absent-btn"
                      onClick={() => markAttendance(staff.name, "Absent")}
                      style={{
                        marginRight: "5px",
                        padding: "8px 14px",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        color: "white",
                        backgroundColor: "#dc3545",
                      }}
                    >
                      Absent
                    </button>
                    <span style={{ marginLeft: "10px", fontWeight: "bold" }}>
                      {dailyAttendance[staff.name] || ""}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <button
          onClick={saveAttendance}
          style={{
            backgroundColor: "#ff9800",
            width: "100%",
            padding: "14px",
            fontSize: "16px",
            borderRadius: "6px",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          <i className="fa-solid fa-floppy-disk" style={{ marginRight: "8px" }}></i> Save Attendance
        </button>
      </div>
    </div>
  );
}
