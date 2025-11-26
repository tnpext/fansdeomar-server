import { guardarLectura } from "../services/sensor.service.js";
import { evaluarLectura } from "../services/alert.service.js";

/*export async function registrarLectura(req, res) {
  const { tiempo, temperatura } = req.body;

  await guardarLectura(tiempo, temperatura);
  await evaluarLectura(temperatura);

  res.json({ ok: true, mensaje: "Lectura registrada" });
}*/


const INTERVALO_MS = 15 * 1000; // 15 segundos
const INTERVALO_REG = 5 * 60 * 1000; // 5 minutos
let ultimoRegistro = null;
let ultimaLecturaGuardada = null;

export function estadoSensor(req, res) {
  const ahora = Date.now();

  const activo =
    ultimoRegistro &&
    (ahora - ultimoRegistro <= INTERVALO_MS);

  res.json({ ok: true, activo });
}

export async function registrarLectura(req, res) {
  const { tiempo, temperatura } = req.body;

  const ahora = Date.now();
  ultimoRegistro = ahora; 

  const puedeGuardar =
    !ultimaLecturaGuardada ||
    (ahora - ultimaLecturaGuardada >= INTERVALO_REG);

  if (puedeGuardar) {
    await guardarLectura(tiempo, temperatura);
    ultimaLecturaGuardada = ahora;
    await evaluarLectura(temperatura);
  }

  res.json({ ok: true, mensaje: "Lectura registrada" });
}


