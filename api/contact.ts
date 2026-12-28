import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createContactMessage } from "../server/contactStore.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { name, email, company, message, type } = req.body ?? {};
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
}
