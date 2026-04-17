const http = require("http");
const express = require("express");
const cors = require("cors");
const { Server } = require("socket.io");
const env = require("./config/env");
const { createPool, closePool } = require("./config/db");
const { seedDatabase } = require("./services/seedService");
const { initializeSchema } = require("./services/schemaService");
const errorHandler = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");

const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const tableRoutes = require("./routes/tableRoutes");
const metaRoutes = require("./routes/metaRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: env.corsOrigin,
    credentials: true,
  },
});

app.set("io", io);
app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Restaurant ERP API is running." });
});

app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/tables", tableRoutes);
app.use("/api/meta", metaRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

io.on("connection", (socket) => {
  socket.emit("system:ready", { message: "Realtime channel connected." });
});

async function start() {
  try {
    await createPool();
    await initializeSchema();
    await seedDatabase();

    if (process.argv.includes("--seed")) {
      console.log("Database seeded successfully.");
      await closePool();
      process.exit(0);
    }

    server.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

start();
