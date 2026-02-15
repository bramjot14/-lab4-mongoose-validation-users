require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const usersRoutes = require("./routes/users");

const app = express();
app.use(express.json());

app.use("/users", usersRoutes);

const PORT = process.env.PORT || 8081;

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running: http://localhost:${PORT}`));
  } catch (e) {
    console.error("Mongo connect error:", e.message);
    process.exit(1);
  }
}

start();
