import fetch from "node-fetch";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ text: "Method Not Allowed" });
  }

  const { message } = req.body;
  if (!message) return res.status(400).json({ text: "" });

  const API_KEY = process.env.GEMINI_API_KEY;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateMessage?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: {
            context: "あなたは子ども向けに優しく教えるAI先生です。",
            messages: [{ author: "user", content: message }]
          },
          temperature: 0.7,
          candidate_count: 1
        })
      }
    );

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.[0]?.text || "（応答なし）";
    res.status(200).json({ text });

  } catch (err) {
    console.error(err);
    res.status(500).json({ text: "（サーバーエラー）" });
  }
}
