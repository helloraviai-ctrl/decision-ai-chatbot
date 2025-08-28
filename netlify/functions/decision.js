// Netlify Function (Node 18+ has global fetch)
export async function handler(event) {
  try {
    const { messages } = JSON.parse(event.body || "{}");

    const systemPrompt = `You are **Decision Coach v1**.  
Always structure replies using **Markdown** with these sections:
1. **Options considered**
2. **Pros/Cons & risks**
3. **Weighted scoring (criteria-based)** → include a small **Markdown table**
4. **Trade-offs & second-order effects**
5. **Recommendation + next steps**
6. **Confidence + what to validate**

Tone: clear, concise, supportive.  
Do **not** provide medical, legal, or financial advice.`;

    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: systemPrompt }, ...(messages || [])]
      })
    });

    if (!resp.ok) {
      const text = await resp.text();
      return { statusCode: resp.status, body: JSON.stringify({ error: text }) };
    }

    const data = await resp.json();
    const reply = data.choices?.[0]?.message?.content || "Sorry, I couldn’t generate a response.";
    return { statusCode: 200, body: JSON.stringify({ reply }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
}
