const express = require("express");
const cors = require("cors");
const { connectDB } = require("./database/db");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Import user routes
const userRoutes = require("./routes/user.routes");

// Use user routes
app.use("/users", userRoutes);

const errorHandler = require("./middleware/error.middleware");

app.use(errorHandler);
connectDB();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

