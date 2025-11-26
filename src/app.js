import express from "express";
import sensorRoutes from "./routes/sensor.routes.js";
import androidRoutes from "./routes/android.routes.js";
import dataRoutes from "./routes/data.routes.js";
import cors from "cors";

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.get("/", (req, res) => {
  res.send("pruebas");
});

app.use("/sensor", sensorRoutes);
app.use("/android", androidRoutes);
app.use("/data", dataRoutes);

export default app;