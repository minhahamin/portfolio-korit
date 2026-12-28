import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { analyzeLogText } from "./server/analyzeLog";
import { createContactMessage } from "./server/contactStore";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", role: "Log-Tracker & Sentinel Server" });
  });

  // API Route: Gemini AI Log Investigator
  app.post("/api/gemini/analyze-log", async (req, res) => {
    try {
      const { logText } = req.body;
      if (!logText || typeof logText !== "string" || !logText.trim()) {
        return res.status(400).json({ error: "분석할 로그 텍스트를 입력해 주세요." });
      }

      const result = await analyzeLogText(logText);
      return res.json(result);
    } catch (err: any) {
      console.error("Log analysis error:", err);
      res.status(500).json({ error: "로그 분석 중 오류가 발생했습니다." });
    }
  });

  // API Route: Contact Form Handler
  app.post("/api/contact", async (req, res) => {
    const { name, email, company, message, type } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "필수 항목(성함, 회신 이메일, 작성 내용)을 모두 작성해 주세요." });
    }

    try {
      await createContactMessage({ name, email, company, message, type });
      return res.json({ success: true });
    } catch (err) {
      console.error("Contact delivery failed:", err);
      return res.status(502).json({ error: "전송에 실패했습니다. 위의 이메일 주소로 직접 보내주세요." });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
