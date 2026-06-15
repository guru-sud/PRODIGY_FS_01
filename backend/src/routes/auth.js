const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

const users = [];



router.post("/register", async (req, res) => {
    
const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password required"
    });
  }

  const exists = users.find(
    user => user.username === username
  );

  if (exists) {
    return res.status(400).json({
      message: "User already exists"
    });
  }

  const hashedPassword =
    await bcrypt.hash(password, 10);

  users.push({
    username,
    password: hashedPassword
  });

  res.status(201).json({
    message: "User registered successfully"
  });
});

router.post("/login", async (req, res) => {
    console.log(users);

  const { username, password } = req.body;

  const user = users.find(
    user => user.username === username
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  const validPassword =
    await bcrypt.compare(password, user.password);

  if (!validPassword) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  const token = jwt.sign(
    { username },
    process.env.JWT_SECRET || "secretkey",
    { expiresIn: "1h" }
  );

  res.json({
    token
  });
});

module.exports = router;