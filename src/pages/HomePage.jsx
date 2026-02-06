import React from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Grid,
  Avatar
} from "@mui/material";
import { Home, Logout, Person } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser") || "null");
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #2a1a3a 100%)",
        p: 2
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={24}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: "24px",
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)"
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 4
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Home sx={{ color: "#818cf8", fontSize: 28 }} />
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #ffffff 0%, #a5b4fc 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}
              >
                Home
              </Typography>
            </Box>

            <Button
              variant="contained"
              startIcon={<Logout />}
              onClick={handleLogout}
              sx={{
                borderRadius: "12px",
                textTransform: "none",
                fontWeight: 600,
                background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)"
              }}
            >
              Logout
            </Button>
          </Box>

          {/* User Info */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              p: 3,
              borderRadius: "16px",
              background: "rgba(255,255,255,0.04)",
              mb: 4
            }}
          >
            <Avatar
              sx={{
                bgcolor: "#6366f1",
                width: 48,
                height: 48
              }}
            >
              <Person />
            </Avatar>

            <Box>
              <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.6)" }}>
                Logged in as
              </Typography>
              <Typography variant="h6" sx={{ color: "white", fontWeight: 600 }}>
                {loggedInUser?.email || "User"}
              </Typography>
            </Box>
          </Box>

          {/* Dashboard Cards */}
          <Grid container spacing={3}>
            {["Profile", "Settings", "Dashboard", "Support"].map((item) => (
              <Grid item xs={12} sm={6} key={item}>
                <Paper
                  sx={{
                    p: 3,
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    transition: "0.3s",
                    cursor: "pointer",
                    '&:hover': {
                      transform: "translateY(-4px)",
                      boxShadow: "0 8px 24px rgba(99,102,241,0.2)"
                    }
                  }}
                >
                  <Typography variant="h6" sx={{ color: "white", fontWeight: 600 }}>
                    {item}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.6)" }}>
                    Go to {item.toLowerCase()} section.
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default HomePage;
