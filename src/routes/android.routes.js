import express from "express";
import { cambiarEstado } from "../controllers/android.controller.js";
const router = express.Router();

router.post("/cambiarEstado", cambiarEstado);

export default router;