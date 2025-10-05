import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

function Header() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ bgcolor: "#161819ff" }}> {/* Custom color */}
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Stone Paper Scissor
          </Typography>

          {/* Navigation Links without underline */}
          <Link to="/" style={{ textDecoration: "none" }}>
            <Button color="inherit">Home</Button>
          </Link>
          <Link to="/rules" style={{ textDecoration: "none" }}>
            <Button color="inherit">Rules</Button>
          </Link>
          <Link to="/about" style={{ textDecoration: "none" }}>
            <Button color="inherit">About</Button>
          </Link>
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Header;

