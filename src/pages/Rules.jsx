import React from 'react'

import { Box, Stack, Typography } from "@mui/material";
 // Add your image in src/assets folder


function Rules() {
  return (
    <div>
  





    <Box sx={{ p: 4 }}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        alignItems="center"
      >
        {/* Left Side - Image */}
        <Box flex={1}>
          <img
            src='./public/rule.jpg'
            alt="Stone Paper Scissor Rules"
            style={{ width: "100%", borderRadius: "8px" }}
          />
        </Box>

        {/* Right Side - Rules Content */}
        <Box flex={1} 
        sx={ {borderRadius: 2, p: 3, boxShadow: 3, bgcolor: "#d7d2d2ff" }}>
          <Typography variant="h4" gutterBottom>
            Rules of Stone Paper Scissor 🎮
          </Typography>

          <Typography variant="body1" paragraph>
            Stone Paper Scissor is a classic hand game usually played between
            two people. Each player simultaneously forms one of three shapes
            with an outstretched hand.
          </Typography>

          <Typography variant="h6">How to Play:</Typography>
          <Typography variant="body1" paragraph>
            1. Choose one option: Stone, Paper, or Scissor. <br />
            2. Your choice will be matched against the computer’s choice. <br />
            3. The winner is decided as follows:
          </Typography>

          <Typography variant="body1" paragraph>
            • Stone beats Scissor <br />
            • Scissor beats Paper <br />
            • Paper beats Stone <br />
            • Same choice is a Draw
          </Typography>

          <Typography variant="body1">
            Click your choice to play and see if you can beat the computer!
          </Typography>
        </Box>
      </Stack>
    </Box>
        Rules
    </div>
  )
}

export default Rules;

