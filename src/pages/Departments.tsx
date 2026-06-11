import { useEffect, useState } from "react";
import api from "../api/axios";

interface Department {
  id: number;
  departmentName: string;
}

function Departments() {
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      const res = await api.get<Department[]>("/Department");
      console.log("API DATA:", res.data);
      setDepartments(res.data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Departments</h2>

        {departments.length === 0 ? (
          <p style={styles.empty}>No departments found</p>
        ) : (
          <div style={styles.list}>
            {departments.map((d) => (
              <div key={d.id} style={styles.item}>
                <span style={styles.badge}>{d.id}</span>
                <span style={styles.name}>{d.departmentName}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Departments;

/* 🎨 Styles */
const styles: any = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "40px",
    background: "linear-gradient(135deg, #ece9e6, #ffffff)",
  },

  card: {
    width: "450px",
    padding: "25px",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  item: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: "#f7f7f7",
    transition: "0.3s",
    cursor: "pointer",
  },

  badge: {
    backgroundColor: "#667eea",
    color: "#fff",
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "12px",
  },

  name: {
    fontSize: "15px",
    color: "#333",
    fontWeight: 500,
  },

  empty: {
    textAlign: "center",
    color: "#888",
  },
};