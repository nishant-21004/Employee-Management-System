
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

import {
  Paper,
  TextField,
  Button,
  Typography,
  MenuItem,
  Box,
} from "@mui/material";

function AddEmployee() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState<any[]>([]);

  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    salary: 0,
    dateOfJoining: "",
    departmentId: 0,
  });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      const res = await api.get("/Department");
      setDepartments(res.data);
    } catch (error) {
      console.error("Department Load Error:", error);
    }
  };

  const saveEmployee = async () => {
    try {
      await api.post("/Employee", employee);

      alert("Employee Added Successfully");

      navigate("/employees");
    } catch (error) {
      console.error("Save Error:", error);
      alert("Failed to Add Employee");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: "100%",
          maxWidth: 600,
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          align="center"
          gutterBottom
        >
          Add Employee
        </Typography>

        <Box
          display="flex"
          flexDirection="column"
          gap={2}
          mt={2}
        >
          <TextField
            label="First Name"
            fullWidth
            value={employee.firstName}
            onChange={(e) =>
              setEmployee({
                ...employee,
                firstName: e.target.value,
              })
            }
          />

          <TextField
            label="Last Name"
            fullWidth
            value={employee.lastName}
            onChange={(e) =>
              setEmployee({
                ...employee,
                lastName: e.target.value,
              })
            }
          />

          <TextField
            label="Email"
            fullWidth
            value={employee.email}
            onChange={(e) =>
              setEmployee({
                ...employee,
                email: e.target.value,
              })
            }
          />

          <TextField
            label="Phone"
            fullWidth
            value={employee.phone}
            onChange={(e) =>
              setEmployee({
                ...employee,
                phone: e.target.value,
              })
            }
          />

          <TextField
            label="Salary"
            type="number"
            fullWidth
            value={employee.salary}
            onChange={(e) =>
              setEmployee({
                ...employee,
                salary: Number(e.target.value),
              })
            }
          />

          <TextField
            label="Date Of Joining"
            type="date"
            fullWidth
            InputLabelProps={{
              shrink: true,
            }}
            value={employee.dateOfJoining}
            onChange={(e) =>
              setEmployee({
                ...employee,
                dateOfJoining: e.target.value,
              })
            }
          />

          <TextField
            select
            label="Department"
            fullWidth
            value={employee.departmentId}
            onChange={(e) =>
              setEmployee({
                ...employee,
                departmentId: Number(e.target.value),
              })
            }
          >
            {departments.map((d: any) => (
              <MenuItem
                key={d.id}
                value={d.id}
              >
                {d.departmentName}
              </MenuItem>
            ))}
          </TextField>

          <Button
            variant="contained"
            size="large"
            sx={{
              mt: 2,
              py: 1.5,
            }}
            onClick={saveEmployee}
          >
            Save Employee
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default AddEmployee;