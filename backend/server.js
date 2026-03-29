// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const authRoutes = require("./routes/authRoutes");

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// // **Prefix must match your Axios baseURL**
// app.use("/api/auth", authRoutes);

// mongoose
//   .connect("mongodb://127.0.0.1:27017/todoapp")
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.log(err));

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
// const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
// app.use("/api/tasks", taskRoutes);

mongoose
  .connect("mongodb://127.0.0.1:27017/todoapp")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));