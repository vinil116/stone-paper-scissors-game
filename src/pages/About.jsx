



import React from "react";
import {
  Box,
  Stack,
  Typography,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";

function About() {
  const reviews = [
    {
      name: "John Doe",
      comment: "Amazing game! Fun and addictive. Highly recommend!",
    },
    {
      name: "Sarah Lee",
      comment: "Great experience, nice UI, very easy to play.",
    },
    {
      name: "Alex Kim",
      comment: "Creative and entertaining. Perfect for passing time!",
    },
  ];

  return (
    <Box sx={{ p: 4 }}>
      <Stack spacing={6}>
        {/* Founded Section */}
        <Box>
          <Typography variant="h4" color="blue" gutterBottom>
            Founded for Entertainment 
          </Typography>
          <Typography variant="body1" paragraph>
            Our mission is simple — to bring joy, creativity, and fun to
            everyone. This game is designed to entertain and challenge players
            while offering a friendly and engaging experience.
          </Typography>
          <Typography variant="body1">
            Whether you’re competing against friends or testing your skills
            against the computer, our goal is to make every moment enjoyable.
          </Typography>
        </Box>

        <Box 
        sx={ {borderRadius: 2,backgroundImage: 'url("./public/abut.png")',height:650,width:"100%",backgroundSize: 'cover',backgroundPosition: 'center',boxShadow: 3,}}>

        </Box>

        {/* Reviews Section */}
        <Box>
          <Typography variant="h4" color="blue" gutterBottom>
            Player Reviews 
          </Typography>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            flexWrap="wrap"
          >
            {reviews.map((review, index) => (
              <Card
                key={index}
                sx={{
                  flex: 1,
                  minWidth: 250,
                  bgcolor: "#f9f9f9",
                  boxShadow: 3,
                }}
              >
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar>{review.name.charAt(0)}</Avatar>
                    <Typography variant="h6">{review.name}</Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    "{review.comment}"
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}

export default About;
