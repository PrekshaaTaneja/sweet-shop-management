const express = require("express");
const bcrypt = require("bcrypt");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  // validation
  if (!name || !email || !password) {
    return res.status(400).json({
      error: "All fields are required"
    });
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  return res.status(201).json({
    message: "User registered successfully",
    hashedPassword // TEMPORARY: only for TDD verification
  });
});

module.exports = router;
