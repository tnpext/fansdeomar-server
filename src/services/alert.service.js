import { db } from "../config/db.js";
import { enviarAlertaTelegram } from "../utils/telegramClient.js";

export async function evaluarLectura(valor) {
  const [rows] = await db.query(
    `SELECT timestamp, temperatura, fuera_rango 
     FROM registro 
     ORDER BY timestamp DESC 
     LIMIT 5`
  );

  rows.forEach((r, i) => {
    console.log(
      `#${i + 1}: timestamp=${r.timestamp}, temp=${r.temperatura}, fuera_rango=${r.fuera_rango}`
    );
  });
  console.log("================================\n");

  let minutosFuera = 0;
  let momentoFallo = null;
  let enFallo = false;

  for (let i = 0; i < rows.length - 1; i++) {
    const actual = rows[i];
    const siguiente = rows[i + 1];

    const diffMin =
      (new Date(actual.timestamp) - new Date(siguiente.timestamp)) /
      1000 /
      60;

    console.log(
      `Comparando registros ${i} → ${i + 1}: diffMin=${diffMin.toFixed(
        2
      )} min | fuera_rango=${actual.fuera_rango}`
    );

    if (!enFallo && actual.fuera_rango === 1 && siguiente.fuera_rango === 0) {
      enFallo = true;
      momentoFallo = actual.timestamp;
      continue;
    }

    if (actual.fuera_rango === 1 && siguiente.fuera_rango === 1) {
      if (!enFallo) {
        enFallo = true;
        momentoFallo = actual.timestamp;
      }
      minutosFuera += diffMin;
    }
  }

  console.log(`\nMinutos fuera acumulados: ${minutosFuera.toFixed(2)}`);
  console.log(`Momento inicial del fallo: ${momentoFallo}\n`);

  const ultimo = rows[0];
  const huboProblemas = rows.some((r) => r.fuera_rango === 1);

  let tipoFalla = "";
  if (valor < 0) tipoFalla = "BAJA";
  else if (valor > 8) tipoFalla = "ALTA";
  else tipoFalla = "FUERA DE RANGO";

  if (ultimo.fuera_rango === 1 && minutosFuera >= 10) {
    console.log("¡Alerta! La temperatura sigue fuera de rango más de 10 minutos.");

    const momentoReal = momentoFallo ?? ultimo.timestamp;

    const fecha = new Date(momentoReal).toLocaleDateString();
    const hora = new Date(momentoReal).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

    const mensaje = `AVISO CRÍTICO DE TEMPERATURA FUERA DE RANGO
Cuarto Frío / ALARMA POR ${tipoFalla} TEMPERATURA
VALOR ACTUAL: ${valor} °C
(Rango seguro: 0°C a 8°C)
Fallo detectado por: ${Math.round(minutosFuera)} minutos consecutivos
Hora de registro: ${fecha} a las ${hora}h.`;

    await enviarAlertaTelegram(mensaje);

    await db.query(
      `INSERT INTO alerta (tipo, momento_fallo, max_min) VALUES (?, ?, ?)`,
      [tipoFalla, momentoReal, minutosFuera]
    );

  } else if (huboProblemas && ultimo.fuera_rango === 0) {
    console.log("Hubo problemas antes, pero se solucionó.");
  } else {
    console.log("Todo bien.");
  }
}
