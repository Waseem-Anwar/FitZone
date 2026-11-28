require("dotenv").config();
const express = require("express"),
  cors = require("cors"),
  morgan = require("morgan");
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errors");
const app = express();
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.get("/api/health", (req, res) =>
  res.json({ status: "ok", service: "FitZone API" }),
);
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/users"));
app.use("/api/trainers", require("./routes/trainers"));
app.use("/api/memberships", require("./routes/memberships"));
app.use("/api/bookings", require("./routes/bookings"));
app.use("/api/contact", require("./routes/contact"));
app.use("/api/admin", require("./routes/admin"));
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 5000;
connectDB()
  .then(() =>
    app.listen(PORT, () => console.log(`FitZone API listening on ${PORT}`)),
  )
  .catch((e) => {
    console.error("Database connection failed:", e.message);
    process.exit(1);
  });
