import { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import api from "../api/axios";

function Dashboard() {
  const [employees, setEmployees] = useState<number>(0);
  const [departments, setDepartments] = useState<number>(0);
  const [attendance, setAttendance] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const empRes = await api.get("/Employee");
      const depRes = await api.get("/Department");
      const attRes = await api.get("/Attendance");

      console.log("Employees:", empRes.data);
      console.log("Departments:", depRes.data);
      console.log("Attendance:", attRes.data);

      setEmployees(Array.isArray(empRes.data) ? empRes.data.length : 0);
      setDepartments(Array.isArray(depRes.data) ? depRes.data.length : 0);
      setAttendance(Array.isArray(attRes.data) ? attRes.data.length : 0);
    } catch (error) {
      console.error("Dashboard API error:", error);
    } finally {
      setLoading(false);
    }
  };

  const Card = ({ title, value }: any) => (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        textAlign: "center",
        borderRadius: 3,
        transition: "0.3s",
        "&:hover": {
          transform: "scale(1.03)",
        },
      }}
    >
      <Typography variant="h4" fontWeight="bold" color="primary">
        {value}
      </Typography>
      <Typography color="text.secondary">{title}</Typography>
    </Paper>
  );

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h5" gutterBottom fontWeight="bold">
        Dashboard Overview
      </Typography>

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
          <CircularProgress />
        </div>
      ) : (
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card title="Employees" value={employees} />
          </Grid>

          <Grid item xs={12} md={4}>
            <Card title="Departments" value={departments} />
          </Grid>

          <Grid item xs={12} md={4}>
            <Card title="Attendance Records" value={attendance} />
          </Grid>
        </Grid>
      )}
    </div>
  );
}

export default Dashboard;