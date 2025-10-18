import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Replace with your own Gemini API key
const GEMINI_API_KEY = "YOUR_GEMINI_API_KEYAIzaSyDLbzWTau7-K-6_Uw4zTDZ1qdGzjRjMVk0";

app.post("/ask-ai", async (req, res) => {
  const { question } = req.body;

  try {
    const aiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are Mansoor's Portfolio Assistant. 
Answer in a friendly and professional tone, and give relevant details about Mansoor's skills, projects, and experience when possible.

Question: ${question}`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await aiResponse.json();
    const answer =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn’t get a response.";

    res.json({ answer });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ answer: "Error communicating with AI." });
  }
});

app.listen(5000, () => console.log("🤖 AI Chatbot backend running on port 5000"));
