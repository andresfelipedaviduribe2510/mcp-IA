import OpenAI from "openai";
import "dotenv/config";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const respuesta = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
        { role: "system", content: "Eres un asistente de código en español." },
        { role: "user", content: "¿Qué es un closure en JavaScript?" }
    ]
});

console.log(respuesta.choices[0].message.content);