import { useState } from "react";
import api from "../api/axios";

interface Attendance {
  employeeId: number;
  attendanceDate: string;
  status: "Present" | "Absent";
}

function AttendanceForm() {
  const [attendance, setAttendance] = useState<Attendance>({
    employeeId: 0,
    attendanceDate: "",
    status: "Present",
  });

  const saveAttendance = async () => {
    try {
      await api.post("/attendance", attendance);
      alert("Attendance Saved");
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to save attendance");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Attendance Form</h2>

        {/* Employee ID */}
        <input
          type="number"
          placeholder="Employee Id"
          value={attendance.employeeId}
          style={styles.input}
          onChange={(e) =>
            setAttendance({
              ...attendance,
              employeeId: Number(e.target.value),
            })
          }
        />

        {/* Date */}
        <input
          type="date"
          value={attendance.attendanceDate}
          style={styles.input}
          onChange={(e) =>
            setAttendance({
              ...attendance,
              attendanceDate: e.target.value,
            })
          }
        />

        {/* Status */}
        <select
          value={attendance.status}
          style={styles.input}
          onChange={(e) =>
            setAttendance({
              ...attendance,
              status: e.target.value as "Present" | "Absent",
            })
          }
        >
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>

        {/* Button */}
        <button style={styles.button} onClick={saveAttendance}>
          Save Attendance
        </button>
      </div>
    </div>
  );
}

export default AttendanceForm;

/*  Styles */
const styles: any = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #74ebd5, #acb6e5)",
  },

  card: {
    width: "350px",
    padding: "25px",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  title: {
    textAlign: "center",
    marginBottom: "10px",
    color: "#333",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
  },

  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#4f46e5",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer",
    transition: "0.3s",
  },
};