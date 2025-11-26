import { db } from "../config/db.js";

let activo = false;

export async function cambiarEstado(req, res) {
  const { estado } = req.body;

  if (estado != 0 && estado != 1) {
    return res.status(400).json({ error: "El estado debe ser booleano (1/0)" });
  }

  activo = estado == 1;

  res.json({ ok: true, mensaje: `Estado actualizado a ${activo}` });
}

export async function checarEstado(req, res) {
    res.json({status: activo})
}

export async function checarUltimoRegistro(req, res) {
  try {
   
    const [rows] = await db.query(
      `SELECT * FROM registro
       ORDER BY \`timestamp\` DESC LIMIT 1`,
    );

    res.json(rows);
  } catch (err) {
    console.log("No se pudo", err);
    res.status(500).json({ error: "No se puede mostrar el historial" });
  }
}