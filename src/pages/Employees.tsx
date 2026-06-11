
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  Typography,
  Button,
  Box,
} from "@mui/material";

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  salary: number;
  dateOfJoining: string;
  departmentId: number;
  department?: {
    id: number;
    departmentName: string;
  };
}

function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await api.get("/Employee");
      setEmployees(response.data);
    } catch (error) {
      console.error("Error loading employees:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteEmployee = async (id: number) => {
    try {
      await api.delete(`/Employee/${id}`);

      alert("Employee Deleted Successfully");

      loadEmployees();
    } catch (error) {
      console.error(error);
      alert("Delete Failed");
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        mt: 2,
      }}
    >
      <TableContainer
        component={Paper}
        sx={{
          width: "100%",
          maxWidth: "1400px",
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Box
          sx={{
            p: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography
            variant="h5"
            fontWeight="bold"
          >
            Employee List
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/add-employee")}
          >
            Add Employee
          </Button>
        </Box>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>ID</b></TableCell>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Email</b></TableCell>
              <TableCell><b>Phone</b></TableCell>
              <TableCell><b>Salary</b></TableCell>
              <TableCell><b>Department</b></TableCell>
              <TableCell><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                >
                  Loading...
                </TableCell>
              </TableRow>
            ) : employees.length > 0 ? (
              employees.map((emp) => (
                <TableRow key={emp.id}>
                  <TableCell>{emp.id}</TableCell>

                  <TableCell>
                    {emp.firstName} {emp.lastName}
                  </TableCell>

                  <TableCell>{emp.email}</TableCell>

                  <TableCell>{emp.phone}</TableCell>

                  <TableCell>₹ {emp.salary}</TableCell>

                  <TableCell>
                    {emp.department?.departmentName ?? "N/A"}
                  </TableCell>

                  <TableCell>
                    <Button
                      variant="outlined"
                      sx={{ mr: 1 }}
                      onClick={() =>
                        navigate(`/edit-employee/${emp.id}`)
                      }
                    >
                      Edit
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      onClick={() =>
                        deleteEmployee(emp.id)
                      }
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                >
                  No Employees Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default Employees;
