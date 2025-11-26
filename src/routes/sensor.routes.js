import express from "express";
import { registrarLectura, estadoSensor } from "../controllers/sensor.controller.js";

const router = express.Router();

router.post("/temperatura", registrarLectura);

router.get("/estado", estadoSensor)

export default router;