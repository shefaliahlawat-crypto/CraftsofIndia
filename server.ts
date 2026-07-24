import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // KalaGuru AI Craft Assistant endpoint
  app.post("/api/kalaguru", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is missing in environment variables.",
        });
      }

      const { prompt, craftContext } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required." });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are KalaGuru, a master artisan, historian, and cultural custodian of Indian Handicrafts and Heritage.
You are knowledgeable, passionate, respectful, and encouraging.
Provide clear, engaging, and culturally rich answers about Indian crafts, their traditional tools, step-by-step creation techniques, state heritage, preservation efforts, and artisan stories.
Keep responses concise, well-formatted with markdown, and highly informative.
${craftContext ? `Current context: The user is asking about the craft: ${craftContext}` : ""}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "I am glad to share our craft heritage with you!";
      res.json({ reply });
    } catch (error: any) {
      console.error("Error in KalaGuru API:", error);
      res.status(500).json({
        error: "Failed to query KalaGuru AI.",
        details: error?.message || "Unknown error",
      });
    }
  });

  // Vite middleware for development vs static production serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`KalaKriti Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
