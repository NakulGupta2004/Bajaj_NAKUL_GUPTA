const axios = require("axios");

const askAI = async (question) => {
  try {
    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

    const response = await axios.post(
      `${url}?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `
Answer naturally and directly.
Do not add explanations.
Return only what is required.

Question: ${question}
`
              }
            ]
          }
        ]
      },
      { headers: { "Content-Type": "application/json" } }
    );

    const text =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) throw new Error("Empty AI response");

    return text.trim(); // ✅ THIS IS IT

  } catch (err) {
    console.error("Gemini error:", err.response?.data || err.message);
    throw new Error("AI service unavailable");
  }
};

module.exports = { askAI };