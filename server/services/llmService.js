import "dotenv/config";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function askLLM(message) {

  const response =
    await openai.chat.completions.create({
      model: "gpt-4.1-mini",

      messages: [
        {
          role: "system",
          content: `
You are a layout transformation assistant.

Return ONLY valid JSON.

Available actions:
- resize_artboard
- move_node
- resize_text
          `,
        },

        {
          role: "user",
          content: message,
        },
      ],
    });

  return response
    .choices[0]
    .message
    .content;
}