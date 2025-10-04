const { Telegraf, Markup } = require("telegraf");
const axios = require("axios");

// --- VARIABLES ---
const BOT_TOKEN = process.env.BOT_TOKEN; 8234791707:AAHTriARQvm9yaJ_fZEq0Aa_DuXHB-gObSs 
const API_KEY = process.env.API_KEY; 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

const bot = new Telegraf(BOT_TOKEN);

// --- MENÚ PRINCIPAL ---
const mainMenu = Markup.keyboard([
  ["🌍 Traducir"],
  ["⚙️ Configuración", "ℹ️ Ayuda"]
]).resize();

// --- COMANDO /start ---
bot.start((ctx) => {
  ctx.reply("👋 Bienvenido a tu Traductor Nativo.\nElige una opción:", mainMenu);
});

// --- MANEJO DE MENSAJES ---
bot.on("text", async (ctx) => {
  const text = ctx.message.text;

  if (text === "🌍 Traducir") {
    ctx.reply("✍️ Escribe el texto que quieres traducir.");
  } else if (text === "⚙️ Configuración") {
    ctx.reply("⚙️ Opciones:\n- Idioma destino (ej: Inglés, Español)\n- Historial (futuro)");
  } else if (text === "ℹ️ Ayuda") {
    ctx.reply("ℹ️ Soy un bot traductor. Solo escribe un texto y lo traduzco.");
  } else {
    try {
      // LLAMADA A LA API DE TRADUCCIÓN
      const response = await axios.post(
        "https://api.openai.com/v1/engines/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/completions",
        {
          prompt: `Traduce al inglés el siguiente texto: "${text}"`,
          max_tokens: 100
        },
        {
          headers: {
            "Authorization": `Bearer ${API_KEY}`,
            "Content-Type": "application/json"
          }
        }
      );

      const translated = response.data.choices[0].text.trim() || "No se pudo traducir 😅";
      ctx.reply(`🔤 Traducción: ${translated}`);
    } catch (error) {
      console.log(error);
      ctx.reply("❌ Error al conectar con la API.");
    }
  }
});

// --- INICIAR BOT ---
bot.launch().then(() => console.log("🤖 Bot en marcha..."));

// Para cierre seguro
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
