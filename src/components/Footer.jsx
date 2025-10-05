import React from 'react'
import { Box, Stack, Typography, Link } from "@mui/material";

 const year = new Date().getFullYear();
function Footer() {
  return (
    <div>
    



 

 
    <Box
      component="footer"
      sx={{
        bgcolor: "#222",
        color: "#fff",
        p: 3,
        mt: 5,
        textAlign: "center",
      }}
    >
      <Stack spacing={2}>
        <Typography variant="body1">
          © {year} My React App. All rights reserved.
        </Typography>

        <Stack direction="row" spacing={2} justifyContent="center">
          <Link href="/" underline="hover" color="inherit">
            Home
          </Link>
          <Link href="/about" underline="hover" color="inherit">
            About
          </Link>
          <Link href="/contact" underline="hover" color="inherit">
            Contact
          </Link>
        </Stack>
      </Stack>
    </Box>


    </div>
  )
}

export default Footer
