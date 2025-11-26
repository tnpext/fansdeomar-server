import { db } from "../config/db.js";

function validarFechas(desde, hasta) {
  const d = new Date(desde);
  const h = new Date(hasta);

  // Fechas inválidas
  if (isNaN(d.getTime()) || isNaN(h.getTime())) {
    return "Las fechas enviadas no son válidas";
  }

  if (d > h) {
    return "La fecha 'desde' no puede ser mayor que 'hasta'";
  }

  return null;
}

export async function obtenerHistorial(req, res) {
  try {
    let { desde, hasta } = req.query;

    if (!desde) desde = "1900-01-01 00:00:00";
    if (!hasta) hasta = "2999-12-31 23:59:59";

    const error = validarFechas(desde, hasta);
    if (error) return res.status(400).json({ error });

    const [rows] = await db.query(
      `SELECT * FROM registro
       WHERE \`timestamp\` BETWEEN ? AND ?
       ORDER BY \`timestamp\` ASC`,
      [desde, hasta]
    );

    res.json(rows);
  } catch (err) {
    console.log("No se pudo", err);
    res.status(500).json({ error: "No se puede mostrar el historial" });
  }
}

export async function obtenerAlertas(req, res) {
  try {
    let { desde, hasta } = req.query;

    if (!desde) desde = "1900-01-01 00:00:00";
    if (!hasta) hasta = "2999-12-31 23:59:59";

    const error = validarFechas(desde, hasta);
    if (error) return res.status(400).json({ error });

    const [rows] = await db.query(
      `SELECT * FROM alerta
       WHERE momento_fallo BETWEEN ? AND ?
       ORDER BY momento_fallo DESC`,
      [desde, hasta]
    );

    res.json(rows);
  } catch (err) {
    console.log("No se pudo", err);
    res.status(500).json({ error: "No se puede mostrar alertas" });
  }
}
