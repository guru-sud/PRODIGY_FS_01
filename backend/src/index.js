const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const verifyToken = require("./middleware/auth");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Authentication Server Running");
});

app.use("/api/auth", authRoutes);

app.get("/api/profile", verifyToken, (req, res) => {
  res.json({
    message: "Protected Route Accessed",
    user: req.user
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});