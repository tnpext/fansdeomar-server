import { db } from "../config/db.js";

export async function guardarLectura(tiempo, temperatura) {
  console.log(tiempo)
  await db.query(
    "INSERT INTO registro (timestamp, temperatura) VALUES (?, ?)",
    [tiempo, temperatura]
  );
}
