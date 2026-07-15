const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const PORT = 3000;
const mongoose = require("mongoose");
const dns = require("dns");
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");
const authMiddleWare = require("./middleware/authMiddleware");
const aiRoutes = require("./routes/ai");

// middleware
app.use(cors());
app.use(express.json());
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// proper connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Connected Successfully");
  })
  .catch((e) => {
    console.log("Error in connecting Database", e.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "App is running " });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);
app.listen(PORT, () => {
  console.log("App running in PORT", PORT);
});
