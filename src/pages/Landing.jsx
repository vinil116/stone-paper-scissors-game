import React, { useState } from "react";
import {
  Box,
  Button,
  Paper,
  Stack,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

const choices = ["rock", "paper", "scissors"];

function getWinner(player1, player2) {
  if (player1 === player2) return "draw";
  if (
    (player1 === "rock" && player2 === "scissors") ||
    (player1 === "paper" && player2 === "rock") ||
    (player1 === "scissors" && player2 === "paper")
  ) {
    return "player1";
  }
  return "player2";
}

function Landing() {
  const [mode, setMode] = useState("computer"); // mode selector
  const [player1Choice, setPlayer1Choice] = useState(null);
  const [player2Choice, setPlayer2Choice] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ player1: 0, player2: 0 });

  const handleModeChange = (event, newMode) => {
    if (newMode !== null) setMode(newMode);
    reset();
  };

  const play = () => {
    let p2Choice = player2Choice;

    if (mode === "computer") {
      p2Choice = choices[Math.floor(Math.random() * 3)];
      setPlayer2Choice(p2Choice);
    }

    if (!player1Choice || (!p2Choice && mode === "player")) {
      alert("Both players must make a choice!");
      return;
    }

    const winner = getWinner(player1Choice, p2Choice);
    setResult(winner);

    if (winner === "player1") {
      setScore((s) => ({ ...s, player1: s.player1 + 1 }));
    } else if (winner === "player2") {
      setScore((s) => ({ ...s, player2: s.player2 + 1 }));
    }
  };

  const reset = () => {
    setPlayer1Choice(null);
    setPlayer2Choice(null);
    setResult(null);
    setScore({ player1: 0, player2: 0 });
  };

  return (
    <Box sx={{
      backgroundImage: 'url(./public/body.jpg)',
      backgroundSize: 'cover',
      minHeight: '120vh',
    }}>


    <Box sx={{ p: 4, maxWidth: 900, mx: "auto",boxShadow: 3, color: 'white' }}>
      {/* Mode Selection */}
      <Paper sx={{ p: 2, mb: 3, bgcolor: "#676868ff", }}>
        <Typography variant="h6">Select Mode</Typography>
        <ToggleButtonGroup
          value={mode}
          exclusive
          onChange={handleModeChange}
          sx={{ mt: 1 }}
        >
          <ToggleButton value="computer" color="secondary">Player vs Computer</ToggleButton>
          <ToggleButton value="player" color="warning">Player vs Player</ToggleButton>
        </ToggleButtonGroup>
      </Paper>

     

<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "center",
    alignItems: "center",
    mb: 4,
  }}
>

      {/* Player 1 Choices */}
      <Paper sx={{ p: 2, mb: 4, bgcolor: "#798b8bff" }}>
        <Typography variant="h5" color="orange" > Player 1, Make Your Choice</Typography>
        <Stack direction="row" spacing={2}>
          {choices.map((c) => (
            <Button
              key={c}
              variant={player1Choice === c ? "contained" : "outlined"}
              color="primary"
              onClick={() => setPlayer1Choice(c)}
            >
              {c}
            </Button>
          ))}
        </Stack>
      </Paper>


      {/* Player 2 Choices — only if mode is Player vs Player */}
      {mode === "player" && (
        <Paper sx={{ p: 2, mb: 3, bgcolor: "#798b8bff", }}>
          <Typography variant="h5" color="orange"> Player 2, Make Your Choice</Typography>
          <Stack direction="row" spacing={2}>
            {choices.map((c) => (
              <Button
                key={c}
                variant={player2Choice === c ? "contained" : "outlined"}
                color="secondary"
                onClick={() => setPlayer2Choice(c)}
              >
                {c}
              </Button>
            ))}
          </Stack>
        </Paper>
      )}


</Stack>

      
       {/* Scoreboard */}
      <Paper sx={{ p: 2, mb: 4, bgcolor: "#c77dd1ff" }}>
        <Typography variant="h5"> Scoreboard</Typography>
        <Stack direction="row" spacing={4}>
          <Typography> Player 1: {score.player1}</Typography>
          <Typography>
            {mode === "computer" ? "💻 Computer" : " Player 2"}:{" "}
            {score.player2}
          </Typography>
        </Stack>
      </Paper>

      {/* Play Button */}
      <Box textAlign="center" mb={2}>
        <Button variant="contained" color="success" onClick={play}>
           Play
        </Button>
      </Box>

      {/* Results Section */}
      {result && (
        <Paper sx={{ p: 2, mb: 3, bgcolor: "#fff3e0" }}>
          <Typography variant="h5"> Results</Typography>
          <Typography>
             Player 1 chose: <strong>{player1Choice}</strong>
          </Typography>
          <Typography>
            {mode === "computer" ? " Computer" : " Player 2"} chose:{" "}
            <strong>{player2Choice}</strong>
          </Typography>
          <Typography variant="h6" sx={{ mt: 2 }}>
            {result === "draw"
              ? "<==> It's a Draw!"
              : result === "player1"
              ? " Player 1 Wins!"
              : mode === "computer"
              ? " Computer Wins!"
              : " Player 2 Wins!"}
          </Typography>
        </Paper>
      )}

      {/* Reset Button */}
      <Box textAlign="center">
        <Button variant="outlined" color="primary" onClick={reset}>
          🔄 Reset Game
        </Button>
      </Box>
    </Box>

    </Box>
  );
}

export default Landing;

