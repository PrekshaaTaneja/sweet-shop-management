const express = require("express");
const authRoutes = require("./routes/auth.routes");

const app = express();
const PORT = 5000;

console.log("authRoutes type:", typeof authRoutes);
console.log(authRoutes);

app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Sweet Shop API is running");
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
