
import {
  TextField,
  Button,
  Paper,
  Typography,
  Box,
} from "@mui/material";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

import api from "../api/axios";

interface Employee {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] =
    useState<Employee>({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    });

  useEffect(() => {
    loadEmployee();
  }, []);

  const loadEmployee = async () => {
    try {
      const response = await api.get(
        `/Employee/${id}`
      );

      setEmployee(response.data);
    } catch (error) {
      console.error(
        "Error loading employee:",
        error
      );
    }
  };

  const updateEmployee = async () => {
    try {
      await api.put(
        `/Employee/${id}`,
        employee
      );

      alert("Employee Updated");

      navigate("/employees");
    } catch (error) {
      console.error(
        "Update Error:",
        error
      );
    }
  };

  return (
    <Paper
      sx={{
        p: 4,
        maxWidth: 600,
        mx: "auto",
        mt: 4,
      }}
    >
      <Typography
        variant="h5"
        gutterBottom
      >
        Edit Employee
      </Typography>

      <Box
        display="flex"
        flexDirection="column"
        gap={2}
        mt={2}
      >
        <TextField
          label="First Name"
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
          value={employee.phone}
          onChange={(e) =>
            setEmployee({
              ...employee,
              phone: e.target.value,
            })
          }
        />

        <Button
          variant="contained"
          onClick={updateEmployee}
        >
          Update Employee
        </Button>
      </Box>
    </Paper>
  );
}

export default EditEmployee;