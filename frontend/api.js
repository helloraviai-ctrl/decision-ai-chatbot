export async function sendMessage(messages) {
  const res = await fetch("/.netlify/functions/decision", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Network error (${res.status}): ${text}`);
  }

  const data = await res.json();
  return data.reply;
}
