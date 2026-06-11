
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
} from "@mui/material";

import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 220,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 220,
          boxSizing: "border-box",
        },
      }}
    >
      <Toolbar />

      <List>
        <ListItemButton component={Link} to="/dashboard">
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton component={Link} to="/employees">
          <ListItemText primary="Employees" />
        </ListItemButton>

        <ListItemButton component={Link} to="/add-employee">
          <ListItemText primary="Add Employee" />
        </ListItemButton>

        <ListItemButton component={Link} to="/departments">
          <ListItemText primary="Departments" />
        </ListItemButton>

        <ListItemButton component={Link} to="/attendance">
          <ListItemText primary="Attendance" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}

export default Sidebar;