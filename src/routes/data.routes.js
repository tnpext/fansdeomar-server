import express from "express";
import { obtenerHistorial, obtenerAlertas } from "../controllers/data.controller.js";
import { checarEstado, checarUltimoRegistro } from "../controllers/android.controller.js";
const router = express.Router();

router.get("/checarEstado", checarEstado);
router.get("/historial", obtenerHistorial);
router.get("/alertas", obtenerAlertas);
router.get("/ultimoRegistro", checarUltimoRegistro)

export default router;