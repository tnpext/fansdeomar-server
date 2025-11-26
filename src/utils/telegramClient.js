import axios from "axios";

export async function enviarAlertaTelegram(texto) {
  const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT = process.env.TELEGRAM_CHAT_ID;

  try {
    await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      chat_id: CHAT,
      text: texto,
    });
  } catch (error) {
    console.log("Error enviando alerta:", error);
  }
}
