import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
//import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password });
    // TODO: Connect your API here
  };

  return (
    <Box
      sx={{
        width: "100%", // Set width to 100% for the full viewport width
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5", // Optional background color
        padding: 0, // Ensure no padding around the edges
        margin: 0, // Ensure no margin around the body
      }}
    >
      <Box
        sx={{
          width: { xs: "90%", sm: "80%", md: "50%", lg: "40%" }, // Adjust width based on screen size
          display: "flex",
          flexDirection: "column",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Paper elevation={8}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              height: "100%",
            }}
          >
            {/* Left side */}
            <Box
              sx={{
                backgroundColor: "#1565c0",
                color: "#fff",
                p: 4,
                display: { xs: "none", md: "flex" },
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                width: { md: "50%" },
              }}
            >
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                WELCOME
              </Typography>
              <Typography variant="body2" align="center">
                Your headline goes here. Lorem ipsum dolor sit amet,
                consectetur adipiscing elit.
              </Typography>
            </Box>

            {/* Right side - form */}
            <Box
              sx={{
                p: 4,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center", // Center form contents
                width: { xs: "100%", md: "50%" },
              }}
            >
              <Typography
                variant="h5"
                fontWeight="bold"
                align="center"
                gutterBottom
              >
                Sign in
              </Typography>

              <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ mt: 1, display: "flex", flexDirection: "column", gap: 2 }}
              >
                <TextField
                  label="User Name"
                  variant="outlined"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                  required
                />
                <TextField
                  label="Password"
                  variant="outlined"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  fullWidth
                  required
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={showPassword}
                      onChange={() => setShowPassword(!showPassword)}
                    />
                  }
                  label="Show password"
                />

                <Button
                  type="submit"
                  variant="contained"
                  sx={{ backgroundColor: "#1565c0", mb: 2 }}
                >
                  Sign in
                </Button>

                <Button variant="outlined" fullWidth sx={{ mb: 2 }}>
                  Sign in with other
                </Button>

                <Typography variant="body2" align="center">
                  Don't have an account? <Button>Sign Up</Button>
                </Typography>
              </Box>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default Login;
