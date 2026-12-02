
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to KOLAPEX GRID API",
    status: "Server is running"
  });
});

// Server status
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "KOLAPEX GRID server is working"
  });
});

// KOLAPEX GRID divisions
app.get("/api/modules", (req, res) => {
  res.json([
    {
      id: 1,
      name: "GRID ENERGY",
      description: "Energy management"
    },
    {
      id: 2,
      name: "GRID BUSINESS",
      description: "Business management"
    },
    {
      id: 3,
      name: "GRID CONNECT",
      description: "Communication and networking"
    },
    {
      id: 4,
      name: "GRID SMART",
      description: "AI and smart digital services"
    }
  ]);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`KOLAPEX GRID server running on port ${PORT}`);
});