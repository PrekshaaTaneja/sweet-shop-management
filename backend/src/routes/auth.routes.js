const express = require("express");

const router = express.Router();

router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  // simple validation
  if (!name || !email || !password) {
    return res.status(400).json({
      error: "All fields are required"
    });
  }

  return res.status(201).json({
    message: "User registered successfully"
  });
});

module.exports = router;
  